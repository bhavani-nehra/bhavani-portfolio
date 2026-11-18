export async function POST(request) {
  try {
    const { name, email, company, message } = await request.json();

    if (!name?.trim() || !message?.trim()) {
      return Response.json(
        { error: "Name and message are required." },
        { status: 400 },
      );
    }

    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const toEmail = process.env.BREVO_TO_EMAIL || "jaybhawaninehra@gmail.com";

    if (!apiKey) {
      console.error("[Brevo config error]", "BREVO_API_KEY is not configured.");
      return Response.json(
        { error: "Email service is not configured." },
        { status: 500 },
      );
    }

    if (!senderEmail) {
      console.error("[Brevo config error]", "BREVO_SENDER_EMAIL is not configured.");
      return Response.json(
        { error: "Email sender is not configured." },
        { status: 500 },
      );
    }

    const text = [
      company ? `Company / project: ${company.trim()}` : "",
      "",
      "Message:",
      message.trim(),
      "",
      `From: ${name.trim()} (${email || "No email provided"})`,
    ]
      .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
      .join("\n");

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: process.env.BREVO_SENDER_NAME || "Portfolio Contact",
          email: senderEmail,
        },
        to: [{ email: toEmail }],
        replyTo: email?.trim() ? { email: email.trim(), name: name.trim() } : undefined,
        subject: `Portfolio inquiry from ${name.trim()}`,
        textContent: text,
        htmlContent: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0d1729">
          <h2 style="margin:0 0 1rem;font-size:1.4rem">
            New message from <span style="color:#c9a84c">${escHtml(name)}</span>
          </h2>
          <p style="margin:0 0 0.5rem">
  <strong>Email:</strong> ${escHtml(email)}
</p>
          ${company ? `<p style="margin:0 0 0.5rem"><strong>Company / project:</strong> ${escHtml(company)}</p>` : ""}
${
  message
    ? `
  <p style="margin:1rem 0 0.3rem"><strong>Message:</strong></p>
  <p style="margin:0 0 0.5rem;white-space:pre-wrap;line-height:1.7">
    ${escHtml(message)}
  </p>
`
    : ""
}          <hr style="margin:1.5rem 0;border:none;border-top:1px solid #e4dccb"/>
          <p style="color:#888;font-size:0.8rem">Sent via bhavani-portfolio contact form</p>
        </div>
        `,
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      console.error("[Brevo error]", data);
      return Response.json(
        { error: data?.message || "Brevo failed to send the email." },
        { status: 502 },
      );
    }

    return Response.json({ id: data?.messageId }, { status: 200 });
  } catch (err) {
    console.error("[contact route error]", err);
    return Response.json({ error: "Internal server error." }, { status: 500 });
  }
}

/** Minimal HTML escaper — keeps the HTML email safe */
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
