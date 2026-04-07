const questions = [
  {
    question: "What is HTML?",
    answers: ["Programming Language", "Markup Language", "Database", "OS"],
    correct: 1
  },
  {
    question: "What is CSS used for?",
    answers: ["Styling", "Logic", "Database", "Server"],
    correct: 0
  },
  {
    question: "What is JavaScript?",
    answers: ["Style tool", "Programming Language", "Browser", "None"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

// Load question
function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").textContent = q.question;

  const buttons = document.querySelectorAll("#answers button");
  buttons.forEach((btn, index) => {
    btn.textContent = q.answers[index];
    btn.disabled = false;
    btn.style.backgroundColor = "";
  });
}

// Select answer
function selectAnswer(index) {
  const buttons = document.querySelectorAll("#answers button");

  if (index === questions[currentQuestion].correct) {
    score++;
    buttons[index].style.backgroundColor = "green";
  } else {
    buttons[index].style.backgroundColor = "red";
    buttons[questions[currentQuestion].correct].style.backgroundColor = "green";
  }

  // Disable all buttons after selection
  buttons.forEach(btn => btn.disabled = true);
}

// Next question
async function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    try {
      // Save score
      await fetch("http://localhost:5000/save-score", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ score })
      });

      // Get previous scores
      const res = await fetch("http://localhost:5000/scores");
      const data = await res.json();

      let scoreList = data.map(s => `<li>${s.score}</li>`).join("");

      document.querySelector(".quiz-container").innerHTML =
        `<h2>Your Score: ${score}/${questions.length}</h2>
         <h3>Previous Scores:</h3>
         <ul>${scoreList}</ul>
         <button onclick="location.reload()">Restart Quiz</button>`;
    } catch (error) {
      document.querySelector(".quiz-container").innerHTML =
        `<h2>Your Score: ${score}/${questions.length}</h2>
         <p>Backend not connected</p>
         <button onclick="location.reload()">Restart Quiz</button>`;
    }
  }
}

// Start quiz
loadQuestion();