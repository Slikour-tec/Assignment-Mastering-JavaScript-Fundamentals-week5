// Part 1: JavaScript Basics — Variables, Data Types, Conditionals
// ---------------------------------------------------------------

// Variable declaration
let userName = "";
let counter = 0;

// Function to greet user using conditionals
function greetUser() {
  userName = document.getElementById("username").value;

  // Conditional logic
  if (userName.trim() === "") {
    document.getElementById("greeting").textContent = "Please enter your name.";
  } else {
    document.getElementById("greeting").textContent = `Hello, ${userName}! Welcome to JavaScript!`;
  }
}

// Part 2: JavaScript Functions — Reusability
// ------------------------------------------

// Function to calculate total from an array of numbers
function calculateTotal(numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

// Function to format a string nicely
function formatString(str) {
  return str.trim().toUpperCase();
}

// Example usage in console
console.log("Formatted:", formatString("  javascript is fun!  "));
console.log("Total:", calculateTotal([5, 10, 15]));

// Part 3: JavaScript Loops — Repetition & Iteration
// --------------------------------------------------

// Loop example 1: for loop to display even numbers
function showEvenNumbers() {
  const list = document.getElementById("evenNumbersList");
  list.innerHTML = ""; // Clear list first

  for (let i = 2; i <= 10; i += 2) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }
}

// Loop example 2: while loop to simulate a countdown
function countdown(n) {
  while (n > 0) {
    console.log(n);
    n--;
  }
  console.log("Blast off!");
}

// Run the even numbers loop on page load
showEvenNumbers();

// Part 4: DOM Manipulation — Interactivity
// ----------------------------------------

// DOM Interaction 1: Updating text content (done in greetUser)

// DOM Interaction 2: Toggling counter
function increaseCounter() {
  counter++;
  document.getElementById("counterDisplay").textContent = counter;
}

// DOM Interaction 3: Reset counter
function resetCounter() {
  counter = 0;
  document.getElementById("counterDisplay").textContent = counter;
}
