const weightKg = 7.5;
const distanceKm = 120;
const ratePerKg = 5.0;
const ratePerKm = 0.1;
const baseFee = 5.0;

console.log(`Calculating shipping cost for weight: ${weightKg} kg and distance: ${distanceKm} km`);

const shippingCost = baseFee + (weightKg * ratePerKg) + (distanceKm * ratePerKm);

console.log(`The calculated shipping cost is: $${shippingCost.toFixed(2)}`);

const discount = 10; // 10% discount
const discountedCost = shippingCost - (shippingCost * (discount / 100));

const finalCost = discountedCost.toFixed(2);
console.log(`The final shipping cost is: $${finalCost}`);