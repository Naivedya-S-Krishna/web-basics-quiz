document.getElementById("quizForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Collect answers
  const answers = [];
  for (let i = 1; i <= 6; i++) {
    answers[i] = document.querySelector(`input[name="q${i}"]:checked`);
  }

  // Validation check
  if (answers.slice(1).some(ans => !ans)) {
    alert("Please answer all the questions before submitting!");
    return;
  }

  let score = 0;

  // Correct answers
  const correctAnswers = {
    q1: "a",
    q2: "b",
    q3: "c",
    q4: "b",
    q5: "c",
    q6: "c"
  };

  for (let i = 1; i <= 6; i++) {
    if (answers[i].value === correctAnswers[`q${i}`]) {
      score++;
    }
  }

  alert("You scored " + score + "/6");
});
