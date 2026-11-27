/* ---------- CONFIG ---------- */
const SECRET_DATE = "1987-11-27";
const SECRET_NAME = "andrea"; 

/* ---------- cambio de pantallas ---------- */
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

/* ---------- carga -> login ---------- */
window.addEventListener('load', () => {
    setTimeout(() => showScreen('login-screen'), 1800);
});

/* ---------- lógica del login ---------- */
const form = document.getElementById('login-form');
const dateInput = document.getElementById('date-input');
const nameInput = document.getElementById('name-input');
const errorMsg = document.getElementById('error-msg');
const wrapperCard = document.querySelector('.wrapper');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const nameOk = nameInput.value.trim().toLowerCase() === SECRET_NAME;
    const dateOk = dateInput.value === SECRET_DATE;

    if (nameOk && dateOk) {
        errorMsg.classList.remove('show');
        showScreen('envelope-screen');
    } else {
        errorMsg.classList.add('show');
        wrapperCard.classList.remove('shake');
        void wrapperCard.offsetWidth;
        wrapperCard.classList.add('shake');
    }
});

/* ---------- apertura del sobre ---------- */
const envelope = document.getElementById('envelope');
const tapOpenBtn = document.getElementById('tap-open-btn');
let envelopeOpened = false;

function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelope.classList.add('open');
    tapOpenBtn.disabled = true;

    setTimeout(() => {
        showScreen('birthday-screen');
        startConfetti();
    }, 900); // debe coincidir con la duración de la animación de la solapa
}
envelope.addEventListener('click', openEnvelope);
tapOpenBtn.addEventListener('click', openEnvelope);

/* ---------- navegación al mensaje ---------- */
document.getElementById('to-message-btn').addEventListener('click', () => {
    stopConfetti();
    showScreen('message-screen');
});
document.getElementById('back-btn').addEventListener('click', () => {
    showScreen('birthday-screen');
    startConfetti();
});

/* ---------- confeti ---------- */
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiPieces = [];
let confettiRunning = false;
let confettiRAF = null;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const colors = ['#f5d1c1', '#f7a8a8', '#ffe08a', '#ffffff', '#e88fa0'];

function spawnPiece() {
    return {
        x: Math.random() * canvas.width,
        y: -20,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 2 + 2,
        speedX: (Math.random() - 0.5) * 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        shape: Math.random() > 0.5 ? 'rect' : 'circle'
    };
}

function startConfetti() {
    if (confettiRunning) return;
    confettiRunning = true;
    confettiPieces = Array.from({ length: 120 }, spawnPiece);
    animateConfetti();
}

function stopConfetti() {
    confettiRunning = false;
    cancelAnimationFrame(confettiRAF);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        if (p.y > canvas.height + 20) {
            p.y = -20;
            p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    });
    if (confettiRunning) {
        confettiRAF = requestAnimationFrame(animateConfetti);
    }
}