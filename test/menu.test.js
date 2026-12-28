import test from "node:test";
import assert from "node:assert/strict";
import { menu } from "../src/menu.js";

test("every item on the menu has a price", () => {
  for (const item of menu) assert.ok(item.price > 0);
});
