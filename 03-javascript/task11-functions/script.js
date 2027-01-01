function getRate(weightKg) {
  if (weightKg <= 2) {
    return 3;
  } else if (weightKg <= 10) {
    return 2.5;
  } else {
    return 2;
  }
}
function calculateTotal(weightKg, distanceKm, isExpress) {
  const baseFee = 5;
  const distanceFee = 0.1;
  const weightCharge = weightKg * getRate(weightKg);
  const distanceCharge = distanceKm * distanceFee;
  const subtotalCost = baseFee + weightCharge + distanceCharge;
  let expressFee = 0;
  if (isExpress) {
  // Add express shipping fee
  expressFee = subtotalCost * 0.5; // Express shipping fee
  }
  const amountAfterExpress = subtotalCost + expressFee;
  let discountPercent = 0;
  if (amountAfterExpress > 100) {
  // Apply discount if amountAfterExpress exceeds $100
  discountPercent = 10; // 10% discount
  }
  const discountAmount = amountAfterExpress * (discountPercent / 100);
  const totalCost = amountAfterExpress - discountAmount;
  return totalCost;
}

console.log(calculateTotal(12, 300, true));
console.log(calculateTotal(40, 500, true));
console.log(calculateTotal(7.5, 120, false));

const weights = [1, 2.5, 7, 12, 40];
const distance = 300;
for (let i = 0; i < weights.length; i++) {
  const w = weights[i];
  const cost = calculateTotal(w, distance, false);
  console.log(`${w} kg, ${distance} km, standard: $${cost.toFixed(2)}`);
}