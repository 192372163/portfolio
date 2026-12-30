import test from "node:test";
import assert from "node:assert/strict";
import { validateContactMessage } from "../shared/contact-validation.js";
import contactHandler from "../api/contact.js";

const validMessage = {
  name: "Avery Developer",
  email: "avery@example.com",
  subject: "Portfolio question",
  message: "I'd like to talk about a project opportunity.",
};

test("accepts a complete, valid contact message", () => {
  assert.equal(validateContactMessage(validMessage), null);
});

test("rejects missing fields, malformed email, and oversized content", () => {
  assert.match(validateContactMessage({}), /Name must be/);
  assert.match(
    validateContactMessage({ ...validMessage, email: "not-an-email" }),
    /valid email address/,
  );
  assert.match(
    validateContactMessage({ ...validMessage, message: "short" }),
    /Message must be/,
  );
  assert.match(
    validateContactMessage({ ...validMessage, subject: "x".repeat(151) }),
    /Subject must be/,
  );
});

function createResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: "",
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader(name, value) {
      this.headers[name] = value;
      return this;
    },
    end(body) {
      this.body = body;
    },
  };
}

test("contact endpoint rejects unsupported methods and invalid input", async () => {
  const methodResponse = createResponse();
  await contactHandler({ method: "GET" }, methodResponse);
  assert.equal(methodResponse.statusCode, 405);
  assert.equal(methodResponse.headers.Allow, "POST");

  const inputResponse = createResponse();
  await contactHandler({ method: "POST", body: { ...validMessage, email: "invalid" } }, inputResponse);
  assert.equal(inputResponse.statusCode, 400);
  assert.match(JSON.parse(inputResponse.body).error, /valid email address/);
});

test("contact endpoint reports missing email configuration instead of false success", async () => {
  const names = ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"];
  const original = Object.fromEntries(names.map((name) => [name, process.env[name]]));
  names.forEach((name) => { delete process.env[name]; });
  try {
    const response = createResponse();
    await contactHandler({ method: "POST", body: validMessage }, response);
    assert.equal(response.statusCode, 503);
    assert.equal(JSON.parse(response.body).success, undefined);
  } finally {
    names.forEach((name) => {
      if (original[name] === undefined) delete process.env[name];
      else process.env[name] = original[name];
    });
  }
});

test("contact endpoint confirms delivery only after the provider accepts the email", async () => {
  const names = ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"];
  const original = Object.fromEntries(names.map((name) => [name, process.env[name]]));
  const originalFetch = globalThis.fetch;
  process.env.RESEND_API_KEY = "test-key";
  process.env.CONTACT_TO_EMAIL = "owner@example.com";
  process.env.CONTACT_FROM_EMAIL = "Portfolio <verified@example.com>";

  try {
    globalThis.fetch = async (url, options) => {
      assert.equal(url, "https://api.resend.com/emails");
      assert.equal(options.headers.Authorization, "Bearer test-key");
      return { ok: true };
    };
    const delivered = createResponse();
    await contactHandler({ method: "POST", body: validMessage }, delivered);
    assert.equal(delivered.statusCode, 200);
    assert.equal(JSON.parse(delivered.body).success, true);

    globalThis.fetch = async () => ({ ok: false, text: async () => "provider error" });
    const rejected = createResponse();
    await contactHandler({ method: "POST", body: validMessage }, rejected);
    assert.equal(rejected.statusCode, 502);
    assert.equal(JSON.parse(rejected.body).success, undefined);
  } finally {
    globalThis.fetch = originalFetch;
    names.forEach((name) => {
      if (original[name] === undefined) delete process.env[name];
      else process.env[name] = original[name];
    });
  }
});
