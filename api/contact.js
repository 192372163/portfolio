import { validateContactMessage } from "../shared/contact-validation.js";

function respond(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

export default async function contactHandler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return respond(res, 405, { error: "Only POST requests are supported." });
  }

  const payload = req.body;
  if (payload?.website) {
    return respond(res, 200, { success: true });
  }

  const validationError = validateContactMessage(payload);
  if (validationError) {
    return respond(res, 400, { error: validationError });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return respond(res, 503, {
      error: "The contact service is not configured yet. Please email chandrareddy9545@gmail.com directly.",
    });
  }

  const { name, email, subject, message } = payload;

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email.trim(),
        subject: `Portfolio contact: ${subject.trim()}`,
        text: `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`,
      }),
    });

    if (!providerResponse.ok) {
      const providerError = await providerResponse.text();
      console.error("Contact email provider rejected the request:", providerError);
      return respond(res, 502, {
        error: "Your message could not be sent right now. Please try again or email directly.",
      });
    }
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return respond(res, 502, {
      error: "Your message could not be sent right now. Please try again or email directly.",
    });
  }

  return respond(res, 200, { success: true });
}
