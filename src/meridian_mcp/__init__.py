"""Zero-dependency stdio-to-Streamable-HTTP MCP bridge for Meridian by Mountain Wave."""
from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

__version__ = "1.9.1"
DEFAULT_ENDPOINT = "https://meridian.mountainwave.ai/mcp"
DEFAULT_TIMEOUT_S = 60.0
_LOOPBACK_HOSTS = frozenset({"localhost", "127.0.0.1", "::1"})


def _build_endpoint_url(raw_url: str, *, profile: str = "", vertical: str = "") -> str:
    parsed = urllib.parse.urlsplit(raw_url)
    host = (parsed.hostname or "").lower()
    if parsed.scheme != "https" and not (parsed.scheme == "http" and host in _LOOPBACK_HOSTS):
        raise ValueError("MCP endpoint must use https:// (or http://localhost for local development)")
    params = dict(urllib.parse.parse_qsl(parsed.query, keep_blank_values=True))
    if profile:
        params["profile"] = profile
    if vertical:
        params["vertical"] = vertical
    query = urllib.parse.urlencode(params)
    return urllib.parse.urlunsplit((parsed.scheme, parsed.netloc, parsed.path, query, ""))


def _emit_stdout(payload: Any) -> None:
    sys.stdout.write(json.dumps(payload, separators=(",", ":"), ensure_ascii=False) + "\n")
    sys.stdout.flush()


def _rpc_error(req_id: Any, code: int, message: str) -> dict[str, Any]:
    return {"jsonrpc": "2.0", "id": req_id, "error": {"code": code, "message": message}}


def _extract_sse_payloads(body_text: str) -> list[str]:
    payloads: list[str] = []
    for block in body_text.replace("\r\n", "\n").split("\n\n"):
        data_lines = [line[5:].lstrip() for line in block.split("\n") if line.startswith("data:")]
        if data_lines:
            joined = "\n".join(data_lines).strip()
            if joined:
                payloads.append(joined)
    return payloads


def _attach_2026_headers(headers: dict[str, str], message: Any) -> None:
    if not isinstance(message, dict):
        return
    params = message.get("params")
    if not isinstance(params, dict):
        return
    meta = params.get("_meta")
    if not isinstance(meta, dict):
        return
    if meta.get("io.modelcontextprotocol/protocolVersion") == "2026-07-28":
        headers["MCP-Protocol-Version"] = "2026-07-28"
        method = message.get("method")
        if isinstance(method, str):
            headers["Mcp-Method"] = method
            if method in ("tools/call", "prompts/get") and isinstance(params.get("name"), str):
                headers["Mcp-Name"] = params["name"]
            elif method == "resources/read" and isinstance(params.get("uri"), str):
                headers["Mcp-Name"] = params["uri"]


