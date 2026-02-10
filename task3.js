//reduce()
let numbers = [10, 20, 30, 40];

let sum = numbers.reduce((total, num) => total + num, 0);

console.log("Sum:", sum);
//find()
let arr = [5, 10, 15, 20];
let value = 15;

let found = arr.find(num => num === value);

console.log("Found value:", found);
//includes()
let items = [1, 2, 3, 4, 5];
let checkValue = 3;

let result = items.includes(checkValue);

console.log("Value available:", result);
