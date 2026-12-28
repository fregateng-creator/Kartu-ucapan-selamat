// ==========================================================
//  PENTING: GANTI LINK DI BAWAH INI DENGAN LINK GITHUB PAGES
//  KAMU YANG ASLI. Contoh:
//  https://budi123.github.io/kartu-tahun-baru/
// ==========================================================
const SITE_URL = "https://username-kamu.github.io/kartu-tahun-baru/";

// ===== ANIMASI KEMBANG API =====
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
let width, height, fireworks = [], particles = [], autoLaunch = true;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Firework {
    constructor(x, y, targetY, color) {
        this.x = x; this.y = y; this.targetY = targetY; this.color = color;
        this.speed = 4 + Math.random() * 3;
        this.angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.3;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.trail = []; this.trailLength = 8; this.alive = true;
    }
    update() {
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.trailLength) this.trail.shift();
        this.x += this.vx; this.y += this.vy; this.vy += 0.02;
        if (this.y <= this.targetY) { this.alive = false; this.explode(); }
    }
    explode() {
        const count = 60 + Math.floor(Math.random() * 40);
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const speed = 2 + Math.random() * 4;
            particles.push(new Particle(this.x, this.y, this.color, angle, speed));
        }
    }
    draw() {
        for (let i = 0; i < this.trail.length; i++) {
            const alpha = i / this.trail.length;
            ctx.beginPath(); ctx.arc(this.trail[i].x, this.trail[i].y, 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 200, ${alpha * 0.5})`; ctx.fill();
        }
        ctx.beginPath(); ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#fff'; ctx.fill();
    }
}

class Particle {
    constructor(x, y, color, angle, speed) {
        this.x = x; this.y = y; this.color = color;
        this.vx = Math.cos(angle) * speed; this.vy = Math.sin(angle) * speed;
        this.alpha = 1; this.decay = 0.015 + Math.random() * 0.01;
        this.gravity = 0.05; this.friction = 0.98;
        this.size = 2 + Math.random() * 2; this.alive = true;
        this.trail = []; this.trailLength = 5;
    }
    update() {
        this.trail.push({ x: this.x, y: this.y, alpha: this.alpha });
        if (this.trail.length > this.trailLength) this.trail.shift();
        this.vx *= this.friction; this.vy *= this.friction;
        this.vy += this.gravity; this.x += this.vx; this.y += this.vy;
        this.alpha -= this.decay;
        if (this.alpha <= 0) this.alive = false;
    }
    draw() {
        for (let i = 0; i < this.trail.length; i++) {
            const trailAlpha = (i / this.trail.length) * this.alpha * 0.5;
            ctx.beginPath(); ctx.arc(this.trail[i].x, this.trail[i].y, this.size * 0.5, 0, Math.PI * 2);
            ctx.fillStyle = this.color.replace('1)', `${trailAlpha})`); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace('1)', `${this.alpha})`); ctx.fill();
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace('1)', `${this.alpha * 0.2})`); ctx.fill();
    }
}

const fireworkColors = [
    'rgba(255, 215, 0, 1)', 'rgba(255, 100, 100, 1)', 'rgba(100, 200, 255, 1)',
    'rgba(100, 255, 150, 1)', 'rgba(255, 150, 255, 1)', 'rgba(255, 255, 255, 1)',
    'rgba(255, 165, 0, 1)', 'rgba(180, 100, 255, 1)'
];

function launchFirework() {
    const x = Math.random() * width;
    const targetY = 50 + Math.random() * (height * 0.4);
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    fireworks.push(new Firework(x, height, targetY, color));
}

function animate() {
    ctx.fillStyle = 'rgba(10, 10, 46, 0.15)';
    ctx.fillRect(0, 0, width, height);
    fireworks = fireworks.filter(fw => fw.alive);
    fireworks.forEach(fw => { fw.update(); fw.draw(); });
    particles = particles.filter(p => p.alive);
    particles.forEach(p => { p.update(); p.draw(); });
    if (autoLaunch && Math.random() < 0.03) launchFirework();
    if (autoLaunch && Math.random() < 0.005) {
        for (let i = 0; i < 3; i++) setTimeout(() => launchFirework(), i * 200);
    }
    requestAnimationFrame(animate);
}
animate();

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

// ==========================================================
//  LOGIKA LINK & NAMA (YANG DIPERBAIKI)
// ==========================================================

// Ambil "base" link yang VALID untuk dibagikan.
// Kalau halaman dibuka dari hosting asli (github.io / netlify / vercel) -> pakai itu.
// Kalau dibuka dari preview editor / file lokal -> PAKSA pakai SITE_URL.
function getBase() {
    const h = window.location.href;
    if (/github\.io|netlify\.app|vercel\.app/.test(h)) {
        return window.location.origin + window.location.pathname;
    }
    return SITE_URL;
}

// Simpan link jadi saat ini (yang akan disalin/di-share)
let currentShareUrl = getBase();

// Baca nama dari URL saat halaman dibuka
window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    const from = params.get('from');

    if (to) document.getElementById('receiverName').innerText = decodeURIComponent(to);
    if (from) document.getElementById('senderName').innerText = decodeURIComponent(from);

    document.getElementById('inputReceiver').value = to ? decodeURIComponent(to) : '';
    document.getElementById('inputSender').value = from ? decodeURIComponent(from) : '';

    refreshLinkPreview();
});

function buildUrl(to, from) {
    const base = getBase();
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}to=${encodeURIComponent(to)}&from=${encodeURIComponent(from)}`;
}

