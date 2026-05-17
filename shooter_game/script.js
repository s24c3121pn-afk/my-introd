const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// UI Elements
const hpBar = document.getElementById('hp-bar');
const hpText = document.getElementById('hp-text');
const xpBar = document.getElementById('xp-bar');
const xpText = document.getElementById('xp-text');
const levelDisplay = document.getElementById('level-display');
const scoreDisplay = document.getElementById('score-display');

const startModal = document.getElementById('start-modal');
const startBtn = document.getElementById('start-btn');
const levelUpModal = document.getElementById('level-up-modal');
const upgradesContainer = document.getElementById('upgrades-container');
const gameOverModal = document.getElementById('game-over-modal');
const finalScoreDisplay = document.getElementById('final-score');
const finalLevelDisplay = document.getElementById('final-level');
const restartBtn = document.getElementById('restart-btn');

// New UI Elements
const pauseModal = document.getElementById('pause-modal');
const resumeBtn = document.getElementById('resume-btn');
const pauseRestartBtn = document.getElementById('pause-restart-btn');
const pauseHomeBtn = document.getElementById('pause-home-btn');
const collectionModal = document.getElementById('collection-modal');
const collectionBtn = document.getElementById('collection-btn');
const closeCollectionBtn = document.getElementById('close-collection-btn');
const gameoverHomeBtn = document.getElementById('gameover-home-btn');
const collectionGrid = document.getElementById('collection-grid');
const toastContainer = document.getElementById('toast-container');

// Leaderboard UI Elements
const leaderboardModal = document.getElementById('leaderboard-modal');
const leaderboardBtn = document.getElementById('leaderboard-btn');
const closeLeaderboardBtn = document.getElementById('close-leaderboard-btn');
const leaderboardList = document.getElementById('leaderboard-list');
const nameInputSection = document.getElementById('name-input-section');
const playerNameInput = document.getElementById('player-name-input');
const saveScoreBtn = document.getElementById('save-score-btn');

// Resize canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Input
const keys = {};
window.addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
    if (e.key === 'Escape') {
        togglePause();
    }
});
window.addEventListener('keyup', e => {
    keys[e.key.toLowerCase()] = false;
});

const mouse = { x: canvas.width / 2, y: canvas.height / 2 };
window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// Game State
let gameState = 'START'; // START, PLAYING, LEVEL_UP, GAME_OVER, PAUSED, COLLECTION
let lastTime = 0;
let score = 0;
let frameCount = 0;

// Arrays
let bullets = [];
let enemies = [];
let gems = [];
let particles = [];
let rareItemsOnField = [];
let missiles = [];
let explosions = [];

// Collection Data
const TREASURE_DATA = [
    { id: 1, name: "Ancient Core", icon: "💎", desc: "A glowing energy source." },
    { id: 2, name: "Quantum Drive", icon: "🚀", desc: "Lost FTL technology." },
    { id: 3, name: "Plasma Coil", icon: "🔋", desc: "Highly unstable." },
    { id: 4, name: "Void Crystal", icon: "🔮", desc: "Absorbs all light." },
    { id: 5, name: "Alien Artifact", icon: "🗿", desc: "Origin unknown." },
    { id: 6, name: "Stardust Ore", icon: "✨", desc: "Worth a fortune." },
    { id: 7, name: "Neural Chip", icon: "🧠", desc: "Contains ancient combat data." },
    { id: 8, name: "Tachyon Emitter", icon: "📡", desc: "Manipulates time slightly." },
    { id: 9, name: "Cosmic Relic", icon: "🏺", desc: "Belonged to a fallen empire." },
    { id: 10, name: "Zero-Point Battery", icon: "⚡", desc: "Infinite energy." },
    { id: 11, name: "Kute's AI Core", icon: "👾", desc: "A sentient media engineering matrix." }
];

let collectedThisRun = new Set();
let permanentCollection = new Set(JSON.parse(localStorage.getItem('spaceShooterCollection') || '[]'));
let topScores = JSON.parse(localStorage.getItem('spaceShooterLeaderboard') || '[]');

