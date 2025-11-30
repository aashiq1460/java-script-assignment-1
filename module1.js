//1
console.log("I'm printing to console!");
//2
const name = prompt("Enter your name:");
document.body.innerHTML = "Hello, " + name + "!";
//3
const n1 = Number(prompt("Enter first integer:"));
const n2 = Number(prompt("Enter second integer:"));
const n3 = Number(prompt("Enter third integer:"));

const sum = n1 + n2 + n3;
const product = n1 * n2 * n3;
const average = sum / 3;

document.body.innerHTML =
  "Sum: " + sum + "<br>" +
  "Product: " + product + "<br>" +
  "Average: " + average;
//4
const studentName = prompt("Enter student's name:");

const randomNumber = Math.floor(Math.random() * 4) + 1;
let house;

if (randomNumber === 1) {
  house = "Gryffindor";
} else if (randomNumber === 2) {
  house = "Slytherin";
} else if (randomNumber === 3) {
  house = "Hufflepuff";
} else {
  house = "Ravenclaw";
}

document.body.innerHTML = studentName + ", you are " + house + ".";
//5
const year = Number(prompt("Enter a year:"));
let text;

if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {
  text = year + " is a leap year.";
} else {
  text = year + " is not a leap year.";
}

document.body.innerHTML = text;
//6
const shouldCalculate = confirm("Should I calculate the square root?");

if (shouldCalculate) {
  const number = Number(prompt("Enter a number:"));
  if (number < 0) {
    document.body.innerHTML = "The square root of a negative number is not defined";
  } else {
    const root = Math.sqrt(number);
    document.body.innerHTML = "The square root is " + root;
  }
} else {
  document.body.innerHTML = "The square root is not calculated.";
}
//7
const rolls = Number(prompt("Enter number of dice rolls:"));
let total = 0;

for (let i = 0; i < rolls; i++) {
  const die = Math.floor(Math.random() * 6) + 1;
  total += die;
}

document.body.innerHTML = "Sum of dice rolls: " + total;
//8
const startYear = Number(prompt("Enter start year:"));
const endYear = Number(prompt("Enter end year:"));

let html = "<ul>";

for (let year = startYear; year <= endYear; year++) {
  const isLeap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  if (isLeap) {
    html += "<li>" + year + "</li>";
  }
}

html += "</ul>";

document.body.innerHTML = html;
//9
const num = Number(prompt("Enter an integer:"));
let isPrime = true;

if (num <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
}

if (isPrime) {
  document.body.innerHTML = num + " is a prime number.";
} else {
  document.body.innerHTML = num + " is not a prime number.";
}
//10
const diceCount = Number(prompt("Enter number of dice:"));
const targetSum = Number(prompt("Enter target sum:"));

const simulations = 10000;
let successCount = 0;

for (let i = 0; i < simulations; i++) {
  let sum = 0;
  for (let j = 0; j < diceCount; j++) {
    const die = Math.floor(Math.random() * 6) + 1;
    sum += die;
  }
  if (sum === targetSum) {
    successCount++;
  }
}

const probability = (successCount / simulations) * 100;
const resultText =
  "Probability to get sum " +
  targetSum +
  " with " +
  diceCount +
  " dice is " +
  probability.toFixed(2) +
  "%";

document.body.innerHTML = resultText;


