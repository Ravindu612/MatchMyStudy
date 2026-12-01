import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("language practice page hides the purchase box until checkout is ready", () => {
  const source = readFileSync(
    new URL("../../app/language-study/[skill]/[language]/page.tsx", import.meta.url),
    "utf8"
  );

  // The public "What a purchase includes" box must only render when
  // checkout is ready, so Google does not index "Coming soon… Nothing
  // was charged" copy. The real offer is shown automatically once
  // isCheckoutReady(config) is true.
  const purchaseBox = source.match(
    /\{isCheckoutReady\(config\) \? \(\s*<section[\s\S]*?What a purchase includes[\s\S]*?<\/section>\s*\) : null\}/
  );

  assert.ok(
    purchaseBox,
    'Wrap the "What a purchase includes" section in isCheckoutReady(config) so it is omitted until checkout works.'
  );
  assert.doesNotMatch(purchaseBox[0], /checkoutNotConnectedMessage|Coming soon/);
  assert.match(purchaseBox[0], /productOffer\("task_batch"\)/);
  assert.match(purchaseBox[0], /productOffer\("mock_test"\)/);
});
