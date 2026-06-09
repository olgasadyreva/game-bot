"use sctrict";

let x;
let game;

const isNumber = function (num) {
  return !isNaN(parseFloat(num)) && isFinite(num);
};

function guessTheNumber(secretNumber) {
  return function getAnswer() {
    let userInput = prompt("Угадай число от 1 до 100");

    if (userInput === null) {
      alert("Игра окончена");
      return;
    }

    let number = +userInput.trim();

    if (!isNumber(number)) {
      alert("Введи число!");
      getAnswer();
      return;
    }

    if (number > secretNumber) {
      alert("Загаданное число меньше");
      getAnswer();
    } else if (number < secretNumber) {
      alert("Загаданное число больше");
      getAnswer();
    } else if (number === secretNumber) {
      alert("Поздравляю, Вы угадали!!!");
      return;
    }
  };
}

x = Math.floor(Math.random() * 100) + 1;
console.log("Загадано число", x);

game = guessTheNumber(x);
game();
