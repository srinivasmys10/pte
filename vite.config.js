import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import scoreHandler from "./netlify/functions/score.mjs";

/**
 * Serve the Netlify Function at /api/score during `vite dev` and `vite preview`
 * so AI scoring behaves the same locally as on Netlify. In production Netlify
 * routes /api/score straight to netlify/functions/score.mjs; this plugin is not
 * part of the built bundle.
 */
function scoreApiPlugin() {
  const attach = (server) => {
    server.middlewares.use("/api/score", async (req, res) => {
      try {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const body = Buffer.concat(chunks);
        const headers = new Headers();
        for (const [key, value] of Object.entries(req.headers)) {
          if (typeof value === "string") headers.set(key, value);
          else if (Array.isArray(value)) headers.set(key, value.join(", "));
        }
        headers.set("content-length", String(body.length));
        const host = req.headers.host ?? "127.0.0.1";
        const request = new Request(`http://${host}/api/score`, {
          method: req.method ?? "GET",
          headers,
          body: req.method === "GET" || req.method === "HEAD" ? undefined : body,
        });
        const response = await scoreHandler(request);
        res.statusCode = response.status;
        response.headers.forEach((value, key) => res.setHeader(key, value));
        const text = await response.text();
        res.end(text);
      } catch (error) {
        console.error("[api/score] local handler failed:", error?.message ?? error);
        res.statusCode = 500;
        res.setHeader("content-type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ ok: false, error: "Local scoring handler failed." }));
      }
    });
  };
  return {
    name: "pte-score-api",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

export default defineConfig({
  plugins: [react(), scoreApiPlugin()],
  base: "./",
  server: { host: "127.0.0.1", port: 5173 },
  preview: { host: "127.0.0.1", port: 4173 },
});
