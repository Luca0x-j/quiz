const questions = [
    {
        question: "Qual é maior animal do mundo?",
        answers: [
            {id: 1, text: "Tubarão", correct: false},
            {id: 2, text: "Baleia Azul", correct: true},
            {id: 3, text: "Elefante", correct: false},
            {id: 4, text: "Girafa", correct: false}
        ],
    },
    {
        question: "Qual a Liguagem de Programação para Jogos?",
        answers: [
            {id: 1, text: "Python", correct: false},
            {id: 2, text: "HTML", correct: false},
            {id: 3, text: "Java", correct: false},
            {id: 4, text: "C", correct: true}
        ],
    },
    {
        question: "Qual desse items são E/S de dados?",
        answers: [
            {id: 1, text: "Fone", correct: false},
            {id: 2, text: "USB", correct: true},
            {id: 3, text: "Mouse", correct: false},
            {id: 4, text: "Teclado", correct: false}
        ],
    },
    {
        question: "Qual e Função do 'CPU'?",
        answers: [
            {id: 1, text: "processa instruções de programas e executa operações", correct: true},
            {id: 2, text: "Amarzerna Dados de E/S", correct: false},
            {id: 3, text: "Ligar e Deligar o Computador", correct: false},
            {id: 4, text: "Fazer Nada", correct: false}
        ],
    },

]

const textQuestion = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

// Start o Quiz com tudo Zerado
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Proximo"
    showQuestion();
}

// Resetar com outra Pergunta
function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// Adcinoar os Buttons das respostas
function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    textQuestion.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn")
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    })
}

// Mostra a Resposta Correta e Incorreta
function selectAnswer(e) {
    answers = questions[currentQuestionIndex].answers;
    const correctAnswer = answers.filter((answer) => answer.correct == true)[0];

    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.id == correctAnswer.id;
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerButtons.children).forEach((button) => {
        if (button.dataset.id == correctAnswer.id) {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

// Mostra Resultado e com Play Again
function showScore() {
    resetState();
    textQuestion.innerHTML = `Você acertou ${score} de ${questions.length}!`
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
};

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
};

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
})

startQuiz();

