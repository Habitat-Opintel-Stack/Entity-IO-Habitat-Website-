import { strict as assert } from "node:assert";
import { test } from "node:test";
import { mobileSwipePage } from "./mobile-swipe.ts";

test("swipes navigate between pages in both directions", () => {
  assert.equal(mobileSwipePage(0, 3, 0, -100, true, true), 1);
  assert.equal(mobileSwipePage(2, 3, 0, -100, true, true), 3);
  assert.equal(mobileSwipePage(3, 3, 0, 100, true, false), 2);
  assert.equal(mobileSwipePage(3, 3, 0, -100, false, true), 2);
  assert.equal(mobileSwipePage(0, 3, 0, 100, true, true), null);
});

test("native scrolling and taps do not change pages", () => {
  assert.equal(mobileSwipePage(3, 3, 0, 100, false, false), null);
  assert.equal(mobileSwipePage(1, 3, 0, -100, false, false), null);
  assert.equal(mobileSwipePage(2, 3, 10, 20, true, true), null);
  assert.equal(mobileSwipePage(2, 3, 100, 65, true, true), null);
});
