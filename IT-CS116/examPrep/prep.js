// 1. Switch Statement
// ✅ Syntax (memorize this pattern)
// let choice = "A";

// switch(choice) {
//   case "A":
//     console.log("Option A");
//     break;
//   case "B":
//     console.log("Option B");
//     break;
//   default:
//     console.log("Other");
// }
// ⚠️ Common mistakes they test:

// ❌ Forgetting break → falls through

// ❌ Case must match EXACTLY ("1" ≠ 1 sometimes depending on context)

// 🧠 What to expect:

// They’ll give:

// let x = 2;

// Then ask what prints.

// 🌍 2. Global vs Local Variables
// ✅ Key idea:

// Global = outside function → keeps value

// Local = inside function → resets every call

// 🔥 Example (IMPORTANT)
// let count = 0; // global

// function clickBtn() {
//   let x = 0; // local
//   count++;
//   x++;
//   console.log(count, x);
// }
// If button clicked 3 times:
// 1 1
// 2 1
// 3 1
// ⚠️ Trap:

// Students think x keeps increasing → it DOESN’T

// 🔁 3. Parameters & Return Values
// ✅ Pattern:
// function add(a, b) {
//   return a + b;
// }

// let result = add(2, 3);
// console.log(result); // 5
// 🔥 Nested example (they LOVE this):
// function double(x) {
//   return x * 2;
// }

// function calc(y) {
//   return double(y) + 3;
// }

// console.log(calc(4)); // ?

// 👉 Answer:

// double(4) = 8
// 8 + 3 = 11
// ☑️ 4. Radio Buttons + Checkboxes
// ✅ Basic pattern:
// <input type="radio" name="color" value="red">
// <input type="radio" name="color" value="blue">

// <input type="checkbox" id="agree">
// ✅ jQuery:
// let selected = $("input[name='color']:checked").val();
// let isChecked = $("#agree").is(":checked");
// ⚠️ Common exam tasks:

// Fill in .val()

// Use :checked

// Use .is(":checked")

// 📦 5. Arrays
// ✅ Basics:
// let arr = [10, 20, 30];

// console.log(arr[0]); // 10
// arr[1] = 50;
// 🔥 Loop pattern:
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }
// ⚠️ Common traps:

// Index starts at 0

// arr.length is 1 more than last index

// ✅ 6. Input Validation
// 💡 Usually pattern matching
// Example:
// let input = $("#name").val();

// if (input === "") {
//   alert("Required");
// }
// Regex example:
// let pattern = /^[0-9]+$/;

// if (!pattern.test(input)) {
//   alert("Numbers only");
// }
// ⚠️ Common asks:

// Check empty input

// Check numbers only

// Check length

// 🧮 7. Coding (MOST IMPORTANT)

// You’ll modify THIS:

// $(document).ready(function() {
//   $("#theBtn").click(function() {

//     let num1 = 5;
//     let num2 = 10;

//     let result = num1 + num2;

//     $("#theAll").html(
//       "Number 1 is: " + num1 + 
//       " Number 2 is: " + num2 + 
//       " Result: " + result
//     );

//   });
// });
// 🔥 Realistic exam version:
// $("#theBtn").click(function() {
//   let num1 = parseInt($("#input1").val());
//   let num2 = parseInt($("#input2").val());

//   let total = num1 + num2;

//   $("#theAll").html("Total: " + total);
// });
// ⚠️ Must remember:

// $(document).ready(...)

// $("#id").click(...)

// .val() for input

// .html() for output

// parseInt() for numbers

// What is a Recursive Function?

// A recursive function is a function that calls itself to solve a problem.

// Instead of solving everything at once, it:

// Breaks the problem into smaller pieces

// Calls itself on the smaller problem

// Stops when it reaches a base case (the simplest version of the problem)

// 🧠 The 2 REQUIRED Parts

// Every recursive function MUST have:

// 1. Base Case (stopping condition)

// 👉 Prevents infinite recursion
// 👉 Smallest problem you can solve directly

// 2. Recursive Case

// 👉 The function calls itself with a smaller input

// Function Decomposition, Pros and Cons
// Writing a program using functions
// Pro (reasons in favor of using functions in a program:
//  Easier to read / understand
//  Easier to maintain code / add or remove functions
// Since code is organized into single purpose functions that are easier to identify
//  Easier to change one aspect specifically
// Con (reasons against using functions in a program:
//  Makes code larger in some cases
//  Forces programmer to scroll back and forth to define and call functions
//  Can get confusing to know which function you’re working on because you reuse names
// Writing a program WITHOUT using functions
// Pro (reasons in favor of NOT using functions in a program):
//  A more streamlined approach to understand what the program is doing
//  Easier to just look through one function instead of having to reference back
//  Less code
// Con (reasons against writing a program that doesn’t have functions):
//  Would have to comment more for other users to understand code
//  Monolithic code is harder to organize and maintain.
//  Harder to extract / modify a single aspect