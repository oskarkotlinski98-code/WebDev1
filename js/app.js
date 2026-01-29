
// import all quizes in different js file
import {getQuizzesFromLocalStorage,InitializeQuizStorage} from "./quizes.js";



// DOM
const startScreen = document.querySelector("#start_screen");
const quizScreen = document.querySelector("#quiz_screen");
const endScreen = document.querySelector("#end_screen");
const questionText = document.querySelector("#question_text");
const scoreText = document.querySelector("#score_text");
const resetButton = document.querySelector("#reset_Btn");
const quizList = document.querySelector("#quiz_List");

const answerButtons = document.querySelectorAll("#answers button");


// keep tract of the quiz progress
let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;

// start the script
InitializeQuizStorage();
renderQuizSelection();
showScreen(startScreen);


// switch screens


function showScreen(screen) {
  startScreen.classList.remove("active");
  quizScreen.classList.remove("active");
  endScreen.classList.remove("active");

  screen.classList.add("active");
}

// show quizes

function renderQuizSelection() {
  const quizzes = getQuizzesFromLocalStorage();
  quizList.innerHTML = "";

  quizzes.forEach((quiz, index) => {
    const btn = document.createElement("button");
    btn.textContent = quiz.title;
    btn.classList.add("start_Btns");

    btn.addEventListener("click", () => {
      startQuiz(index);
    });

    quizList.appendChild(btn);
  });
}



// start quiz

function startQuiz(index) {
  const quizzes = getQuizzesFromLocalStorage();

  currentQuiz = quizzes[index];
  currentQuestionIndex = 0;
  score = 0;

  showScreen(quizScreen);
  renderQuestion();
}

// render question


function renderQuestion() {
  const question = currentQuiz.questions[currentQuestionIndex];

  questionText.textContent = question.QuestionPrompt;

  answerButtons.forEach((btn, i) => {
    btn.textContent = question.QuestionAnswers[i];
    btn.onclick = () => selectAnswer(i);
  });
}


// answers 


function selectAnswer(selectedIndex) {
  const question = currentQuiz.questions[currentQuestionIndex];


  if (selectedIndex === question.correctAnswer) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < currentQuiz.questions.length) {
    renderQuestion();
  } else {
    endQuiz();
  }
}


// score screen

function endQuiz() {
  scoreText.textContent = `${score} / ${currentQuiz.questions.length}`;
  showScreen(endScreen);
}

//  back to menu 

resetButton.addEventListener("click", () => {
  showScreen(startScreen);
});






