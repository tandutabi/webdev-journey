const weightKg = 40;
const distanceKm = 500;
const isExpress = true;
let rate;
const baseFee = 5; // Base fee for shipping
const distanceFee = 0.1; // Fee based on distance
if (weightKg <= 2) {
  // rate for up to 2 kg package
  rate = 3;
}
else if (weightKg <= 10) {
  // rate from 2 kg to 10 kg package
  rate = 2.5;
}
else if (weightKg > 10) {
  // rate for packages over 10 kg
  rate = 2;
}
const weightCharge = weightKg * rate;
const distanceCharge = distanceKm * distanceFee;
const subtotalCost = baseFee + weightCharge + distanceCharge;

let expressFee = 0;
if (isExpress == true) {
  // Add express shipping fee
  expressFee = subtotalCost * 0.5; // Express shipping fee
}
const amountAfterExpress = subtotalCost + expressFee;

let discountPercent = 0;
if (amountAfterExpress > 100) {
  // Apply discount for express shipping if subtotal exceeds $100
  discountPercent = 10; // 10% discount
}
const discountAmount = amountAfterExpress * (discountPercent / 100);
const totalCost = amountAfterExpress - discountAmount;

console.log(`Service: ${isExpress ? 'Express' : 'Standard'}`);
console.log(`Package: ${weightKg} kg, ${distanceKm} km`);
console.log(`Subtotal: $${subtotalCost.toFixed(2)}`);
console.log(`Express Fee: $${expressFee.toFixed(2)}`);
console.log(`Discount (${discountPercent}%): $${discountAmount.toFixed(2)}`);
console.log(`Total: $${totalCost.toFixed(2)}`);