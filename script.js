'use strict';


const numberElement = document.querySelector('.number');
const messageElement = document.querySelector('.message');
const scoreElement = document.querySelector('.score');
const highscoreElement = document.querySelector('.highscore');
const guessInput = document.querySelector('.guess');
const checkButton = document.querySelector('.check');
const againButton = document.querySelector('.again');

let secretNumber;
let score;
let highscore = 0;
let remainingTries;

const initializeGame = () => {

  secretNumber = Math.floor(Math.random() * 100) + 1;
  score = 20;
  remainingTries = 20;


  scoreElement.textContent = score;
  messageElement.textContent = 'Start guessing...';
  numberElement.textContent = '?';
  guessInput.value = '';
  guessInput.disabled = false;
  checkButton.disabled = false;
};


const checkGuess = () => {
  const guess = Number(guessInput.value);


  if (!guess || guess < 1 || guess > 100) {
    messageElement.textContent = 'Please enter a number between 1 and 100!';
    return;
  }


  remainingTries--;
  score = remainingTries;
  scoreElement.textContent = score;


  if (guess === secretNumber) {
    messageElement.textContent = '🎉 Correct number!';
    numberElement.textContent = secretNumber;
    document.body.style.backgroundColor = '#60b347';

 
    if (score > highscore) {
      highscore = score;
      highscoreElement.textContent = highscore;
    }


    guessInput.disabled = true;
    checkButton.disabled = true;
  } else if (guess < secretNumber) {
    messageElement.textContent = 'Too low!';
    numberElement.textContent = '?';
  } else {
    messageElement.textContent = 'Too high!';
    numberElement.textContent = '?';
  }


  if (remainingTries === 0) {
    messageElement.textContent = 'Game over! You ran out of tries.';
    numberElement.textContent = secretNumber;
    guessInput.disabled = true;
    checkButton.disabled = true;
    document.body.style.backgroundColor = '#ff0000';
  }
};


checkButton.addEventListener('click', checkGuess);


againButton.addEventListener('click', () => {
  initializeGame();
  messageElement.textContent = 'Start guessing...';
  document.body.style.backgroundColor = '#222';
});


initializeGame();