// Classes
class Player {
    constructor() {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.radius = 15;
        this.color = '#00d2ff';
        this.speed = 300; // pixels per second
        
        // Stats
        this.maxHp = 100;
        this.hp = this.maxHp;
        this.level = 1;
        this.xp = 0;
        this.xpToNext = 10;
        
        // Weapon stats
        this.fireRate = 0.35; // Increased base fire rate
        this.lastShot = 0;
        this.damage = 10;
        this.bulletSpeed = 600;
        this.bulletCount = 1; // Number of projectiles
        this.pierce = 1; // How many enemies a bullet can hit
        
        // New Weapons
        this.orbitingBlades = 0; // count
        this.bladeRotation = 0;
        
        this.missileLevel = 0; // count per volley
        this.lastMissileShot = 0;
        
        this.hasExplosiveRounds = false;
    }

    update(dt) {
        // Movement
        let dx = 0;
        let dy = 0;
        if (keys['w'] || keys['arrowup']) dy -= 1;
        if (keys['s'] || keys['arrowdown']) dy += 1;
        if (keys['a'] || keys['arrowleft']) dx -= 1;
        if (keys['d'] || keys['arrowright']) dx += 1;

        // Normalize diagonal movement
        if (dx !== 0 && dy !== 0) {
            const length = Math.sqrt(dx * dx + dy * dy);
            dx /= length;
            dy /= length;
        }

        this.x += dx * this.speed * dt;
        this.y += dy * this.speed * dt;

        // Keep inside bounds
        this.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.x));
        this.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.y));

        // Auto Shooting
        this.lastShot += dt;
        if (this.lastShot >= this.fireRate) {
            this.shoot();
            this.lastShot = 0;
        }
        
        // Orbiting Blades rotation
        this.bladeRotation += dt * 3;
        
        // Missiles
        if (this.missileLevel > 0) {
            this.lastMissileShot += dt;
            if (this.lastMissileShot >= 1.5) { // every 1.5 seconds
                this.shootMissiles();
                this.lastMissileShot = 0;
            }
        }
    }

    shoot() {
        // Aim at mouse
        const angleToMouse = Math.atan2(mouse.y - this.y, mouse.x - this.x);
        
        const spreadAngle = 0.15; // Radians between bullets
        const startAngle = angleToMouse - (spreadAngle * (this.bulletCount - 1)) / 2;

        for (let i = 0; i < this.bulletCount; i++) {
            const angle = startAngle + (spreadAngle * i);
            const vx = Math.cos(angle) * this.bulletSpeed;
            const vy = Math.sin(angle) * this.bulletSpeed;
            bullets.push(new Bullet(this.x, this.y, vx, vy, this.damage, this.pierce, this.hasExplosiveRounds));
        }
    }
    
    shootMissiles() {
        for (let i = 0; i < this.missileLevel; i++) {
            const angle = Math.random() * Math.PI * 2;
            const mx = this.x + Math.cos(angle) * 20;
            const my = this.y + Math.sin(angle) * 20;
            missiles.push(new Missile(mx, my, this.damage * 2.5)); // Missiles deal more damage
        }
    }

    draw(ctx) {
        // Draw Player Ship (Triangle)
        ctx.save();
        ctx.translate(this.x, this.y);
        const angle = Math.atan2(mouse.y - this.y, mouse.x - this.x);
        ctx.rotate(angle);

        ctx.beginPath();
        ctx.moveTo(this.radius, 0); // Nose
        ctx.lineTo(-this.radius, -this.radius * 0.8); // Left wing
        ctx.lineTo(-this.radius * 0.5, 0); // Back indent
        ctx.lineTo(-this.radius, this.radius * 0.8); // Right wing
        ctx.closePath();
        
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
        
        // Draw Orbiting Blades
        if (this.orbitingBlades > 0) {
            const orbitRadius = 60;
            ctx.strokeStyle = '#00ffff';
            ctx.fillStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00ffff';
            
            for (let i = 0; i < this.orbitingBlades; i++) {
                const bAngle = this.bladeRotation + (Math.PI * 2 / this.orbitingBlades) * i;
                const bx = this.x + Math.cos(bAngle) * orbitRadius;
                const by = this.y + Math.sin(bAngle) * orbitRadius;
                
                ctx.save();
                ctx.translate(bx, by);
                ctx.rotate(this.bladeRotation * 2); // Spin the blade itself
                ctx.beginPath();
                ctx.moveTo(-8, -4);
                ctx.lineTo(8, 0);
                ctx.lineTo(-8, 4);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }
            ctx.shadowBlur = 0;
        }
    }

    gainXp(amount) {
        this.xp += amount;
        if (this.xp >= this.xpToNext) {
            this.xp -= this.xpToNext;
            this.level++;
            this.xpToNext = Math.floor(this.xpToNext * 1.5);
            triggerLevelUp();
        }
        updateUI();
    }

    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp <= 0) {
            this.hp = 0;
            triggerGameOver();
        }
        updateUI();
    }
}

