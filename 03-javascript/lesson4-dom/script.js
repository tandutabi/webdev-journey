const title = document.querySelector('#title');
title.textContent = "Changed by JavaScript";
const btn = document.querySelector('#btn');
const output = document.querySelector('#output');
let clicks = 0;

btn.addEventListener('click', function() {
    clicks++;
    output.textContent = `Clicked ${clicks} times`;
});
const a = document.querySelector('#a');
const b = document.querySelector('#b');
const sum = document.querySelector('#sum');
document.querySelector('#add').addEventListener('click', function() {
    sum.textContent = Number(a.value) + Number(b.value);
});
const quote = { subtotal: 59, expressFee: 29.5, total: 88.5 };
console.log(quote.total);
