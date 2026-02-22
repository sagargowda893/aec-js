// =============================
// Question 1 – Variables
// =============================
let myName = "Sagar";
let myAge = 22;
console.log(`Hello ${myName}, you are ${myAge} years old.`);

// =============================
// Question 2 – Calculator
// =============================
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) return "Cannot divide by zero";
    return a / b;
}

console.log("Add:", add(10, 5));
console.log("Subtract:", subtract(10, 5));
console.log("Multiply:", multiply(10, 5));
console.log("Divide:", divide(10, 5));

// =============================
// Question 3 – Even or Odd
// =============================
function checkEvenOdd(num) {
    console.log(num % 2 === 0 ? `${num} is Even` : `${num} is Odd`);
}

checkEvenOdd(10);
checkEvenOdd(7);
checkEvenOdd(22);

// =============================
// Question 4 – Loops
// =============================
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) console.log("Even:", i);
}

for (let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
}

// =============================
// Question 5 – Arrays
// =============================
let students = ["Arun", "Meena", "Ravi", "Priya", "Kiran"];

students.push("Sagar");
students.pop();

students.forEach(student => console.log(student));

// =============================
// Question 6 – Objects
// =============================
let userData = {
    name: "Sagar",
    email: "sagar@email.com",
    password: "12345",
    age: 22
};

console.log(userData.name);
userData.email = "sagarnew@email.com";
userData.isAdmin = true;
console.log(userData);

// =============================
// Question 7 – To-Do CRUD
// =============================
let todos = [];

function addTask(task) {
    todos.push(task);
    console.log("Added:", task);
}

function viewTasks() {
    console.log("Tasks:");
    todos.forEach((task, index) => {
        console.log(index, task);
    });
}

function updateTask(index, newTask) {
    if (index >= 0 && index < todos.length) {
        todos[index] = newTask;
        console.log("Task updated");
    }
}

function deleteTask(index) {
    if (index >= 0 && index < todos.length) {
        todos.splice(index, 1);
        console.log("Task deleted");
    }
}

addTask("Learn JavaScript");
addTask("Practice APIs");
viewTasks();
updateTask(0, "Master JavaScript");
deleteTask(1);
viewTasks();

// =============================
// Question 8 – JSON
// =============================
let jsonUser = { name: "Sagar", age: 22 };

let jsonString = JSON.stringify(jsonUser);
console.log("JSON:", jsonString);

let parsedUser = JSON.parse(jsonString);
console.log("Converted Name:", parsedUser.name);

// =============================
// Question 9 – Async Timer
// =============================
console.log("Start");

setTimeout(() => {
    console.log("Data Loaded");
}, 2000);

console.log("End");

// =============================
// Question 10 – Promise + Async
// =============================
function fetchUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ name: "Sagar", age: 22 });
        }, 2000);
    });
}

async function getUser() {
    console.log("Fetching user...");
    let result = await fetchUser();
    console.log("User Data:", result);
}

getUser();