import os from "node:os";
import { Worker } from "node:worker_threads";

// DEMO ONLY: burns CPU on the instance that receives the request so you can show
// the Azure autoscale rule adding instances. Disabled unless ENABLE_STRESS=true and
// the caller supplies the secret STRESS_KEY. Remove or disable after the demo.
export const dynamic = "force-dynamic";

const MAX_SECONDS = 300;

export async function GET(req: Request) {
  if (process.env.ENABLE_STRESS !== "true") {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  const url = new URL(req.url);
  const key = process.env.STRESS_KEY;
  if (!key || url.searchParams.get("key") !== key) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  const seconds = Math.min(Math.max(Number(url.searchParams.get("seconds")) || 60, 1), MAX_SECONDS);
  const g = globalThis as { __stressUntil?: number };

  if ((g.__stressUntil ?? 0) > Date.now()) {
    return Response.json({ hostname: os.hostname(), started: false, reason: "already running" });
  }

  g.__stressUntil = Date.now() + seconds * 1000;
  const code = `const end = ${g.__stressUntil}; while (Date.now() < end) { Math.sqrt(Math.random() * 1e9); }`;
  const threads = os.cpus().length;
  for (let i = 0; i < threads; i++) {
    new Worker(code, { eval: true }).on("error", () => {});
  }

  return Response.json({ hostname: os.hostname(), started: true, seconds, threads });
}
