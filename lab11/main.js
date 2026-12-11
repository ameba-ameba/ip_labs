
const output = document.getElementById("output");

// Вивід і в консоль, і на сторінку
function print(text) {
  console.log(text);
  if (output) output.textContent += text + "\n";
}

function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

const multiply = function (a, b) {
  return a * b;
};

// a у степені b
const power = (a, b) => a ** b;


// H(n) = 1 + 1/2 + 1/3 + ... + 1/n
function harmonicSeries(n) {
  if (n <= 1) {       // базовий випадок
    return 1;
  }
  return 1 / n + harmonicSeries(n - 1); // рекурсивний виклик
}


function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}



print("--- Завдання 1: calculateSum(n) ---");
print("calculateSum(5) = " + calculateSum(5));     // 15
print("calculateSum(100) = " + calculateSum(100)); // 5050

print("\n--- Завдання 2: multiply(a, b) ---");
print("multiply(3, 4) = " + multiply(3, 4));       // 12
print("multiply(2.5, 6) = " + multiply(2.5, 6));   // 15

print("\n--- Завдання 3: power(a, b) ---");
print("power(2, 10) = " + power(2, 10));           // 1024
print("power(5, 3) = " + power(5, 3));             // 125

print("\n--- Завдання 4: harmonicSeries(n) ---");
print("harmonicSeries(1) = " + harmonicSeries(1));
print("harmonicSeries(4) = " + harmonicSeries(4).toFixed(6)); // 2.083333
print("harmonicSeries(10) = " + harmonicSeries(10).toFixed(6)); // 2.928968

print("\n--- Завдання 5: createMultiplier(multiplier) ---");
const double = createMultiplier(2);
const triple = createMultiplier(3);
print("double(4) = " + double(4));                 // 8
print("triple(4) = " + triple(4));                 // 12

print("\n--- Завдання 6*: processSet(set, callback) ---");
const numbers = new Set([1, 2, 3, 3, 4, 5]);       // дублікат 3 буде проігноровано
print("Квадрати елементів множини Set:");
processSet(numbers, (value) => print(value + " -> " + value ** 2));