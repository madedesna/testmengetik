
const textDisplay = document.getElementById("textDisplay");
const typingInput = document.getElementById("typingInput");
const durationSelect = document.getElementById("duration");
const startBtn = document.getElementById("startBtn");
const retryBtn = document.getElementById("retryBtn");
const resultSection = document.getElementById("resultSection");
const testSection = document.querySelector(".test-section");
const typingBox = document.getElementById("typingBox");

const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const errorsDisplay = document.getElementById("errors");
const statusDisplay = document.getElementById("test-status");

const paragraphs = [
    "Teknologi informasi berkembang dengan sangat cepat dan memberikan banyak kemudahan dalam kehidupan manusia. Dengan adanya internet, kita dapat memperoleh informasi, berkomunikasi, dan belajar dari berbagai sumber dengan lebih mudah.",

    "Belajar merupakan salah satu kegiatan penting untuk meningkatkan pengetahuan dan kemampuan diri. Dengan rajin berlatih, membaca buku, dan mencoba hal baru, kita dapat mengembangkan potensi yang dimiliki.",

    "Komputer merupakan perangkat elektronik yang dapat membantu manusia dalam mengolah data dan menyelesaikan berbagai pekerjaan. Perkembangan komputer telah memberikan pengaruh besar dalam dunia pendidikan, bisnis, dan teknologi.",

    "Disiplin dan konsistensi merupakan kunci untuk mencapai keberhasilan. Setiap orang perlu memiliki tujuan yang jelas serta berusaha secara rutin untuk mencapai apa yang diinginkan."
];

let currentText = "";
let timer = null;
let timeLeft = 60;
let isRunning = false;
let hasStarted = false;

function chooseParagraph() {
    return paragraphs[Math.floor(Math.random() * paragraphs.length)];
}

function renderText() {
    const typedText = typingInput.value;
    textDisplay.innerHTML = "";

    currentText.split("").forEach((char, index) => {
        const span = document.createElement("span");

        span.textContent = char;

        if (index < typedText.length) {
            if (typedText[index] === char) {
                span.classList.add("correct");
            } else {
                span.classList.add("incorrect");
            }
        } else if (index === typedText.length) {
            span.classList.add("current");
        }

        textDisplay.appendChild(span);
    });
}

function getStats() {
    const typedText = typingInput.value;

    let correct = 0;
    let errors = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === currentText[i]) {
            correct++;
        } else {
            errors++;
        }
    }

    const elapsed = Math.max(0, Number(durationSelect.value) - timeLeft);

    const minutes = elapsed / 60;

    const wpm = minutes > 0
        ? Math.round((correct / 5) / minutes)
        : 0;

    const accuracy = typedText.length > 0
        ? Math.round((correct / typedText.length) * 100)
        : 100;

    return {
        correct,
        errors,
        wpm,
        accuracy
    };
}

function updateStats() {
    const stats = getStats();

    wpmDisplay.textContent = stats.wpm;
    accuracyDisplay.textContent = stats.accuracy + "%";
    errorsDisplay.textContent = stats.errors;
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;
    hasStarted = true;

    statusDisplay.textContent = "● Sedang berjalan";
    statusDisplay.style.color = "#4ade80";

    startBtn.textContent = "Tes Berjalan...";

    timer = setInterval(() => {
        timeLeft--;

        timerDisplay.textContent = timeLeft;

        updateStats();

        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

function startTest() {
    clearInterval(timer);

    currentText = chooseParagraph();
    timeLeft = Number(durationSelect.value);

    isRunning = false;
    hasStarted = false;

    typingInput.value = "";
    typingInput.maxLength = currentText.length;
    typingInput.disabled = false;

    timerDisplay.textContent = timeLeft;
    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100%";
    errorsDisplay.textContent = "0";

    statusDisplay.textContent = "● Menunggu ketikan pertama";
    statusDisplay.style.color = "#94a3b8";

    startBtn.textContent = "Tes Siap Dimulai";
    startBtn.disabled = true;

    resultSection.hidden = true;
    testSection.style.display = "block";

    renderText();
    typingInput.focus();
}

function finishTest() {
    clearInterval(timer);

    isRunning = false;
    typingInput.disabled = true;

    const stats = getStats();

    wpmDisplay.textContent = stats.wpm;
    accuracyDisplay.textContent = stats.accuracy + "%";
    errorsDisplay.textContent = stats.errors;

    statusDisplay.textContent = "● Tes selesai";
    statusDisplay.style.color = "#fb7185";

    startBtn.textContent = "Mulai Tes";
    startBtn.disabled = false;

    document.getElementById("finalWpm").textContent = stats.wpm;
    document.getElementById("finalAccuracy").textContent =
        stats.accuracy + "%";

    document.getElementById("finalErrors").textContent = stats.errors;
    document.getElementById("finalChars").textContent = stats.correct;

    let message = "";

    if (stats.wpm >= 60) {
        message = "Luar biasa! Kecepatan mengetikmu sangat baik.";
    } else if (stats.wpm >= 40) {
        message = "Bagus! Kamu memiliki kecepatan mengetik yang cukup baik.";
    } else if (stats.wpm >= 20) {
        message = "Cukup baik! Terus berlatih untuk meningkatkan kecepatanmu.";
    } else {
        message = "Jangan menyerah! Terus berlatih agar semakin mahir.";
    }

    document.getElementById("resultMessage").textContent = message;

    resultSection.hidden = false;

    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

typingInput.addEventListener("input", () => {
    if (!hasStarted && typingInput.value.length > 0) {
        startTimer();
    }

    renderText();
    updateStats();

    if (typingInput.value.length === currentText.length) {
        finishTest();
    }
});

typingInput.addEventListener("paste", (event) => {
    event.preventDefault();
});

typingBox.addEventListener("click", () => {
    if (!typingInput.disabled) {
        typingInput.focus();
    }
});

startBtn.addEventListener("click", startTest);

retryBtn.addEventListener("click", () => {
    startTest();

    testSection.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

durationSelect.addEventListener("change", () => {
    if (!hasStarted) {
        timeLeft = Number(durationSelect.value);
        timerDisplay.textContent = timeLeft;
    }
});

// Tampilan awal
currentText = chooseParagraph();
timeLeft = Number(durationSelect.value);

timerDisplay.textContent = timeLeft;
renderText();
