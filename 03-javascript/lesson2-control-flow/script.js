const weightKg = 12;
if (weightKg >= 10) {
  console.log("Heavy package");
}
else {
  console.log("Standard package");
}
let rate;
if (weightKg <=10) {
  rate = 2.5;
}
else {
  rate = 2;
}
console.log(`Rate per kg: $${rate}`);
const isExpress = true;
const distanceKm = 300;
if (isExpress && distanceKm > 100) {
  console.log("Express long distance");
}
if (isExpress || distanceKm > 20) {
  console.log("Special handling");
}
for (let i = 1; i <= 5; i++) {
  console.log(`Row ${i}`);
}
const baseFee = 5;
const ratePerKg = 2.5;
for (let kg = 1; kg <= 10; kg++) {
  const cost = baseFee + (kg * ratePerKg);
  console.log(` ${kg} kg: $${cost.toFixed(2)}`);
}
let counter = 1;
while (counter <= 3) {
  console.log(counter);
  counter++;
}