const questions = [
  "When you enter a room, what should your style say?",

  "What makes an outfit unforgettable: the design, the details, or the confidence behind it?",

  "Why settle for ordinary when your wardrobe can express your individuality?",

  "Does your clothing reflect the person you aspire to become?",

  "What would timeless elegance look like in your everyday wardrobe?",

  "Are you dressing simply to be seen, or to be remembered?",

  "If your style could tell a story, what would it say about you?",
];

let currentQuestion = 0;

const questionText = document.getElementById("question");

const nextButton = document.getElementById("nextQuestion");

nextButton.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion >= questions.length) {
    currentQuestion = 0;
  }

  questionText.style.opacity = "0";

  setTimeout(() => {
    questionText.textContent = questions[currentQuestion];

    questionText.style.opacity = "1";
  }, 300);
});
