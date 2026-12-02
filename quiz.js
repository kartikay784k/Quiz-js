// Lab 4 - JavaScript Console Quiz Game
// Run: open browser console, paste this whole code, press Enter.

// Array of question objects (question + correct answer)
const quizQuestions = [
  { question: "which River is longest in the World?", answer: "nile river" },
  { question: "which is the biggest animal in the Mammals?", answer: "blue whale" },
  { question: "which is the largest Ocean in the World?", answer: "pacific ocean" },
  { question: "what color is a polar bear's skin?", answer: "black" },
  { question: "How many brains does an octopus have?", answer: "9" },
  { question: "Which mammal can actually fly?", answer: "bat" }
];

// Function that holds all the quiz logic
function runQuiz() {
  let score = 0; // tracks number of correct answers

  for (let i = 0; i < quizQuestions.length; i++) {
    const current = quizQuestions[i];

    // Ask the question
    let userInput = prompt(`Question ${i + 1} of ${quizQuestions.length}:\n${current.question}`);

    // If user pressed Cancel, prompt() returns null -> treat as empty answer
    if (userInput === null) {
      userInput = "";
    }

    // Normalize input: remove extra spaces and ignore case
    const userAnswer = userInput.trim().toLowerCase();
    const correctAnswer = current.answer.trim().toLowerCase();

    // Check answer + immediate feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("✅ Correct!");
    } else {
      alert(`❌ Wrong! The correct answer is: ${current.answer}`);
    }
  }

  // Final score
  alert(`Quiz finished!\nYour score: ${score} out of ${quizQuestions.length}`);
  console.log(`Final score: ${score}/${quizQuestions.length}`);
}

// Start the quiz
runQuiz();
