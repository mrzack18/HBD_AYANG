// DOM Elements
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-control');
const btnOpen = document.getElementById('btn-open');
const textElement = document.getElementById('typewriter-text');
const dateElement = document.getElementById('name-placeholder');

// Data Config (User can edit this easily)
const config = {
    name: "Sayang", // Ganti nama pacar
    birthDate: "2005-03-31", // Format: YYYY-MM-DD
    letterText: `Hai Sayangku,

Selamat ulang tahun ya! 🎂
Ga kerasa waktu berjalan begitu cepat, dan aku bersyukur banget masih bisa ngerayain hari spesial ini bareng kamu.

Semoga di umur yang baru ini, kamu makin bahagia, makin sehat, dan semua impian kamu tercapai.
Aku cuma mau bilang makasih udah jadi bagian terindah dalam hidup aku.
Love you so much! ❤️

Dari aku yang selalu sayang kamu.`,
};

// Initial Setup
const sections = ['opening', 'greeting', 'gallery', 'letter', 'countdown', 'game', 'closing'];

// Event Listeners
btnOpen.addEventListener('click', () => {
    playMusic();
    nextSection('greeting');
    launchConfetti();
    document.getElementById('music-control').classList.remove('hidden');
});

musicBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        musicBtn.innerHTML = '<i class="fas fa-music"></i>';
    } else {
        music.pause();
        musicBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
});

// Navigation Function
function nextSection(id) {
    // Hide all sections
    sections.forEach(sec => {
        document.getElementById(sec).classList.add('hidden');
        document.getElementById(sec).classList.remove('active');
    });

    // Show target section
    const target = document.getElementById(id);
    target.classList.remove('hidden');

    // Add small delay for animation class
    setTimeout(() => {
        target.classList.add('active');
    }, 10);

    // Section specific actions
    if (id === 'letter') {
        typeWriter();
    }
    if (id === 'countdown') {
        startCountdown();
    }
    if (id === 'game') {
        startGame();
    }
}

// Music Play (Browser policy requires interaction)
function playMusic() {
    music.volume = 0.5;
    music.play().catch(error => {
        console.log("Audio play failed (maybe needs interaction): ", error);
    });
}

// Confetti Effect
function launchConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInOut(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Typewriter Effect
let i = 0;
function typeWriter() {
    if (i < config.letterText.length) {
        textElement.innerHTML += config.letterText.charAt(i) === '\n' ? '<br>' : config.letterText.charAt(i);
        i++;
        setTimeout(typeWriter, 50); // Speed of typing
    }
}

// Countdown Timer
function startCountdown() {
    const birthday = new Date(config.birthDate).getTime();

    // Check if birthday needs to be next year if passed
    let nextBirthday = new Date();
    nextBirthday.setMonth(new Date(config.birthDate).getMonth());
    nextBirthday.setDate(new Date(config.birthDate).getDate());

    // Logic to calculate countdown (simple version: days alive or days until next bday?)
    // User request: "Sejak hari ulang tahunmu" (Since your birthday) OR "Menuju ulang tahun" (Towards birthday)
    // The prompt says: "Jika dibuka sebelum hari H: Countdown. Setelah 0: Happy Birthday"
    // Let's assume we count DOWN to the next birthday.

    const now = new Date();
    if (now > nextBirthday) {
        nextBirthday.setFullYear(now.getFullYear() + 1);
    }

    // If it's TODAY
    if (now.getDate() === new Date(config.birthDate).getDate() && now.getMonth() === new Date(config.birthDate).getMonth()) {
        document.querySelector('.countdown-msg').innerText = "HARI INI ULANG TAHUN KAMU! 🎉";
        launchConfetti();
        return;
    }

    const timer = setInterval(function () {
        const now = new Date().getTime();
        const distance = nextBirthday - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days;
        document.getElementById("hours").innerText = hours;
        document.getElementById("minutes").innerText = minutes;
        document.getElementById("seconds").innerText = seconds;

        if (distance < 0) {
            clearInterval(timer);
            document.querySelector('.countdown-msg').innerText = "HARI INI ULANG TAHUN KAMU! 🎉";
            launchConfetti();
        }
    }, 1000);
}

// Mini Game (Catch Hearts)
let gameScore = 0;
let gameActive = false;

function startGame() {
    if (gameActive) return;
    gameActive = true;
    gameScore = 0;
    document.getElementById('score').innerText = gameScore;

    const gameArea = document.getElementById('game-area');
    gameArea.innerHTML = ''; // Reset

    const gameInterval = setInterval(() => {
        if (!gameActive) {
            clearInterval(gameInterval);
            return;
        }
        createHeart();
    }, 800); // Spawn rate

    // Stop game after 15 seconds
    setTimeout(() => {
        gameActive = false;
        alert(`Waktu habis! Kamu dapat ${gameScore} hati ❤️`);
    }, 15000);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-target');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 90 + '%';
    heart.style.animationDuration = (Math.random() * 2 + 2) + 's'; // random speed

    heart.addEventListener('click', () => {
        gameScore++;
        document.getElementById('score').innerText = gameScore;
        heart.remove();
        // Play small sound effect?
    });

    document.getElementById('game-area').appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 4000);
}