function refreshLinkPreview() {
    const to = document.getElementById('inputReceiver').value.trim() || 'Teman Spesial';
    const from = document.getElementById('inputSender').value.trim() || 'Nama Kamu';
    currentShareUrl = buildUrl(to, from);
    const lp = document.getElementById('linkPreview');
    if (lp) lp.value = currentShareUrl;
}

function toggleEditForm() {
    const form = document.getElementById('editForm');
    const show = form.style.display === 'none' || form.style.display === '';
    form.style.display = show ? 'flex' : 'none';
    if (show) refreshLinkPreview();
}

function applyNames() {
    const to = document.getElementById('inputReceiver').value.trim() || 'Teman Spesial';
    const from = document.getElementById('inputSender').value.trim() || 'Nama Kamu';

    document.getElementById('receiverName').innerText = to;
    document.getElementById('senderName').innerText = from;

    refreshLinkPreview();

    // Coba update URL browser HANYA kalau same-origin (di hosting asli).
    // Di preview editor ini akan gagal -> diabaikan, currentShareUrl tetap benar.
    try {
        if (/github\.io|netlify\.app|vercel\.app/.test(window.location.href)) {
            window.history.pushState({ path: currentShareUrl }, '', currentShareUrl);
        }
    } catch (e) { /* abaikan, link tetap tersimpan di currentShareUrl */ }

    toggleEditForm();
    showNotification('Link diperbarui! Tekan "Salin Link".');
}

// ===== SHARE =====
function shareCard() {
    const shareData = {
        title: 'Selamat Tahun Baru 2027! 🎆',
        text: `Kartu ucapan Tahun Baru spesial untuk ${document.getElementById('receiverName').innerText}!`,
        url: currentShareUrl
    };
    if (navigator.share) {
        navigator.share(shareData).catch(() => copyLink());
    } else {
        copyLink();
    }
}

function copyLink() {
    const url = currentShareUrl;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link GitHub berhasil disalin! 📋');
        }).catch(() => fallbackCopy(url));
    } else {
        fallbackCopy(url);
    }
}

function fallbackCopy(url) {
    const input = document.createElement('input');
    input.value = url;
    document.body.appendChild(input);
    input.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(input);
    showNotification('Link GitHub berhasil disalin! 📋');
}

function showNotification(msg) {
    const notif = document.getElementById('notification');
    notif.innerText = msg;
    notif.classList.add('show');
    clearTimeout(showNotification._t);
    showNotification._t = setTimeout(() => notif.classList.remove('show'), 3000);
}

// Konfeti saat load
window.addEventListener('load', () => {
    for (let i = 0; i < 10; i++) setTimeout(() => launchFirework(), i * 300);
});