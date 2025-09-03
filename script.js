'use strict';

let number = Math.floor(Math.random() * 20) + 1;
let score = 20;
let flag = true;

function displayMessage(message) {
  document.querySelector('.message').textContent = message;
}

document.querySelector('.check').addEventListener('click', function () {
  const guessedNumber = Number(document.querySelector('.guess').value);

  if (!guessedNumber) {
    displayMessage('⛔️ No number!');
  } else if (flag) {
    if (guessedNumber === number) {
      displayMessage('🎉 Correct Number!');
      document.querySelector('.score').textContent = score;
      document.querySelector('.number').textContent = number;
      document.body.style.backgroundColor = '#60b347';

      if (Number(document.querySelector('.highscore').textContent) < score) {
        document.querySelector('.highscore').textContent = score;
      }

      flag = false;
    } else {
      score--;
      if (score <= 0) {
        displayMessage('💥 You lost the game!');
        document.querySelector('.score').textContent = 0;
        flag = false;
      } else {
        displayMessage(guessedNumber > number ? '📈 Too high!' : '📉 Too low!');
        document.querySelector('.score').textContent = score;
      }
    }
  } else {
    displayMessage('Start a new game');
  }
});

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  number = Math.trunc(Math.random() * 20) + 1;
  flag = true;

  displayMessage('Start guessing...');
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.body.style.backgroundColor = '#222';
});
