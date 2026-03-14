const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Questions for the trivia game
const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyper Transfer Machine Language"
    ],
    answer: 0
  },
  {
    question: "Which JavaScript method creates a new array?",
    options: [
      "forEach()",
      "map()",
      "push()",
      "shift()"
    ],
    answer: 1
  },
  {
    question: "Which symbol is used for JavaScript comments?",
    options: [
      "<!-- -->",
      "//",
      "**",
      "##"
    ],
    answer: 1
  }
];

let score = 0;
let currentQuestion = 0;

function startGame() {
  console.log("Welcome to the Trivia Game!");

  rl.question("Type 'start' to begin: ", function(answer) {

    if (answer.toLowerCase() === "start") {
      askQuestion();
    } else {
      console.log("Game cancelled.");
      rl.close();
    }

  });
}

function askQuestion() {

  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];

  console.log("\nQuestion " + (currentQuestion + 1));
  console.log(q.question);

  q.options.forEach(function(option, index) {
    console.log(index + 1 + ". " + option);
  });

  let timeLeft = 10;

  console.log("You have 10 seconds.");



  // My countdown timer display
  const countdown = setInterval(function() {
    timeLeft--;
    console.log("Time left: " + timeLeft + " seconds");

    if (timeLeft === 0) {
      clearInterval(countdown);
      console.log("Time is up!");

      currentQuestion++;
      askQuestion();
    }

  }, 1000);

  rl.question("Enter your answer: ", function(userAnswer) {

    clearInterval(countdown);

    let choice = Number(userAnswer) - 1;

    if (choice === q.answer) {
      console.log("Correct!");
      score++;
    } else {
      console.log("Incorrect!");
      console.log("Correct answer was: " + q.options[q.answer]);
    }

    currentQuestion++;
    askQuestion();

  });

}

function endGame() {

  console.log("\nGame Over!");
  console.log("Your score: " + score + "/" + questions.length);

  rl.close();
}

startGame();