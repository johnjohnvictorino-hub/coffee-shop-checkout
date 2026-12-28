import test from "node:test";
import assert from "node:assert/strict";
import { orderTotal } from "../src/checkout.js";

const order = [
  { name: "Bag of beans", price: 20, quantity: 2 },
  { name: "Latte", price: 5, quantity: 2 },
];

test("a $50 order with no discount costs $50", () => {
  assert.equal(orderTotal(order), 50);
});

test("a $50 order with 10% off costs $45", () => {
  assert.equal(orderTotal(order, 10), 45);
});
