"use client";

import { useState } from "react";
import { programs } from "@/lib/data";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "ok"; msg: string } | { kind: "err"; msg: string };

export default function EnquiryForm({ defaultProgram = "", withProgram = true }: { defaultProgram?: string; withProgram?: boolean }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setState({ kind: "ok", msg: json.message });
      form.reset();
    } catch (err) {
      setState({ kind: "err", msg: err instanceof Error ? err.message : "Something went wrong" });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Full name</label>
        <input id="name" name="name" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      {withProgram && (
        <div className="field">
          <label htmlFor="program">Programme of interest</label>
          <select id="program" name="program" defaultValue={defaultProgram}>
            <option value="">Not sure yet</option>
            {programs.map((p) => (
              <option key={p.slug} value={p.slug}>{p.title}</option>
            ))}
          </select>
        </div>
      )}
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={4} required />
      </div>
      <button className="btn" type="submit" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <div aria-live="polite">
        {state.kind === "ok" && <p className="alert ok">{state.msg}</p>}
        {state.kind === "err" && <p className="alert err">{state.msg}</p>}
      </div>
    </form>
  );
}
