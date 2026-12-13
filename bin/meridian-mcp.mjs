#!/usr/bin/env node
/**
 * meridian-mcp — Zero-dependency stdio-to-Streamable-HTTP MCP bridge
 * for Meridian by Mountain Wave (https://meridian.mountainwave.ai/mcp).
 *
 * Bridges newline-delimited JSON-RPC 2.0 messages over stdio to Meridian's
 * remote Streamable HTTP MCP endpoint. Never writes logs to stdout.
 */
import readline from "node:readline";

const VERSION = "1.9.1";
const DEFAULT_ENDPOINT = "https://meridian.mountainwave.ai/mcp";
const DEFAULT_TIMEOUT_MS = 60_000;
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

function printHelp() {
  process.stderr.write(
    [
      `meridian-mcp v${VERSION} — Stdio bridge for Meridian by Mountain Wave MCP`,
      "",
      "Usage:",
      "  meridian-mcp [options]",
      "",
      "Options:",
      `  --url <url>                 Remote MCP endpoint (default: ${DEFAULT_ENDPOINT})`,
      "  --profile <name>            Optional toolset profile (e.g. core for 25 flagship tools)",
      "  --vertical <id>             Optional vertical filter (e.g. municipal_civic, medtech)",
      "  --api-key <key>             Meridian API key (or set MERIDIAN_API_KEY env var)",
      "  --protocol-version <ver>    Optional MCP-Protocol-Version header override",
      `  --timeout <ms>              Per-request HTTP timeout in ms (default: ${DEFAULT_TIMEOUT_MS})`,
      "  -v, --version               Print version and exit",
      "  -h, --help                  Show this help message and exit",
      "",
      "Environment Variables:",
      "  MERIDIAN_API_KEY            Optional Sandbox/Pro/Team API key (free key: POST /api/v1/keys/sandbox)",
      "  MERIDIAN_MCP_URL            Override default remote MCP endpoint URL",
      "",
    ].join("\n")
  );
}

function parseArgs(argv) {
  const opts = {
    url: process.env.MERIDIAN_MCP_URL || DEFAULT_ENDPOINT,
    profile: "",
    vertical: "",
    apiKey: process.env.MERIDIAN_API_KEY || "",
    protocolVersion: "",
    timeoutMs: DEFAULT_TIMEOUT_MS,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
    } else if (arg === "-v" || arg === "--version") {
      opts.version = true;
    } else if (arg === "--url" && i + 1 < argv.length) {
      opts.url = argv[++i];
    } else if (arg.startsWith("--url=")) {
      opts.url = arg.slice(6);
    } else if (arg === "--profile" && i + 1 < argv.length) {
      opts.profile = argv[++i];
    } else if (arg.startsWith("--profile=")) {
      opts.profile = arg.slice(10);
    } else if (arg === "--vertical" && i + 1 < argv.length) {
      opts.vertical = argv[++i];
    } else if (arg.startsWith("--vertical=")) {
      opts.vertical = arg.slice(11);
    } else if (arg === "--api-key" && i + 1 < argv.length) {
      opts.apiKey = argv[++i];
    } else if (arg.startsWith("--api-key=")) {
      opts.apiKey = arg.slice(10);
    } else if (arg === "--protocol-version" && i + 1 < argv.length) {
      opts.protocolVersion = argv[++i];
    } else if (arg.startsWith("--protocol-version=")) {
      opts.protocolVersion = arg.slice(19);
    } else if (arg === "--timeout" && i + 1 < argv.length) {
      opts.timeoutMs = Number(argv[++i]);
    } else if (arg.startsWith("--timeout=")) {
      opts.timeoutMs = Number(arg.slice(10));
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  if (!Number.isFinite(opts.timeoutMs) || opts.timeoutMs < 1000) {
    throw new Error("--timeout must be a number >= 1000 (milliseconds)");
  }

  return opts;
}

function buildEndpointUrl(opts) {
  let parsed;
  try {
    parsed = new URL(opts.url);
  } catch {
    throw new Error(`Invalid MCP endpoint URL: ${opts.url}`);
  }
  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && LOOPBACK_HOSTS.has(parsed.hostname))) {
    throw new Error("MCP endpoint must use https:// (or http://localhost for local development)");
  }
  if (opts.profile) {
    parsed.searchParams.set("profile", opts.profile);
  }
  if (opts.vertical) {
    parsed.searchParams.set("vertical", opts.vertical);
  }
  return parsed.toString();
}

function emitStdout(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

function makeRpcError(id, code, message) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: { code, message },
  };
}

