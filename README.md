# 📘 JavaScript – From Basics to Async/Await

A personal reference guide covering everything I've learned in JavaScript — from core fundamentals to DOM manipulation, events, and asynchronous programming.

---

## 📚 Table of Contents

1. [Basics](#1-basics)
2. [Functions](#2-functions)
3. [Arrays & Objects](#3-arrays--objects)
4. [ES6+ Features](#4-es6-features)
5. [DOM Manipulation](#5-dom-manipulation)
6. [DOM Events](#6-dom-events)
7. [Async JavaScript – Callbacks](#7-async-javascript--callbacks)
8. [Promises](#8-promises)
9. [Async / Await](#9-async--await)
10. [Error Handling](#10-error-handling)

---

## 1. Basics

### Variables
```js
var name = "Devendra";     // function-scoped, avoid using
let age = 22;              // block-scoped, can reassign
const PI = 3.14;           // block-scoped, cannot reassign
```

### Data Types
```js
// Primitive
let str = "Hello";         // String
let num = 42;              // Number
let bool = true;           // Boolean
let nothing = null;        // Null
let undef;                 // Undefined
let sym = Symbol("id");    // Symbol

// Non-Primitive
let obj = { name: "Dev" }; // Object
let arr = [1, 2, 3];       // Array
```

### Operators
```js
// Arithmetic
5 + 3    // 8
10 % 3   // 1 (modulo)
2 ** 4   // 16 (exponentiation)

// Comparison
5 == "5"   // true  (loose equality)
5 === "5"  // false (strict equality)

// Logical
true && false  // false
true || false  // true
!true          // false
```

### Conditional Statements
```js
if (age >= 18) {
  console.log("Adult");
} else if (age >= 13) {
  console.log("Teen");
} else {
  console.log("Child");
}

// Ternary
let status = age >= 18 ? "Adult" : "Minor";

// Switch
switch (day) {
  case "Mon": console.log("Monday"); break;
  default: console.log("Other day");
}
```

### Loops
```js
for (let i = 0; i < 5; i++) { console.log(i); }

let i = 0;
while (i < 5) { console.log(i); i++; }

// for...of (arrays)
for (let item of [1, 2, 3]) { console.log(item); }

// for...in (objects)
for (let key in { a: 1, b: 2 }) { console.log(key); }
```

---

## 2. Functions

```js
// Function Declaration
function greet(name) {
  return `Hello, ${name}!`;
}

// Function Expression
const greet = function(name) {
  return `Hello, ${name}!`;
};

// Arrow Function
const greet = (name) => `Hello, ${name}!`;

// Default Parameters
function add(a, b = 10) { return a + b; }

// Rest Parameters
function sum(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}

// Higher-Order Functions
function operate(a, b, fn) { return fn(a, b); }
operate(3, 4, (a, b) => a + b); // 7
```

---

## 3. Arrays & Objects

### Array Methods
```js
const nums = [1, 2, 3, 4, 5];

nums.map(n => n * 2);          // [2, 4, 6, 8, 10]
nums.filter(n => n % 2 === 0); // [2, 4]
nums.reduce((acc, n) => acc + n, 0); // 15
nums.find(n => n > 3);         // 4
nums.includes(3);              // true
nums.forEach(n => console.log(n));

// Spread / Destructuring
const [first, ...rest] = nums;
const copy = [...nums, 6];
```

### Object Methods
```js
const user = { name: "Dev", age: 22 };

// Destructuring
const { name, age } = user;

// Spread
const updated = { ...user, city: "Mumbai" };

// Useful methods
Object.keys(user);    // ["name", "age"]
Object.values(user);  // ["Dev", 22]
Object.entries(user); // [["name","Dev"], ["age",22]]
```

---

## 4. ES6+ Features

```js
// Template Literals
const msg = `Hello, ${name}! You are ${age} years old.`;

// Optional Chaining
const city = user?.address?.city; // no error if undefined

// Nullish Coalescing
const role = user.role ?? "Guest";

// Modules
// export
export const PI = 3.14;
export default function greet() {}

// import
import greet, { PI } from "./utils.js";
```

---

## 5. DOM Manipulation

```js
// Selecting Elements
document.getElementById("myId");
document.querySelector(".myClass");
document.querySelectorAll("p");

// Changing Content
element.textContent = "New text";
element.innerHTML = "<b>Bold</b>";

// Changing Styles
element.style.color = "red";
element.classList.add("active");
element.classList.remove("hidden");
element.classList.toggle("dark");

// Attributes
element.setAttribute("href", "https://example.com");
element.getAttribute("href");

// Creating & Inserting Elements
const div = document.createElement("div");
div.textContent = "I'm new!";
document.body.appendChild(div);

// Removing Elements
element.remove();
parent.removeChild(child);

// Traversing DOM
element.parentElement;
element.children;
element.nextElementSibling;
element.previousElementSibling;
```

---

## 6. DOM Events

### Adding Event Listeners
```js
const btn = document.querySelector("#btn");

btn.addEventListener("click", function(e) {
  console.log("Button clicked!", e.target);
});

// Arrow function version
btn.addEventListener("click", (e) => {
  e.preventDefault();   // stop default behavior (e.g. form submit)
  e.stopPropagation();  // stop bubbling
});
```

### Common Event Types
| Event | Trigger |
|-------|---------|
| `click` | Mouse click |
| `dblclick` | Double click |
| `mouseover` | Mouse enters element |
| `keydown` | Key pressed |
| `keyup` | Key released |
| `input` | Input field changes |
| `change` | Select/checkbox changes |
| `submit` | Form submitted |
| `load` | Page/resource loaded |
| `DOMContentLoaded` | DOM fully parsed |

### Event Delegation
```js
// Attach one listener to parent instead of each child
document.querySelector("ul").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("Clicked:", e.target.textContent);
  }
});
```

### Event Object Properties
```js
e.target        // element that triggered the event
e.currentTarget // element the listener is attached to
e.type          // "click", "keydown", etc.
e.key           // key pressed (for keyboard events)
e.clientX / e.clientY // mouse coordinates
```

---

## 7. Async JavaScript – Callbacks

JavaScript is **single-threaded** but handles async tasks via the **Event Loop**.

```js
// Callback example
function fetchData(callback) {
  setTimeout(() => {
    callback("Data received");
  }, 2000);
}

fetchData((data) => {
  console.log(data); // "Data received" after 2s
});
```

> ⚠️ **Callback Hell** — nested callbacks become hard to read and maintain:
```js
doA(() => {
  doB(() => {
    doC(() => {
      // deeply nested... 😵
    });
  });
});
```

---

## 8. Promises

A **Promise** represents a value that will be available in the future.

```js
// States: pending → fulfilled OR rejected

const myPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success) resolve("It worked!");
  else reject("Something went wrong.");
});

myPromise
  .then(result => console.log(result))   // "It worked!"
  .catch(err => console.error(err))
  .finally(() => console.log("Done"));

// Chaining
fetch("/api/user")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

// Promise.all — wait for all
Promise.all([p1, p2, p3]).then(([r1, r2, r3]) => {});

// Promise.allSettled — get all results regardless of failure
Promise.allSettled([p1, p2]).then(results => {});

// Promise.race — first one wins
Promise.race([p1, p2]).then(result => {});
```

---

## 9. Async / Await

`async/await` is **syntactic sugar** over Promises — makes async code look synchronous.

```js
// async function always returns a Promise
async function getData() {
  const response = await fetch("https://api.example.com/users");
  const data = await response.json();
  return data;
}

getData().then(data => console.log(data));
```

### Real-World Example
```js
async function loadUser(id) {
  const res = await fetch(`/api/users/${id}`);
  
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  
  const user = await res.json();
  console.log(user.name);
}
```

### Parallel Execution with Async/Await
```js
// ❌ Sequential (slower)
const user = await fetchUser();
const posts = await fetchPosts();

// ✅ Parallel (faster)
const [user, posts] = await Promise.all([fetchUser(), fetchPosts()]);
```

---

## 10. Error Handling

```js
// try / catch / finally
async function fetchData() {
  try {
    const res = await fetch("/api/data");
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    console.log("Request complete");
  }
}

// Custom Error
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

throw new ValidationError("Invalid email");
```

---

## 🗺️ Learning Path Summary

```
Basics (variables, loops, conditions)
    ↓
Functions (declaration, arrow, HOF)
    ↓
Arrays & Objects (methods, destructuring, spread)
    ↓
ES6+ Features (template literals, optional chaining)
    ↓
DOM Manipulation (select, modify, create elements)
    ↓
DOM Events (addEventListener, event delegation)
    ↓
Callbacks → Promises → Async/Await
    ↓
Error Handling (try/catch/finally)
```

---

> 💡 **Next Steps:** Explore the Fetch API deeply, learn about LocalStorage/SessionStorage, dive into JavaScript modules, and start a small project to apply everything above.
