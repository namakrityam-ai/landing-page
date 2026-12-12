import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import { getAgentHealth, handleSalesAgentTurn } from "./api/_lib/salesAgentEngine";

function loadLocalEnvVars(rootDir: string): Record<string, string | undefined> {
  const merged: Record<string, string | undefined> = { ...process.env };
  const candidates = [
    path.resolve(rootDir, "../.env"),
    path.resolve(rootDir, ".env"),
    path.resolve(rootDir, ".env.local"),
  ];

  for (const file of candidates) {
    if (!fs.existsSync(file)) continue;
    const lines = fs.readFileSync(file, "utf-8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && val !== "") {
        merged[key] = val;
      }
    }
  }
  return merged;
}

function salesAgentDevPlugin(): Plugin {
  return {
    name: "nama-krityam-sales-agent-api",
    configureServer(server) {
      server.middlewares.use("/api/sales-agent", async (req, res) => {
        const env = loadLocalEnvVars(__dirname);
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "no-store");

        if (req.method === "GET") {
          res.statusCode = 200;
          res.end(JSON.stringify(getAgentHealth(env)));
          return;
        }

        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end(JSON.stringify({ ok: false, error: "Method not allowed" }));
          return;
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const raw = Buffer.concat(chunks).toString("utf-8").trim();
          const body = raw ? JSON.parse(raw) : {};
          const ip = req.socket?.remoteAddress || "local-dev";
          const result = await handleSalesAgentTurn(body, ip, env);
          res.statusCode = result.status;
          res.end(JSON.stringify(result.body));
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Agent request failed";
          res.statusCode = 500;
          res.end(JSON.stringify({ ok: false, error: message }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "127.0.0.1",
    port: 3020,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), salesAgentDevPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
});
