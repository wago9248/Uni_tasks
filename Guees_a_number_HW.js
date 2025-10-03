const targetNumber = Math.floor(Math.random() * 100) + 1;

let guess = null;

while (guess !== targetNumber) {
  guess = parseInt(prompt("Guess a number between 1 and 100:"), 10);

  if (isNaN(guess)) {
    alert("That's not a valid number. Please enter a number between 1 and 100.");
  } else if (guess < targetNumber) {
    alert("Too low! Try a higher number.");
  } else if (guess > targetNumber) {
    alert("Too high! Try a lower number.");
  } else {
    alert("🎉 Correct! You guessed the number!");
  }
}


