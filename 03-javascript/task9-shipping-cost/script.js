const weightKg = 7.5;
const distanceKm = 120;
const ratePerKg = 2.5;
const ratePerKm = 0.1;
const baseFee = 5.0;

console.log(`Package: ${weightKg} kg, ${distanceKm} km`);

const shippingCost = baseFee + (weightKg * ratePerKg) + (distanceKm * ratePerKm);

console.log(`Subtotal: $${shippingCost.toFixed(2)}`);

const discount = 10; // 10% discount

console.log(`Discount (10%): $${(shippingCost * (discount / 100)).toFixed(2)}`);
const discountedCost = shippingCost - (shippingCost * (discount / 100));

const finalCost = discountedCost;
console.log(`Total: $${finalCost.toFixed(2)}`);