// Adds up an order and takes off a discount.
// discountPercent is a whole number, so 10 means 10% off.
export function orderTotal(items, discountPercent = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * discountPercent;
  return subtotal - discount;
}

export const holidaySale = { name: "Holiday sale", discountPercent: 10 };
