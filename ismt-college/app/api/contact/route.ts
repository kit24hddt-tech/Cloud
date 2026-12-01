export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const program = String(body.program ?? "").trim();

  if (!name || name.length > 120) return Response.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL.test(email) || email.length > 200) return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  if (!message || message.length > 2000) return Response.json({ error: "Please enter a message (max 2000 characters)." }, { status: 400 });

  // Demo: log to stdout (visible with `journalctl -u ismt-web`). In production, write this to
  // the data tier (Azure Database for PostgreSQL) or a queue, e.g. Azure Service Bus.
  console.log(JSON.stringify({ type: "enquiry", at: new Date().toISOString(), name, email, program, message }));

  return Response.json({ message: "Thank you. Your enquiry has been received and we will reply within two working days." });
}