class Bullet {
    constructor(x, y, vx, vy, damage, pierce, explosive) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.radius = 4;
        this.color = explosive ? '#ff5500' : '#ffff00';
        this.damage = damage;
        this.pierce = pierce;
        this.explosive = explosive;
        this.hitEnemies = new Set();
    }

    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

class Missile {
    constructor(x, y, damage) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        this.vx = Math.cos(angle) * 100;
        this.vy = Math.sin(angle) * 100;
        this.speed = 400;
        this.damage = damage;
        this.radius = 6;
        this.target = null;
        this.color = '#ffaa00';
        this.timeAlive = 0;
    }

    update(dt) {
        this.timeAlive += dt;
        
        // Find target
        if (!this.target || this.target.hp <= 0) {
            let closest = null;
            let minDist = Infinity;
            for (let e of enemies) {
                let d = Math.hypot(e.x - this.x, e.y - this.y);
                if (d < minDist) {
                    minDist = d;
                    closest = e;
                }
            }
            this.target = closest;
        }

        if (this.target) {
            const dx = this.target.x - this.x;
            const dy = this.target.y - this.y;
            const angleToTarget = Math.atan2(dy, dx);
            const currentAngle = Math.atan2(this.vy, this.vx);
            
            const maxTurn = dt * 5;
            let angleDiff = angleToTarget - currentAngle;
            while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
            while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
            
            const turn = Math.max(-maxTurn, Math.min(maxTurn, angleDiff));
            const newAngle = currentAngle + turn;
            
            this.vx = Math.cos(newAngle) * this.speed;
            this.vy = Math.sin(newAngle) * this.speed;
        }

        this.x += this.vx * dt;
        this.y += this.vy * dt;
        
        if (Math.random() < 0.4) {
            particles.push(new Particle(this.x, this.y, '#888'));
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(Math.atan2(this.vy, this.vx));
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.moveTo(10, 0);
        ctx.lineTo(-6, 6);
        ctx.lineTo(-4, 0);
        ctx.lineTo(-6, -6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
}

class Explosion {
    constructor(x, y, radius, damage) {
        this.x = x;
        this.y = y;
        this.maxRadius = radius;
        this.currentRadius = 0;
        this.damage = damage;
        this.life = 0.3; // seconds
        this.maxLife = 0.3;
        this.hasDamaged = new Set();
    }

    update(dt) {
        this.life -= dt;
        const progress = 1 - (this.life / this.maxLife);
        // Easing out
        this.currentRadius = this.maxRadius * (1 - Math.pow(1 - progress, 3));

        for (let e of enemies) {
            if (!this.hasDamaged.has(e)) {
                let dist = Math.hypot(e.x - this.x, e.y - this.y);
                if (dist < this.currentRadius + e.radius) {
                    e.hp -= this.damage;
                    this.hasDamaged.add(e);
                }
            }
        }
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 80, 0, ${this.life / this.maxLife * 0.7})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 200, 0, ${this.life / this.maxLife})`;
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}

class Enemy {
    constructor(x, y, level, type = 'Chaser') {
        this.x = x;
        this.y = y;
        this.type = type;
        this.timeAlive = 0;
        
        let baseRadius = 12 + Math.random() * 5;
        let baseSpeed = 100 + Math.random() * 50 + (level * 2);
        let baseHp = 20 + (level * 10);
        let baseDamage = 10 + Math.floor(level / 2);
        let baseXpValue = 5 + level;

        switch (type) {
            case 'Tank':
                this.radius = baseRadius * 1.8;
                this.speed = baseSpeed * 0.4;
                this.maxHp = baseHp * 4;
                this.damage = baseDamage * 2;
                this.xpValue = baseXpValue * 3;
                this.color = '#882222';
                break;
            case 'Dasher':
                this.radius = baseRadius * 0.8;
                this.speed = baseSpeed * 0.5;
                this.maxHp = baseHp * 0.8;
                this.damage = baseDamage;
                this.xpValue = baseXpValue * 1.5;
                this.color = '#aa00ff';
                this.dashTimer = 0;
                this.isDashing = false;
                break;
            case 'Wanderer':
                this.radius = baseRadius;
                this.speed = baseSpeed * 0.8;
                this.maxHp = baseHp;
                this.damage = baseDamage;
                this.xpValue = baseXpValue * 1.2;
                this.color = '#00ffaa';
                this.wanderOffset = Math.random() * Math.PI * 2;
                break;
            case 'Chaser':
            default:
                this.radius = baseRadius;
                this.speed = baseSpeed;
                this.maxHp = baseHp;
                this.damage = baseDamage;
                this.xpValue = baseXpValue;
                this.color = `hsl(${Math.random() * 60 - 30}, 100%, 50%)`;
                break;
        }

        this.hp = this.maxHp;
    }

    update(dt, player) {
        this.timeAlive += dt;
        let dx = player.x - this.x;
        let dy = player.y - this.y;
        let dist = Math.hypot(dx, dy);
        let vx = 0;
        let vy = 0;

        if (dist > 0) {
            if (this.type === 'Wanderer') {
                const angleToPlayer = Math.atan2(dy, dx);
                const wave = Math.sin(this.timeAlive * 3 + this.wanderOffset) * 100;
                vx = Math.cos(angleToPlayer) * this.speed + Math.cos(angleToPlayer + Math.PI/2) * wave;
                vy = Math.sin(angleToPlayer) * this.speed + Math.sin(angleToPlayer + Math.PI/2) * wave;
            } else if (this.type === 'Dasher') {
                this.dashTimer += dt;
                if (this.isDashing) {
                    if (this.dashTimer > 0.5) {
                        this.isDashing = false;
                        this.dashTimer = 0;
                    } else {
                        vx = (dx / dist) * this.speed * 4;
                        vy = (dy / dist) * this.speed * 4;
                    }
                } else {
                    if (this.dashTimer > 2.5) {
                        this.isDashing = true;
                        this.dashTimer = 0;
                    } else {
                        vx = (dx / dist) * this.speed;
                        vy = (dy / dist) * this.speed;
                    }
                }
            } else {
                vx = (dx / dist) * this.speed;
                vy = (dy / dist) * this.speed;
            }

            this.x += vx * dt;
            this.y += vy * dt;
        }
    }

    draw(ctx) {
        ctx.beginPath();
        if (this.type === 'Tank') {
            ctx.rect(this.x - this.radius, this.y - this.radius, this.radius * 2, this.radius * 2);
        } else if (this.type === 'Dasher') {
            ctx.moveTo(this.x, this.y - this.radius);
            ctx.lineTo(this.x + this.radius, this.y);
            ctx.lineTo(this.x, this.y + this.radius);
            ctx.lineTo(this.x - this.radius, this.y);
            ctx.closePath();
        } else if (this.type === 'Wanderer') {
            for (let i = 0; i < 6; i++) {
                let angle = (Math.PI / 3) * i + this.timeAlive;
                let px = this.x + Math.cos(angle) * this.radius;
                let py = this.y + Math.sin(angle) * this.radius;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
        } else {
            let sides = 5;
            let rot = Math.PI / 2 * 3;
            let step = Math.PI / sides;
            ctx.moveTo(this.x, this.y - this.radius);
            for(let i=0; i<sides; i++){
                let px = this.x + Math.cos(rot) * this.radius;
                let py = this.y + Math.sin(rot) * this.radius;
                ctx.lineTo(px, py);
                rot += step;
                px = this.x + Math.cos(rot) * (this.radius * 0.4);
                py = this.y + Math.sin(rot) * (this.radius * 0.4);
                ctx.lineTo(px, py);
                rot += step;
            }
            ctx.closePath();
        }

        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

class ExpGem {
    constructor(x, y, value) {
        this.x = x;
        this.y = y;
        this.radius = 5;
        this.value = value;
        this.color = '#00ffaa';
        this.collectSpeed = 0;
        this.isCollecting = false;
    }

    update(dt, player) {
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 150) {
            this.isCollecting = true;
        }

        if (this.isCollecting) {
            this.collectSpeed += 800 * dt;
            this.x += (dx / dist) * this.collectSpeed * dt;
            this.y += (dy / dist) * this.collectSpeed * dt;
        }
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.moveTo(this.x, this.y - this.radius);
        ctx.lineTo(this.x + this.radius, this.y);
        ctx.lineTo(this.x, this.y + this.radius);
        ctx.lineTo(this.x - this.radius, this.y);
        ctx.closePath();
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

class RareItem {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 10;
        this.color = 'gold';
        this.itemData = TREASURE_DATA[Math.floor(Math.random() * TREASURE_DATA.length)];
        this.floatOffset = Math.random() * Math.PI * 2;
    }

    update(dt) {
        this.floatOffset += dt * 3;
    }

    draw(ctx) {
        const drawY = this.y + Math.sin(this.floatOffset) * 5;
        ctx.beginPath();
        ctx.arc(this.x, drawY, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#000';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.itemData.icon, this.x, drawY);
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 200;
        this.vy = (Math.random() - 0.5) * 200;
        this.life = 1.0;
        this.color = color;
    }
    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.life -= dt * 2;
    }
    draw(ctx) {
        ctx.globalAlpha = Math.max(0, this.life);
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, 3, 3);
        ctx.globalAlpha = 1.0;
    }
}

let player;

// Initialization
function initGame() {
    player = new Player();
    bullets = [];
    enemies = [];
    gems = [];
    particles = [];
    rareItemsOnField = [];
    missiles = [];
    explosions = [];
    collectedThisRun = new Set();
    score = 0;
    frameCount = 0;
    lastTime = performance.now();
    updateUI();
    
    hideAllModals();
    gameState = 'PLAYING';
    requestAnimationFrame(gameLoop);
}

function hideAllModals() {
    startModal.classList.add('hidden');
    gameOverModal.classList.add('hidden');
    levelUpModal.classList.add('hidden');
    pauseModal.classList.add('hidden');
    collectionModal.classList.add('hidden');
    leaderboardModal.classList.add('hidden');
}

function goHome() {
    gameState = 'START';
    hideAllModals();
    startModal.classList.remove('hidden');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function togglePause() {
    if (gameState === 'PLAYING') {
        gameState = 'PAUSED';
        pauseModal.classList.remove('hidden');
    } else if (gameState === 'PAUSED') {
        gameState = 'PLAYING';
        pauseModal.classList.add('hidden');
        lastTime = performance.now();
        requestAnimationFrame(gameLoop);
    }
}

function showToast(message, icon) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="font-size: 1.5rem;">${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 3000);
}

function spawnEnemy() {
    let x, y;
    if (Math.random() < 0.5) {
        x = Math.random() < 0.5 ? -30 : canvas.width + 30;
        y = Math.random() * canvas.height;
    } else {
        x = Math.random() * canvas.width;
        y = Math.random() < 0.5 ? -30 : canvas.height + 30;
    }
    const enemyLevel = Math.max(1, Math.floor(player.level / 2) + Math.floor(score / 500));
    
    let type = 'Chaser';
    if (enemyLevel > 2) {
        const rand = Math.random();
        if (rand < 0.1) type = 'Tank';
        else if (rand < 0.25) type = 'Dasher';
        else if (rand < 0.4) type = 'Wanderer';
    }
    enemies.push(new Enemy(x, y, enemyLevel, type));
}

function createExplosionVisual(x, y, color) {
    for (let i = 0; i < 15; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function updateUI() {
    hpText.innerText = `${Math.ceil(player.hp)}/${player.maxHp}`;
    hpBar.style.width = `${(player.hp / player.maxHp) * 100}%`;
    xpText.innerText = `${Math.floor(player.xp)}/${player.xpToNext}`;
    xpBar.style.width = `${(player.xp / player.xpToNext) * 100}%`;
    levelDisplay.innerText = player.level;
    scoreDisplay.innerText = score;
}

// Level Up System
const upgradePool = [
    {
        id: 'multi_shot',
        icon: '💥',
        title: 'Multi-Shot',
        desc: 'Fires an additional projectile.',
        apply: (p) => p.bulletCount += 1
    },
    {
        id: 'fire_rate',
        icon: '⚡',
        title: 'Rapid Fire',
        desc: 'Increases firing speed by 15%.',
        apply: (p) => p.fireRate *= 0.85
    },
    {
        id: 'damage_up',
        icon: '🗡️',
        title: 'Damage Up',
        desc: 'Increases bullet damage by 50%.',
        apply: (p) => p.damage = Math.floor(p.damage * 1.5)
    },
    {
        id: 'orbit_blade',
        icon: '⚙️',
        title: 'Orbiting Blade',
        desc: 'Adds a blade that spins around you.',
        apply: (p) => p.orbitingBlades += 1
    },
    {
        id: 'homing_missile',
        icon: '🚀',
        title: 'Homing Missile',
        desc: 'Periodically launches tracking missiles.',
        apply: (p) => p.missileLevel += 1
    },
    {
        id: 'explosive_rounds',
        icon: '💣',
        title: 'Explosive Rounds',
        desc: 'Bullets explode on impact.',
        apply: (p) => p.hasExplosiveRounds = true
    },
    {
        id: 'speed_up',
        icon: '👟',
        title: 'Speed Up',
        desc: 'Increases movement speed by 15%.',
        apply: (p) => p.speed *= 1.15
    },
    {
        id: 'pierce',
        icon: '🏹',
        title: 'Piercing',
        desc: 'Bullets pierce 1 additional enemy.',
        apply: (p) => p.pierce += 1
    },
    {
        id: 'heal',
        icon: '💖',
        title: 'Max Heal',
        desc: 'Restores HP to maximum.',
        apply: (p) => p.hp = p.maxHp
    }
];

function triggerLevelUp() {
    gameState = 'LEVEL_UP';
    levelUpModal.classList.remove('hidden');
    upgradesContainer.innerHTML = '';
    const shuffled = [...upgradePool].sort(() => 0.5 - Math.random());
    const choices = shuffled.slice(0, 3);
    
    choices.forEach(upgrade => {
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        card.innerHTML = `
            <div class="upgrade-icon">${upgrade.icon}</div>
            <div class="upgrade-title">${upgrade.title}</div>
            <div class="upgrade-desc">${upgrade.desc}</div>
        `;
        card.onclick = () => {
            upgrade.apply(player);
            levelUpModal.classList.add('hidden');
            updateUI();
            gameState = 'PLAYING';
            lastTime = performance.now();
            requestAnimationFrame(gameLoop);
        };
        upgradesContainer.appendChild(card);
    });
}

function processCollectionOnEnd() {
    if (score >= 10000 && collectedThisRun.size > 0) {
        collectedThisRun.forEach(itemId => permanentCollection.add(itemId));
        localStorage.setItem('spaceShooterCollection', JSON.stringify(Array.from(permanentCollection)));
        showToast("Rare Items Saved to Collection!", "💾");
    } else if (score < 10000 && collectedThisRun.size > 0) {
        showToast("Score < 10,000. Items lost!", "☠️");
    }
    collectedThisRun.clear();
}

function triggerGameOver() {
    gameState = 'GAME_OVER';
    processCollectionOnEnd();
    finalScoreDisplay.innerText = score;
    finalLevelDisplay.innerText = player.level;
    gameOverModal.classList.remove('hidden');

    const isTopScore = score > 0 && (topScores.length < 5 || score > topScores[topScores.length - 1].score);
    
    if (isTopScore) {
        nameInputSection.classList.remove('hidden');
        document.getElementById('restart-btn').classList.add('hidden');
        document.getElementById('gameover-home-btn').classList.add('hidden');
        playerNameInput.value = '';
        playerNameInput.focus();
    } else {
        nameInputSection.classList.add('hidden');
        document.getElementById('restart-btn').classList.remove('hidden');
        document.getElementById('gameover-home-btn').classList.remove('hidden');
    }
}

function showCollection() {
    gameState = 'COLLECTION';
    hideAllModals();
    collectionModal.classList.remove('hidden');
    collectionGrid.innerHTML = '';
    TREASURE_DATA.forEach(item => {
        const isUnlocked = permanentCollection.has(item.id);
        const card = document.createElement('div');
        card.className = `collection-item ${isUnlocked ? '' : 'locked'}`;
        card.innerHTML = `
            <div class="item-icon">${isUnlocked ? item.icon : '❓'}</div>
            <div class="item-name">${isUnlocked ? item.name : 'Unknown'}</div>
            <div class="item-desc">${isUnlocked ? item.desc : 'Defeat enemies and score 10,000+ to unlock.'}</div>
        `;
        collectionGrid.appendChild(card);
    });
}

function showLeaderboard() {
    gameState = 'LEADERBOARD';
    hideAllModals();
    leaderboardModal.classList.remove('hidden');
    
    leaderboardList.innerHTML = '';
    if (topScores.length === 0) {
        leaderboardList.innerHTML = '<p style="text-align:center;">No records yet!</p>';
        return;
    }
    
    topScores.forEach((entry, index) => {
        const item = document.createElement('div');
        item.className = `leaderboard-item rank-${index + 1}`;
        item.innerHTML = `
            <span class="lb-rank">#${index + 1}</span>
            <span class="lb-name">${entry.name}</span>
            <span class="lb-score">${entry.score}</span>
        `;
        leaderboardList.appendChild(item);
    });
}

function gameLoop(timestamp) {
    if (gameState !== 'PLAYING') return;
    const dt = (timestamp - lastTime) / 1000;
    lastTime = timestamp;
    frameCount++;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const spawnRate = Math.max(10, 60 - player.level * 2);
    if (frameCount % spawnRate === 0) {
        spawnEnemy();
    }
    
    if (Math.random() < 0.001) {
        const rx = 50 + Math.random() * (canvas.width - 100);
        const ry = 50 + Math.random() * (canvas.height - 100);
        rareItemsOnField.push(new RareItem(rx, ry));
    }

    player.update(dt);
    player.draw(ctx);

    // Update & Draw Explosions
    for (let i = explosions.length - 1; i >= 0; i--) {
        const ex = explosions[i];
        ex.update(dt);
        ex.draw(ctx);
        if (ex.life <= 0) explosions.splice(i, 1);
    }

    // Update & Draw Missiles
    for (let i = missiles.length - 1; i >= 0; i--) {
        const m = missiles[i];
        m.update(dt);
        m.draw(ctx);
        if (m.x < -100 || m.x > canvas.width + 100 || m.y < -100 || m.y > canvas.height + 100) {
            missiles.splice(i, 1);
        }
    }

    // Update & Draw Bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.update(dt);
        b.draw(ctx);
        if (b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) {
            bullets.splice(i, 1);
        }
    }
    
    // Rare Items
    for (let i = rareItemsOnField.length - 1; i >= 0; i--) {
        const item = rareItemsOnField[i];
        item.update(dt);
        item.draw(ctx);
        const dist = Math.hypot(player.x - item.x, player.y - item.y);
        if (dist < player.radius + item.radius) {
            collectedThisRun.add(item.itemData.id);
            showToast(`Found: ${item.itemData.name}! (Score 10k to save)`, item.itemData.icon);
            createExplosionVisual(item.x, item.y, 'gold');
            rareItemsOnField.splice(i, 1);
        }
    }

    // Gems
    for (let i = gems.length - 1; i >= 0; i--) {
        const g = gems[i];
        g.update(dt, player);
        g.draw(ctx);
        const dist = Math.hypot(player.x - g.x, player.y - g.y);
        if (dist < player.radius + g.radius) {
            player.gainXp(g.value);
            gems.splice(i, 1);
        }
    }

    // Enemies
    for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        e.update(dt, player);
        
        // Separation logic
        for (let j = 0; j < enemies.length; j++) {
            if (i === j) continue;
            const other = enemies[j];
            const dx = e.x - other.x;
            const dy = e.y - other.y;
            const dist = Math.hypot(dx, dy);
            const minDist = e.radius + other.radius + 5;
            if (dist > 0 && dist < minDist) {
                const overlap = minDist - dist;
                const pushForce = overlap / dist * 0.5;
                e.x += dx * pushForce;
                e.y += dy * pushForce;
            }
        }
        e.draw(ctx);

        // Player Collision
        const distToPlayer = Math.hypot(player.x - e.x, player.y - e.y);
        if (distToPlayer < player.radius + e.radius) {
            player.takeDamage(e.damage);
            e.x -= (player.x - e.x) * 0.1;
            e.y -= (player.y - e.y) * 0.1;
        }
        
        // Orbiting Blades Collision
        if (player.orbitingBlades > 0) {
            const orbitRadius = 60;
            for (let bIdx = 0; bIdx < player.orbitingBlades; bIdx++) {
                const bAngle = player.bladeRotation + (Math.PI * 2 / player.orbitingBlades) * bIdx;
                const bx = player.x + Math.cos(bAngle) * orbitRadius;
                const by = player.y + Math.sin(bAngle) * orbitRadius;
                const distToBlade = Math.hypot(bx - e.x, by - e.y);
                if (distToBlade < e.radius + 15) { // 15 is approx blade hit radius
                    e.hp -= player.damage * dt * 2; // Continuous damage
                    createExplosionVisual(bx, by, '#00ffff');
                }
            }
        }

        // Bullet Collision
        for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (b.hitEnemies.has(e)) continue;

            const distToBullet = Math.hypot(b.x - e.x, b.y - e.y);
            if (distToBullet < e.radius + b.radius) {
                e.hp -= b.damage;
                b.hitEnemies.add(e);
                createExplosionVisual(b.x, b.y, b.color);
                
                if (b.explosive) {
                    explosions.push(new Explosion(b.x, b.y, 80, b.damage * 1.5));
                }

                b.pierce--;
                if (b.pierce <= 0) {
                    bullets.splice(j, 1);
                }
            }
        }
        
        // Missile Collision
        for (let j = missiles.length - 1; j >= 0; j--) {
            const m = missiles[j];
            const distToMissile = Math.hypot(m.x - e.x, m.y - e.y);
            if (distToMissile < e.radius + m.radius) {
                e.hp -= m.damage;
                createExplosionVisual(m.x, m.y, m.color);
                explosions.push(new Explosion(m.x, m.y, 100, m.damage)); // Missiles always explode
                missiles.splice(j, 1);
            }
        }

        // Check death
        if (e.hp <= 0) {
            createExplosionVisual(e.x, e.y, e.color);
            gems.push(new ExpGem(e.x, e.y, e.xpValue));
            score += e.xpValue * 10;
            enemies.splice(i, 1);
            updateUI();
        }
    }
    
    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update(dt);
        p.draw(ctx);
        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }

    if (gameState === 'PLAYING') {
        requestAnimationFrame(gameLoop);
    }
}

// Event Listeners for UI
startBtn.addEventListener('click', initGame);
restartBtn.addEventListener('click', initGame);
collectionBtn.addEventListener('click', showCollection);
closeCollectionBtn.addEventListener('click', goHome);
leaderboardBtn.addEventListener('click', showLeaderboard);
closeLeaderboardBtn.addEventListener('click', goHome);

resumeBtn.addEventListener('click', togglePause);
pauseRestartBtn.addEventListener('click', initGame);
pauseHomeBtn.addEventListener('click', () => {
    processCollectionOnEnd();
    goHome();
});
gameoverHomeBtn.addEventListener('click', goHome);

saveScoreBtn.addEventListener('click', () => {
    let name = playerNameInput.value.trim() || 'Anonymous';
    
    topScores.push({ name: name, score: score, level: player.level });
    topScores.sort((a, b) => b.score - a.score);
    if (topScores.length > 5) {
        topScores = topScores.slice(0, 5);
    }
    localStorage.setItem('spaceShooterLeaderboard', JSON.stringify(topScores));
    
    showToast("Score Saved!", "🏆");
    nameInputSection.classList.add('hidden');
    document.getElementById('restart-btn').classList.remove('hidden');
    document.getElementById('gameover-home-btn').classList.remove('hidden');
});

// Initial draw
ctx.fillStyle = '#fff';
ctx.font = '20px Orbitron';
ctx.textAlign = 'center';
ctx.fillText('Ready. Press Start Mission.', canvas.width/2, canvas.height/2);
