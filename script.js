const pool = {
  space: [
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
    { question: "First human on the Moon?", options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin"], answer: "Neil Armstrong" },
    { question: "Sun is mostly made of?", options: ["Oxygen", "Helium", "Hydrogen"], answer: "Hydrogen" },
    { question: "Which galaxy is Earth in?", options: ["Whirlpool", "Milky Way", "Andromeda"], answer: "Milky Way" },
    { question: "NASA stands for?", options: ["National Aeronautics and Space Administration", "New American Space Agency"], answer: "National Aeronautics and Space Administration" }
  ],
  cricket: [
    { question: "Most centuries in international cricket?", options: ["Virat Kohli", "Sachin Tendulkar"], answer: "Sachin Tendulkar" },
    { question: "Players in cricket team?", options: ["10", "11", "12"], answer: "11" },
    { question: "3 wickets in 3 balls called?", options: ["Hat-trick", "Triple out"], answer: "Hat-trick" },
    { question: "ICC headquarters?", options: ["Dubai", "London"], answer: "Dubai" },
    { question: "World Cup 2011 winner?", options: ["India", "Australia"], answer: "India" }
  ],
  india: [
    { question: "Father of the Nation?", options: ["Mahatma Gandhi", "Bose"], answer: "Mahatma Gandhi" },
    { question: "National bird of India?", options: ["Sparrow", "Peacock"], answer: "Peacock" },
    { question: "Independence Day?", options: ["15 August", "26 Jan"], answer: "15 August" },
    { question: "Currency of India?", options: ["Dollar", "Rupee"], answer: "Rupee" },
    { question: "Longest river?", options: ["Ganga", "Yamuna"], answer: "Ganga" }
  ],
  gk: [
  { question: "Which is the largest continent in the world?", options: ["Africa", "Asia", "Europe", "Australia"], answer: "Asia" },
  { question: "Who is the author of 'Harry Potter' series?", options: ["J.K. Rowling", "George R.R. Martin", "C.S. Lewis", "Stephen King"], answer: "J.K. Rowling" },
  { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], answer: "2" },
  { question: "Which language has the most native speakers in the world?", options: ["English", "Spanish", "Mandarin Chinese", "Hindi"], answer: "Mandarin Chinese" },
  { question: "How many sides does a hexagon have?", options: ["4", "5", "6", "8"], answer: "6" }
  ]

};

let topic = "", timerInterval, timeLeft = 20;
let score = 0, highScore = localStorage.getItem("highScore") || 0;
let current = 0, questions = [], userAnswers = [];

const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");

function startQuiz() {
  topic = document.getElementById("topicInput").value.toLowerCase();
  if (!pool[topic]) return alert("Topic not found. Try: space, cricket, india.");

  questions = [...pool[topic]];
  shuffle(questions);
  questions = questions.slice(0, 5);
  score = 0;
  current = 0;
  userAnswers = [];
  document.getElementById("quizTopic").innerText = "Topic: " + capitalize(topic);
  document.getElementById("introScreen").style.display = "none";
  document.getElementById("quizScreen").style.display = "block";
  loadQuestion();
}

function loadQuestion() {
  resetTimer();
  const q = questions[current];
  document.getElementById("questionText").innerText = (current + 1) + ". " + q.question;
  document.getElementById("optionsContainer").innerHTML = q.options.map(opt => `
    <label><input type="radio" name="opt" value="${opt}"> ${opt}</label>
  `).join("");
  startTimer();
}

function submitAnswer() {
  clearInterval(timerInterval);
  const selected = document.querySelector('input[name="opt"]:checked');
  const chosen = selected ? selected.value : "No Answer";
  const correct = questions[current].answer;

  if (chosen === correct) {
    score++;
    correctSound.play();
  } else {
    wrongSound.play();
  }

  userAnswers.push({ q: questions[current].question, correct, chosen });
  current++;
  if (current < questions.length) loadQuestion();
  else showResult();
}

function showResult() {
  document.getElementById("quizScreen").style.display = "none";
  document.getElementById("resultScreen").style.display = "block";
  document.getElementById("scoreResult").innerText = "🎯 You scored " + score + " / " + questions.length;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
  }
  document.getElementById("highScoreText").innerText = "🏆 High Score: " + highScore;

  let summary = userAnswers.map((a, i) =>
    (i + 1) + ". " + a.q + "\nYour Answer: " + a.chosen + "\nCorrect Answer: " + a.correct + "\n"
  ).join("\n");
  document.getElementById("answerSummary").innerText = summary;
}

function restart() {
  document.getElementById("resultScreen").style.display = "none";
  document.getElementById("introScreen").style.display = "block";
}

function downloadSummary() {
  const text = userAnswers.map((a, i) =>
    (i + 1) + ". " + a.q + "\nYour: " + a.chosen + " | Correct: " + a.correct
  ).join("\n\n");
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "quiz_summary.txt";
  link.click();
}

function startTimer() {
  timeLeft = 20;
  document.getElementById("timer").innerText = timeLeft;
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;
    if (timeLeft === 0) submitAnswer();
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  document.getElementById("timer").innerText = "20";
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
