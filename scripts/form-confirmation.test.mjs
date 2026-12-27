import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { formsubmitAccepted } from "../src/app/form-confirmation.mjs";
const cases = [[200, '{"success":true}', true], [200, '{"success":"true"}', true], [200, '{"success":false}', false], [200, '{"success":"false"}', false], [200, '{}', false], [200, '<html>Activation needed</html>', false], [429, '{"success":true}', false], [500, '{}', false], [200, 'null', false]];
for (const [status, body, expected] of cases) test(`${status}: ${body}`, async () => assert.equal(await formsubmitAccepted(new Response(body, {status})), expected));
test("both browser submissions require explicit confirmation", () => {
  const page = readFileSync(new URL("../src/app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /if \(await formsubmitAccepted\(res\)\) setStorySubmitted\(true\)/);
  assert.match(page, /if \(!\(await formsubmitAccepted\(fallbackRes\)\)\) throw/);
  assert.match(page, /else if \(res.ok && data.ok === true && data.fallback !== true\)/);
});
test("provider credentials and raw responses are not logged", () => {
  const api = readFileSync(new URL("../src/app/api/subscribe/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(api, /console\.error[^\n]*(KIT_API_KEY|errText|, err\b)/);
});
