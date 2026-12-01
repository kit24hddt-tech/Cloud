"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Info = {
  hostname: string;
  time: string;
  processUptimeSeconds: number;
  load1m: number;
  cpus: number;
  memFreeMB: number;
  memTotalMB: number;
  node: string;
  region: string;
  stressActive: boolean;
};

export default function LiveStatus() {
  const [info, setInfo] = useState<Info | null>(null);
  const [error, setError] = useState(false);
  const [auto, setAuto] = useState(true);
  const [history, setHistory] = useState<string[]>([]);
  const [seen, setSeen] = useState<string[]>([]);
  const busy = useRef(false);

  const refresh = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      const res = await fetch("/api/info", { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data: Info = await res.json();
      setInfo(data);
      setError(false);
      setHistory((h) => [data.hostname, ...h].slice(0, 12));
      setSeen((s) => (s.includes(data.hostname) ? s : [...s, data.hostname]));
    } catch {
      setError(true);
    } finally {
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    refresh();
    if (!auto) return;
    const id = setInterval(refresh, 3000);
    return () => clearInterval(id);
  }, [auto, refresh]);

  return (
    <div>
      <p>
        <span className="dot" style={error ? { background: "var(--crimson)", boxShadow: "0 0 0 4px rgba(179,32,46,.18)" } : undefined} />
        {error ? "Cannot reach the server" : info ? "Serving this page right now" : "Connecting…"}
      </p>

      <div className="status-grid">
        <div className="tile"><small>Server instance</small><b>{info?.hostname ?? "…"}</b></div>
        <div className="tile"><small>Region</small><b>{info?.region ?? "…"}</b></div>
        <div className="tile"><small>CPU load (1 min)</small><b>{info ? `${info.load1m} / ${info.cpus} cores` : "…"}</b></div>
        <div className="tile"><small>Memory free</small><b>{info ? `${info.memFreeMB} / ${info.memTotalMB} MB` : "…"}</b></div>
        <div className="tile"><small>Process uptime</small><b>{info ? `${info.processUptimeSeconds}s` : "…"}</b></div>
        <div className="tile"><small>Distinct instances seen</small><b>{seen.length}</b></div>
      </div>

      {info?.stressActive && <p className="alert err">CPU load test is running on this instance.</p>}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "8px 0 16px" }}>
        <button className="btn btn-sm" onClick={refresh}>Refresh now</button>
        <button className="btn btn-sm btn-ghost" onClick={() => setAuto((a) => !a)}>
          {auto ? "Pause auto-refresh" : "Resume auto-refresh"}
        </button>
      </div>

      <p className="muted" style={{ marginBottom: 6 }}>
        Recent responses (newest first). Different names here mean the load balancer is spreading requests across instances.
      </p>
      <div className="history" aria-live="off">
        {history.map((h, i) => <span className="chip" key={i}>{h}</span>)}
      </div>
    </div>
  );
}
