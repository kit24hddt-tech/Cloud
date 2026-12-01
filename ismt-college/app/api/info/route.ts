import os from "node:os";

// Reports which server instance answered. Handy for proving load balancing and autoscaling.
export const dynamic = "force-dynamic";

export function GET() {
  const g = globalThis as { __stressUntil?: number };
  const cpus = os.cpus().length;
  return Response.json(
    {
      hostname: os.hostname(),
      time: new Date().toISOString(),
      uptimeSeconds: Math.round(os.uptime()),
      processUptimeSeconds: Math.round(process.uptime()),
      load1m: Number(os.loadavg()[0].toFixed(2)),
      cpus,
      memFreeMB: Math.round(os.freemem() / 1048576),
      memTotalMB: Math.round(os.totalmem() / 1048576),
      node: process.version,
      region: process.env.AZURE_REGION ?? "unknown",
      stressActive: (g.__stressUntil ?? 0) > Date.now(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