function extractSsePayloads(bodyText) {
  const payloads = [];
  const blocks = bodyText.replace(/\r\n/g, "\n").split("\n\n");
  for (const block of blocks) {
    const dataLines = [];
    for (const line of block.split("\n")) {
      if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (dataLines.length > 0) {
      const joined = dataLines.join("\n").trim();
      if (joined) {
        payloads.push(joined);
      }
    }
  }
  return payloads;
}

function maybeAttach2026Headers(headers, message) {
  if (!message || typeof message !== "object" || Array.isArray(message)) {
    return;
  }
  const params = message.params && typeof message.params === "object" ? message.params : null;
  const meta = params && params._meta && typeof params._meta === "object" ? params._meta : null;
  const metaVersion = meta ? meta["io.modelcontextprotocol/protocolVersion"] : undefined;
  if (metaVersion === "2026-07-28") {
    headers["MCP-Protocol-Version"] = "2026-07-28";
    if (typeof message.method === "string") {
      headers["Mcp-Method"] = message.method;
      if (message.method === "tools/call" || message.method === "prompts/get") {
        if (typeof params?.name === "string") {
          headers["Mcp-Name"] = params.name;
        }
      } else if (message.method === "resources/read" && typeof params?.uri === "string") {
        headers["Mcp-Name"] = params.uri;
      }
    }
  }
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`meridian-mcp error: ${err.message}\n`);
    process.exit(2);
  }

  if (opts.help) {
    printHelp();
    return;
  }
  if (opts.version) {
    process.stdout.write(`${VERSION}\n`);
    return;
  }

  let endpoint;
  try {
    endpoint = buildEndpointUrl(opts);
  } catch (err) {
    process.stderr.write(`meridian-mcp error: ${err.message}\n`);
    process.exit(2);
  }

  let negotiatedProtocolVersion = opts.protocolVersion || "";
  let sessionId = "";
  let initPromise = null;
  const inFlight = new Set();

  async function forwardMessage(rawLine, waitForInit) {
    if (waitForInit) {
      await waitForInit;
    }
    let parsed;
    try {
      parsed = JSON.parse(rawLine);
    } catch {
      emitStdout(makeRpcError(null, -32700, "Parse error: expected valid JSON"));
      return;
    }

    const isSingleObject = parsed && typeof parsed === "object" && !Array.isArray(parsed);
    const hasId = isSingleObject && Object.prototype.hasOwnProperty.call(parsed, "id");
    const reqId = hasId ? parsed.id : undefined;

    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "User-Agent": `meridian-mcp/${VERSION} (node)`,
    };
    if (opts.apiKey) {
      headers["X-API-Key"] = opts.apiKey;
    }
    if (negotiatedProtocolVersion) {
      headers["MCP-Protocol-Version"] = negotiatedProtocolVersion;
    }
    if (sessionId) {
      headers["Mcp-Session-Id"] = sessionId;
    }
    maybeAttach2026Headers(headers, parsed);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), opts.timeoutMs);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(parsed),
        signal: controller.signal,
      });

      const respSession = res.headers.get("mcp-session-id");
      if (respSession) {
        sessionId = respSession;
      }

      if (res.status === 202 || res.status === 204) {
        return;
      }

      const contentType = (res.headers.get("content-type") || "").toLowerCase();
      const text = await res.text();
      if (!text.trim()) {
        if (!res.ok && hasId) {
          emitStdout(makeRpcError(reqId, -32000, `Remote MCP HTTP ${res.status}`));
        }
        return;
      }

      if (contentType.includes("text/event-stream")) {
        for (const payload of extractSsePayloads(text)) {
          try {
            const msg = JSON.parse(payload);
            if (isSingleObject && parsed.method === "initialize" && msg?.result?.protocolVersion && !opts.protocolVersion) {
              negotiatedProtocolVersion = String(msg.result.protocolVersion);
            }
            emitStdout(msg);
          } catch {
            process.stderr.write(`meridian-mcp: ignored non-JSON SSE event\n`);
          }
        }
        return;
      }

      try {
        const body = JSON.parse(text);
        if (isSingleObject && parsed.method === "initialize" && body?.result?.protocolVersion && !opts.protocolVersion) {
          negotiatedProtocolVersion = String(body.result.protocolVersion);
        }
        if (Array.isArray(body)) {
          emitStdout(body);
        } else if (body && typeof body === "object") {
          if (!res.ok && hasId && body.jsonrpc !== "2.0") {
            emitStdout(makeRpcError(reqId, -32000, `Remote MCP HTTP ${res.status}: ${text.slice(0, 300)}`));
          } else {
            if (hasId && body.id === null && body.error) {
              body.id = reqId;
            }
            emitStdout(body);
          }
        }
      } catch {
        if (hasId) {
          emitStdout(makeRpcError(reqId, -32000, `Remote MCP HTTP ${res.status}: non-JSON response`));
        }
      }
    } catch (err) {
      if (hasId) {
        const msg = err?.name === "AbortError"
          ? `Remote MCP request timed out after ${opts.timeoutMs}ms`
          : `Remote MCP transport error: ${err?.message || String(err)}`;
        emitStdout(makeRpcError(reqId, -32000, msg));
      } else {
        process.stderr.write(`meridian-mcp notification error: ${err?.message || String(err)}\n`);
      }
    } finally {
      clearTimeout(timer);
    }
  }

  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return;
    }
    let isInit = false;
    try {
      const peek = JSON.parse(trimmed);
      isInit = Boolean(peek && typeof peek === "object" && !Array.isArray(peek) && peek.method === "initialize");
    } catch {
      isInit = false;
    }
    const priorInit = isInit ? null : initPromise;
    const task = forwardMessage(trimmed, priorInit).finally(() => {
      inFlight.delete(task);
    });
    if (isInit) {
      initPromise = task;
    }
    inFlight.add(task);
  });

  await new Promise((resolve) => {
    rl.on("close", resolve);
  });

  if (inFlight.size > 0) {
    await Promise.allSettled([...inFlight]);
  }
}

main().catch((err) => {
  process.stderr.write(`meridian-mcp fatal: ${err?.message || String(err)}\n`);
  process.exit(1);
});