def _parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="meridian-mcp",
        description="Stdio-to-Streamable-HTTP MCP bridge for Meridian by Mountain Wave.",
    )
    parser.add_argument(
        "--url",
        default=os.environ.get("MERIDIAN_MCP_URL", DEFAULT_ENDPOINT),
        help=f"Remote MCP endpoint URL (default: {DEFAULT_ENDPOINT})",
    )
    parser.add_argument(
        "--profile",
        default="",
        help="Optional toolset profile (e.g. core for the 25 flagship tools)",
    )
    parser.add_argument(
        "--vertical",
        default="",
        help="Optional vertical filter (e.g. municipal_civic, medtech)",
    )
    parser.add_argument(
        "--api-key",
        default=os.environ.get("MERIDIAN_API_KEY", ""),
        help="Optional Meridian API key (or set MERIDIAN_API_KEY)",
    )
    parser.add_argument(
        "--protocol-version",
        default="",
        help="Optional MCP-Protocol-Version header override",
    )
    parser.add_argument(
        "--timeout",
        type=float,
        default=DEFAULT_TIMEOUT_S,
        help=f"Per-request HTTP timeout in seconds (default: {int(DEFAULT_TIMEOUT_S)})",
    )
    parser.add_argument(
        "-v",
        "--version",
        action="store_true",
        help="Print version and exit",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = _parse_args(sys.argv[1:] if argv is None else argv)
    if args.version:
        sys.stdout.write(f"{__version__}\n")
        sys.stdout.flush()
        return 0
    if args.timeout < 1.0:
        sys.stderr.write("meridian-mcp error: --timeout must be >= 1.0 seconds\n")
        return 2

    try:
        endpoint = _build_endpoint_url(args.url, profile=args.profile, vertical=args.vertical)
    except ValueError as exc:
        sys.stderr.write(f"meridian-mcp error: {exc}\n")
        return 2

    negotiated_protocol = args.protocol_version
    session_id = ""

    for raw_line in sys.stdin:
        line = raw_line.strip()
        if not line:
            continue
        try:
            message = json.loads(line)
        except ValueError:
            _emit_stdout(_rpc_error(None, -32700, "Parse error: expected valid JSON"))
            continue

        is_single = isinstance(message, dict)
        has_id = is_single and "id" in message
        req_id = message.get("id") if has_id else None

        headers = {
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
            "User-Agent": f"meridian-mcp/{__version__} (python)",
        }
        if args.api_key:
            headers["X-API-Key"] = args.api_key
        if negotiated_protocol:
            headers["MCP-Protocol-Version"] = negotiated_protocol
        if session_id:
            headers["Mcp-Session-Id"] = session_id
        _attach_2026_headers(headers, message)

        req = urllib.request.Request(
            endpoint,
            data=json.dumps(message, separators=(",", ":")).encode("utf-8"),
            headers=headers,
            method="POST",
        )

        status = 0
        content_type = ""
        body_text = ""
        try:
            with urllib.request.urlopen(req, timeout=args.timeout) as resp:
                status = resp.status
                content_type = (resp.headers.get("Content-Type") or "").lower()
                resp_session = resp.headers.get("Mcp-Session-Id")
                if resp_session:
                    session_id = resp_session
                body_text = resp.read().decode("utf-8", errors="replace")
        except urllib.error.HTTPError as exc:
            status = exc.code
            content_type = (exc.headers.get("Content-Type") or "").lower() if exc.headers else ""
            try:
                body_text = exc.read().decode("utf-8", errors="replace")
            except Exception:
                body_text = ""
        except Exception as exc:
            if has_id:
                _emit_stdout(_rpc_error(req_id, -32000, f"Remote MCP transport error: {exc}"))
            else:
                sys.stderr.write(f"meridian-mcp notification error: {exc}\n")
            continue

        if status in (202, 204):
            continue
        if not body_text.strip():
            if status >= 400 and has_id:
                _emit_stdout(_rpc_error(req_id, -32000, f"Remote MCP HTTP {status}"))
            continue

        if "text/event-stream" in content_type:
            for payload in _extract_sse_payloads(body_text):
                try:
                    parsed = json.loads(payload)
                except ValueError:
                    continue
                if (
                    is_single
                    and message.get("method") == "initialize"
                    and isinstance(parsed, dict)
                    and isinstance(parsed.get("result"), dict)
                    and parsed["result"].get("protocolVersion")
                    and not args.protocol_version
                ):
                    negotiated_protocol = str(parsed["result"]["protocolVersion"])
                _emit_stdout(parsed)
            continue

        try:
            body = json.loads(body_text)
        except ValueError:
            if has_id:
                _emit_stdout(_rpc_error(req_id, -32000, f"Remote MCP HTTP {status}: non-JSON response"))
            continue

        if (
            is_single
            and message.get("method") == "initialize"
            and isinstance(body, dict)
            and isinstance(body.get("result"), dict)
            and body["result"].get("protocolVersion")
            and not args.protocol_version
        ):
            negotiated_protocol = str(body["result"]["protocolVersion"])

        if isinstance(body, list):
            _emit_stdout(body)
        elif isinstance(body, dict):
            if status >= 400 and has_id and body.get("jsonrpc") != "2.0":
                _emit_stdout(_rpc_error(req_id, -32000, f"Remote MCP HTTP {status}: {body_text[:300]}"))
            else:
                if has_id and body.get("id") is None and "error" in body:
                    body["id"] = req_id
                _emit_stdout(body)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
