
/*
console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError: Cannot access 'b' before initialization (виконання зупиниться тут)
let b = 20;

console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c = 30;
*/

/*
function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  console.log(x); // 5
  console.log(y); // ReferenceError: y is not defined (виконання зупиниться тут)
  console.log(z); // ReferenceError: z is not defined
}

testScope();

*/

/*
console.log(5 + "5");       // "55" 
console.log("5" - 2);       // 3 
console.log(true + false);  // 1 
console.log(null + 1);      // 1 
console.log(undefined + 1); // NaN 
console.log(0 == false);    // true 
console.log(0 === false);   // false 
*/

/*
const person = {
name: "John",
age: 30
};  
person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }
person = { name: "Alice", age: 25 }; // Чи спрацює? Uncaught TypeError: Assignment to constant variable.

*/

/*
const person = {
  name: "John",
  age: 30
};

Object.freeze(person);

person.age = 31;          // Не змінить 
person.city = "New York"; // Не додасть 
console.log(person);      // { name: "John", age: 30 }

// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable. (Не спрацює)
*/

// Пояснення:
// Оператор `typeof` повертає рядок із назвою типу, але для `null` історично повертає "object".
// Якщо потрібно повернути саме "null", додають окрему перевірку `if (value === null) return "null";`.
// Якщо потрібно дотримуватися умови з коментаря `// "object"` для `null`, достатньо `typeof value`.

function checkType(value) {
  return typeof value;
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object" 
