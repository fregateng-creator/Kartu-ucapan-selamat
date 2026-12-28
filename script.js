// ===== ANIMASI KEMBANG API =====
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let fireworks = [];
let particles = [];
let autoLaunch = true;

// Resize canvas
function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Kelas Kembang Api
class Firework {
    constructor(x, y, targetY, color) {
        this.x = x;
        this.y = y;
        this.targetY = targetY;
        this.color = color;
        this.speed = 4 + Math.random() * 3;
        this.angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.3;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.trail = [];
        this.trailLength = 8;
        this.alive = true;
    }

    update() {
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.trailLength) {
            this.trail.shift();
        }

        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.02; // gravity

        if (this.y <= this.targetY) {
            this.alive = false;
            this.explode();
        }
    }

    explode() {
        const particleCount = 60 + Math.floor(Math.random() * 40);
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const speed = 2 + Math.random() * 4;
            particles.push(new Particle(this.x, this.y, this.color, angle, speed));
        }
    }

    draw() {
        // Gambar trail
        for (let i = 0; i < this.trail.length; i++) {
            const alpha = i / this.trail.length;
            ctx.beginPath();
            ctx.arc(this.trail[i].x, this.trail[i].y, 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 200, ${alpha * 0.5})`;
            ctx.fill();
        }

        // Gambar kepala kembang api
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
    }
}

// Kelas Partikel (ledakan)
class Particle {
    constructor(x, y, color, angle, speed) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = 0.015 + Math.random() * 0.01;
        this.gravity = 0.05;
        this.friction = 0.98;
        this.size = 2 + Math.random() * 2;
        this.alive = true;
        this.trail = [];
        this.trailLength = 5;
    }

    update() {
        this.trail.push({ x: this.x, y: this.y, alpha: this.alpha });
        if (this.trail.length > this.trailLength) {
            this.trail.shift();
        }

        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;

        if (this.alpha <= 0) {
            this.alive = false;
        }
    }

    draw() {
        // Gambar trail partikel
        for (let i = 0; i < this.trail.length; i++) {
            const trailAlpha = (i / this.trail.length) * this.alpha * 0.5;
            ctx.beginPath();
            ctx.arc(this.trail[i].x, this.trail[i].y, this.size * 0.5, 0, Math.PI * 2);
            ctx.fillStyle = this.color.replace('1)', `${trailAlpha})`);
            ctx.fill();
        }

        // Gambar partikel utama
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace('1)', `${this.alpha})`);
        ctx.fill();

        // Efek glow
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace('1)', `${this.alpha * 0.2})`);
        ctx.fill();
    }
}

// Warna kembang api
const fireworkColors = [
    'rgba(255, 215, 0, 1)',   // Gold
    'rgba(255, 100, 100, 1)',  // Red
    'rgba(100, 200, 255, 1)',  // Blue
    'rgba(100, 255, 150, 1)',  // Green
    'rgba(255, 150, 255, 1)',  // Pink
    'rgba(255, 255, 255, 1)',  // White
    'rgba(255, 165, 0, 1)',    // Orange
    'rgba(180, 100, 255, 1)',  // Purple
];

// Launch kembang api
function launchFirework() {
    const x = Math.random() * width;
    const targetY = 50 + Math.random() * (height * 0.4);
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    fireworks.push(new Firework(x, height, targetY, color));
}

// Loop animasi
function animate() {
    ctx.fillStyle = 'rgba(10, 10, 46, 0.15)';
    ctx.fillRect(0, 0, width, height);

    // Update & draw fireworks
    fireworks = fireworks.filter(fw => fw.alive);
    fireworks.forEach(fw => {
        fw.update();
        fw.draw();
    });

    // Update & draw particles
    particles = particles.filter(p => p.alive);
    particles.forEach(p => {
        p.update();
        p.draw();
    });

    // Auto launch
    if (autoLaunch && Math.random() < 0.03) {
        launchFirework();
    }

    // Launch multiple at once occasionally
    if (autoLaunch && Math.random() < 0.005) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => launchFirework(), i * 200);
        }
    }

    requestAnimationFrame(animate);
}

// Mulai animasi
animate();

// Click untuk launch kembang api
canvas.addEventListener('click', (e) => {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
            fireworks.push(new Firework(e.clientX, height, e.clientY, color));
        }, i * 150);
    }
});

// ===== PARTIKEL BERKILAU =====
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (3 + Math.random() * 5) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.width = (2 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;
        
        const colors = ['#ffd700', '#fff', '#ff6b6b', '#74b9ff', '#a29bfe'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(particle);
    }
}
createParticles();

// ===== FUNGSI SHARE =====
function shareCard() {
    const shareData = {
        title: 'Selamat Tahun Baru 2027! 🎆',
        text: 'Kartu ucapan Tahun Baru spesial untukmu!',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData)
            .then(() => console.log('Berhasil dibagikan!'))
            .catch(err => console.log('Gagal membagikan:', err));
    } else {
        copyLink();
    }
}

function copyLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        showNotification();
    }).catch(() => {
        // Fallback
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showNotification();
    });
}

function showNotification() {
    const notif = document.getElementById('notification');
    notif.classList.add('show');
    setTimeout(() => {
        notif.classList.remove('show');
    }, 3000);
}

// ===== EFEK SUARA KEMBANG API (opsional) =====
// Uncomment jika ingin ada suara
/*
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playExplosionSound() {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(150, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}
*/

// ===== KONFETI SAAT LOAD =====
function launchConfetti() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => launchFirework(), i * 300);
    }
}

// Launch confetti saat halaman dimuat
window.addEventListener('load', () => {
    setTimeout(launchConfetti, 500);
});