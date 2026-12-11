
const output = document.getElementById("output");

function print(text) {
  console.log(text);
  output.textContent += text + "\n";
}

function clearOutput() {
  output.textContent = "";
  console.clear();
}

function askPositiveInt(message) {
  while (true) {
    const input = prompt(message);
    if (input === null) return null;
    const value = Number(input.trim());
    if (input.trim() !== "" && Number.isInteger(value) && value > 0) {
      return value;
    }
    alert("Помилка: введіть натуральне число (1, 2, 3, ...).");
  }
}


function task1() {
  clearOutput();
  const n = askPositiveInt("Завдання 1. Введіть розмір ромба n:");
  if (n === null) return;


  function buildRow(i) {
    let row = " ".repeat(n - i);
    for (let k = 1; k <= i; k++) row += k;
    for (let k = i - 1; k >= 1; k--) row += k;
    return row;
  }


  for (let i = 1; i <= n; i++) {
    print(buildRow(i));
  }
  // Нижня половина
  for (let i = n - 1; i >= 1; i--) {
    print(buildRow(i));
  }
}

function task2() {
  clearOutput();
  const n = askPositiveInt("Завдання 2. Введіть n для суми ряду 1 + 1/2 + ... + 1/n:");
  if (n === null) return;

  let sum = 0;
  let series = "";

  for (let i = 1; i <= n; i++) {
    sum += 1 / i;
    series += (i === 1 ? "" : " + ") + (i === 1 ? "1" : "1/" + i);
  }

  print("Ряд: S = " + series);
  print("Сума ряду: S = " + sum.toFixed(6));
  alert("Сума ряду для n = " + n + ": S = " + sum.toFixed(6));
}


function task3() {
  clearOutput();
  const secret = Math.floor(Math.random() * 20) + 1; // ціле від 1 до 20
  let attempts = 0;
  let guessed = false;

  print("Я загадав число від 1 до 20. Спробуйте вгадати!");

  while (!guessed) {
    const input = prompt("Введіть число від 1 до 20 (Скасувати — вихід):");

    if (input === null) {
      print("Гру перервано. Загадане число було: " + secret);
      return;
    }

    const guess = Number(input.trim());
    if (input.trim() === "" || !Number.isInteger(guess) || guess < 1 || guess > 20) {
      alert("Введіть ціле число від 1 до 20.");
      continue;
    }

    attempts++;

    if (guess < secret) {
      print(guess + " — загадане число більше.");
      alert("Більше!");
    } else if (guess > secret) {
      print(guess + " — загадане число менше.");
      alert("Менше!");
    } else {
      guessed = true;
      print("Вітаю! Ви вгадали число " + secret + " за " + attempts + " спроб(и).");
      alert("Вгадали! Число " + secret + ", спроб: " + attempts);
    }
  }
}

document.getElementById("btn1").addEventListener("click", task1);
document.getElementById("btn2").addEventListener("click", task2);
document.getElementById("btn3").addEventListener("click", task3);
document.getElementById("btnClear").addEventListener("click", clearOutput);