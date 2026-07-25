// --- Variables ---
let name = "Kartik";       // can be reassigned
const age = 21;             // cannot be reassigned
var oldWay = "avoid using var"; // old style, avoid in modern JS

console.log(name, age, oldWay);

// --- Data types ---
let str = "Hello";          // string
let num = 42;                // number
let isActive = true;         // boolean
let empty = null;            // null
let notDefined;               // undefined
let hobbies = ["coding", "gaming", "reading"]; // array
let person = { name: "Kartik", age: 21 };       // object

console.log(typeof str, typeof num, typeof isActive);
console.log(hobbies);
console.log(person);

// --- Functions ---

// Regular function
function greet(userName) {
  return "Hello, " + userName;
}
console.log(greet("Kartik"));

// Arrow function
const greetArrow = (userName) => {
  return `Hello, ${userName}`; // template literal
};
console.log(greetArrow("Kartik"));

// --- Conditionals ---
let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 75) {
  console.log("Grade: B");
} else {
  console.log("Grade: C");
}

// --- Loops ---
for (let i = 1; i <= 5; i++) {
  console.log("Loop count:", i);
}

hobbies.forEach((hobby) => {
  console.log("Hobby:", hobby);
});