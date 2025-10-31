const generateBtn = document.getElementById('generateBtn');
const topicInput = document.getElementById('topic');
const quizSection = document.getElementById('quiz-section');
const quizContainer = document.getElementById('quizContainer');
const submitBtn = document.getElementById('submitBtn');
const result = document.getElementById('result');

generateBtn.addEventListener('click', () => {
  const topic = topicInput.value.trim();
  if (!topic) {
    alert("Please enter a topic first!");
    return;
  }

  const questions = generateQuestions(topic);
  displayQuiz(questions);
});

function generateQuestions(topic) {
  const lower = topic.toLowerCase();

  let questions = [];

  // 📘 Custom logic based on keyword detection
  if (lower.includes("computer") || lower.includes("network")) {
    questions = [
      { q: What is the main purpose of a computer network?, options: ["Data transfer", "Cooking", "Printing", "Storage"], answer: 0 },
      { q: Which device connects multiple networks together?, options: ["Router", "Switch", "Hub", "Modem"], answer: 0 },
      { q: Which protocol is used for sending emails?, options: ["SMTP", "HTTP", "FTP", "TCP"], answer: 0 }
    ];
  } else if (lower.includes("ai") || lower.includes("artificial intelligence")) {
    questions = [
      { q: Who is known as the father of Artificial Intelligence?, options: ["John McCarthy", "Alan Turing", "Elon Musk", "Andrew Ng"], answer: 0 },
      { q: Which language is most used in AI development?, options: ["Python", "C++", "HTML", "SQL"], answer: 0 },
      { q: Which of these is an example of AI application?, options: ["Chatbot", "Mouse", "Monitor", "Printer"], answer: 0 }
    ];
  } else if (lower.includes("photosynthesis")) {
    questions = [
      { q: Which gas is used by plants during photosynthesis?, options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], answer: 0 },
      { q: What is the main product of photosynthesis?, options: ["Glucose", "Protein", "Fat", "Water"], answer: 0 },
      { q: Which organelle in plant cells performs photosynthesis?, options: ["Chloroplast", "Mitochondria", "Nucleus", "Vacuole"], answer: 0 }
    ];
  } else {
    // 🧠 Generic AI-style random question generator
    questions = Array.from({ length: 3 }, (_, i) => ({
      q: What do you know about ${topic}? (Question ${i + 1}),
      options: [
        ${topic} is an important concept.,
        It relates to modern technology.,
        It has no real-world use.,
        None of these
      ],
      answer: 0
    }));
  }

  return questions;
}

function displayQuiz(questions) {
  quizSection.classList.remove('hidden');
  quizContainer.innerHTML = '';
  result.textContent = '';

  questions.forEach((q, i) => {
    const div = document.createElement('div');
    div.classList.add('question');
    div.innerHTML = <p><b>Q${i + 1}:</b> ${q.q}</p>;
    q.options.forEach((opt, j) => {
      div.innerHTML += `
        <label>
          <input type="radio" name="q${i}" value="${j}"> ${opt}
        </label><br>
      `;
    });
    quizContainer.appendChild(div);
  });

  // Store answers for checking
  submitBtn.onclick = () => {
    let score = 0;
    questions.forEach((q, i) => {
      const selected = document.querySelector(input[name="q${i}"]:checked);
      if (selected && parseInt(selected.value) === q.answer) {
        score++;
      }
    });
    result.textContent = ✅ You scored ${score} / ${questions.length};
  };
}