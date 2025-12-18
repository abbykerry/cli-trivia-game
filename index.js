const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Welcome to the Trivia Game!");
// array for storing trivia questions as objects
const questions = [
  {
    question: "What is 2 + 2?",
    choices: ["3", "4", "5"],
    answer: "4"
  },
  {
    question: "What color is the sky on a clear day?",
    choices: ["Blue", "Green", "Red"],
    answer: "Blue"
  },
  {
    question: "Which animal barks?",
    choices: ["Cat", "Dog", "Cow"],
    answer: "Dog"
  },
  {
    question: "what's the most safest country in the world?",
    choices: ["Iceland", "singapore", "Ireland"],
    answer: "Iceland"
  }
];

//using readline for input
//.join truns the array of choices into one...without the quotation marks after each

/*rl.question(`${questions[0].question} ${questions[0].choices.join(", ")}: `, (answer) => {
  if(answer === questions[0].answer) {
    console.log("Correct!");
  } else {
    console.log(`Wrong! The correct answer is ${questions[0].answer}`);
  }
  rl.close(); //closes the readline interface so node.js does not keep running
});
*/


//creating a recursive function for the other questions to dsiplay when user answers the first
/*Because rl.question is asynchronous, we cannot use a normal for loop.
A normal for loop would run all iterations instantly before waiting for the user
Instead, we use a function that calls itself after the user answers (recursion)
*/

let currentQuestionIndex = 0;
let score = 0;

function askNextQuestion() {
  if(currentQuestionIndex >= questions.length) {
    console.log(`Game over! Your score is ${score}/${questions.length}`);
    rl.close();
    return;
  }

  const q = questions[currentQuestionIndex];

  // setting a timer for the questions
  // timer set to 10 seconds (10000 ms)
  const timer = setTimeout(() => {
    console.log("\nTime's up!");
    currentQuestionIndex++;
    askNextQuestion();
  }, 20000);


const choicesText = q.choices.map((choice, index) => `${index + 1}. ${choice}`).join(", ");
rl.question(`${q.question} ${choicesText}: `, (answer) => {
    /*q.choices.map((choice, index) => ...)Iterates over the choices array and adds a number in front of each choice (1. 3, 2. 4, 3. 5)
    .join(", ") Combines the array into a single string to display in the terminal
    */

    clearTimeout(timer); // If the user answers before the timer ends, this stops the timer, Prevents "Time’s up!" from showing after the user already answered
    if(answer.trim().toLowerCase() === q.answer.toLowerCase()) { //answer.trim() - Removes spaces before and after eg " blue " → "blue"
// toLowerCase()- Converts everything to lowercase eg "Dog" → "dog"
      console.log("Correct!");
      score++;
    } else {
      console.log(`Wrong! The correct answer is ${q.answer}`);
    }
    //Show current score after each question
    console.log(`Current score: ${score}/${currentQuestionIndex + 1}\n`);
    currentQuestionIndex++;
    askNextQuestion(); // call the next question
  });
}

askNextQuestion(); // starts the game
