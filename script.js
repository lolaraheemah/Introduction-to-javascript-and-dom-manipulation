// ====================
// Part 1: Variables & Conditionals
// ====================

let userName = "Omolola";
let age = 20;
let isStudent = true;

if (age >= 18) {
  console.log(userName + " is an adult.");
} else {
  console.log(userName + " is a minor.");
}

// ====================
// Part 2: Custom Functions
// ====================

// Function 1: Greet the user
function greetUser(name) {
  return "Hello, " + name + "!";
}
console.log(greetUser(userName));

// Function 2: Check if a number is even or odd
function checkEvenOdd(number) {
  return number % 2 === 0 ? "Even" : "Odd";
}
console.log("5 is " + checkEvenOdd(5));

// ====================
// Part 3: Loops
// ====================

// Loop 1: For loop (print numbers 1–5)
for (let i = 1; i <= 5; i++) {
  console.log("Number: " + i);
}

// Loop 2: While loop (count down from 3)
let count = 3;
while (count > 0) {
  console.log("Countdown: " + count);
  count--;
}

// ====================
// Part 4: DOM Interactions
// ====================

// 1. Change text content when button is clicked
document.getElementById("change-text").addEventListener("click", function() {
  document.getElementById("description").textContent = "The text has been changed with JavaScript!";
});

// 2. Toggle background color when button is clicked
document.getElementById("toggle-color").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});

// 3. Display a list of numbers when button is clicked
document.getElementById("show-list").addEventListener("click", function() {
  let numberList = document.getElementById("number-list");
  numberList.innerHTML = ""; // clear old items
  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = "Number " + i;
    numberList.appendChild(li);
  }
});

// Extra style toggle
// Add dark mode CSS dynamically
const style = document.createElement("style");
style.innerHTML = `
  .dark-mode {
    background-color: black;
    color: white;
  }
`;
document.head.appendChild(style);
