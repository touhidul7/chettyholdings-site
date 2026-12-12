/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

// Load these small server modules without adding a test runner dependency.
function load(relative) {
  const filename = path.resolve(__dirname, "..", relative);
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const testModule = { exports: {} };
  const localRequire = (id) =>
    id.startsWith("@/")
      ? require(path.resolve(__dirname, "..", id.slice(2)))
      : require(id);
  new Function("require", "module", "exports", code)(
    localRequire,
    testModule,
    testModule.exports,
  );
  return testModule.exports;
}
const { parseAndValidateRequest, PARTNER_TYPE_OPTIONS, SECTOR_OPTIONS } = load(
  "lib/request/schema.ts",
);
const { sendIntroductionEmail } = load("lib/request/email.ts");
const { verifyTurnstileToken } = load("lib/request/turnstile.ts");

function validForm() {
  const form = new FormData();
  Object.entries({
    name: " Review User ",
    organization: "Review Office",
    email: " REVIEW@example.invalid ",
    partnerType: "Family office",
    preferredRole: "Co-investor",
    timeHorizon: "Long term",
  }).forEach(([k, v]) => form.set(k, v));
  form.append("sectors", SECTOR_OPTIONS[0]);
  form.append("sectors", SECTOR_OPTIONS[7]);
  return form;
}

test("briefing validation accepts optional fields and the holding-company interest option", () => {
  const result = parseAndValidateRequest(validForm());
  assert.equal(result.ok, true);
  assert.equal(result.data.name, "Review User");
  assert.equal(result.data.email, "review@example.invalid");
  assert.equal(result.data.message, "");
  assert.equal(result.data.sectors.length, 2);
  assert.equal(
    result.data.sectors[1],
    "Holding Company / Diversified Portfolio",
  );
  assert.equal(SECTOR_OPTIONS.length, 8);
});
test("briefing validation accepts omitted optional fields and empty sector selection", () => {
  const form = validForm();
  form.delete("organization");
  form.delete("preferredRole");
  form.delete("timeHorizon");
  form.delete("sectors");
  const result = parseAndValidateRequest(form);
  assert.equal(result.ok, true);
  assert.equal(result.data.organization, "");
  assert.equal(result.data.preferredRole, "");
  assert.equal(result.data.timeHorizon, "");
  assert.deepEqual(result.data.sectors, []);
});
test("briefing validation rejects missing required fields, bad email and unknown options", () => {
  const form = validForm();
  form.delete("name");
  form.delete("partnerType");
  form.set("email", "invalid");
  form.append("sectors", "Defence");
  const result = parseAndValidateRequest(form);
  assert.equal(result.ok, false);
  for (const field of ["name", "partnerType", "email", "sectors"])
    assert.ok(result.fieldErrors[field]);
  const empty = parseAndValidateRequest(new FormData());
  assert.deepEqual(Object.keys(empty.fieldErrors).sort(), [
    "email",
    "name",
    "partnerType",
  ]);
  const invalidPartner = validForm();
  invalidPartner.set("partnerType", "Unlisted partner");
  assert.ok(parseAndValidateRequest(invalidPartner).fieldErrors.partnerType);
  assert.ok(PARTNER_TYPE_OPTIONS.includes("Family office"));
});
test("briefing validation rejects oversized message and non-text sectors", () => {
  const form = validForm();
  form.set("message", "x".repeat(3001));
  form.append("sectors", new Blob(["sports"]), "sector.txt");
  const result = parseAndValidateRequest(form);
  assert.equal(result.ok, false);
  assert.ok(result.fieldErrors.message);
  assert.ok(result.fieldErrors.sectors);
});
test("delivery is fail-closed, uses the designated inbox, and includes every briefing field", async () => {
  const saved = { ...process.env };
  const originalFetch = global.fetch;
  const requests = [];
  global.fetch = async (url, options) => {
    requests.push({ url, ...options });
    return { ok: true };
  };
  try {
    process.env.NODE_ENV = "production";
    for (const key of [
      "NO_INDEX",
      "VERCEL_ENV",
      "CF_PAGES_BRANCH",
      "IR_INBOX_EMAIL",
      "STAGING_IR_EMAIL",
      "RESEND_API_KEY",
      "EMAIL_API_KEY",
      "EMAIL_FROM",
    ])
      delete process.env[key];
    const submission = parseAndValidateRequest(validForm()).data;
    const input = { submission, requestId: "test-request" };
    assert.equal(
      (await sendIntroductionEmail(input)).reason,
      "missing_recipient",
    );
    process.env.IR_INBOX_EMAIL = "designated@example.invalid";
    assert.equal(
      (await sendIntroductionEmail(input)).reason,
      "missing_email_credentials",
    );
    assert.equal(requests.length, 0);
    process.env.EMAIL_FROM = "sender@example.invalid";
    process.env.RESEND_API_KEY = "test-only";
    assert.equal((await sendIntroductionEmail(input)).ok, true);
    const body = JSON.parse(requests[0].body);
    assert.deepEqual(body.to, ["designated@example.invalid"]);
    assert.equal(body.reply_to, submission.email);
    for (const label of [
      "Name:",
      "Organization:",
      "Email:",
      "Partner type:",
      "Preferred role:",
      "Time horizon:",
      "Sectors of interest:",
      "Message:",
    ])
      assert.ok(body.text.includes(label));
    assert.equal(requests.length, 1, "Only designated CH inbox is emailed");
    process.env.NO_INDEX = "1";
    assert.equal(
      (await sendIntroductionEmail(input)).reason,
      "missing_recipient",
      "Preview never falls back to production inbox",
    );
    process.env.STAGING_IR_EMAIL = "staging@example.invalid";
    await sendIntroductionEmail(input);
    assert.deepEqual(JSON.parse(requests[1].body).to, [
      "staging@example.invalid",
    ]);
    global.fetch = async () => ({ ok: false });
    assert.equal((await sendIntroductionEmail(input)).ok, false);
    global.fetch = async () => {
      throw new Error("network failure");
    };
    assert.equal((await sendIntroductionEmail(input)).ok, false);
  } finally {
    global.fetch = originalFetch;
    for (const key of Object.keys(process.env))
      if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
  }
});
test("production bot verification cannot use the development bypass", async () => {
  const saved = { ...process.env };
  const originalFetch = global.fetch;
  try {
    process.env.NODE_ENV = "production";
    process.env.TURNSTILE_BYPASS_DEV = "1";
    delete process.env.TURNSTILE_SECRET_KEY;
    assert.equal((await verifyTurnstileToken({ token: "" })).ok, false);
    process.env.TURNSTILE_SECRET_KEY = "test-secret";
    assert.equal(
      (await verifyTurnstileToken({ token: "" })).reason,
      "missing_token",
    );
    global.fetch = async () => ({
      ok: true,
      json: async () => ({ success: false }),
    });
    assert.equal((await verifyTurnstileToken({ token: "invalid" })).ok, false);
    global.fetch = async () => ({
      ok: true,
      json: async () => ({ success: true }),
    });
    assert.equal(
      (await verifyTurnstileToken({ token: "test-token" })).ok,
      true,
    );
  } finally {
    global.fetch = originalFetch;
    for (const key of Object.keys(process.env))
      if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
  }
});
