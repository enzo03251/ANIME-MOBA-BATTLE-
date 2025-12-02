// ===== CANVAS SETUP =====
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const minimapCanvas = document.getElementById('minimapCanvas');
const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;

// ===== DOM CACHE =====
const DOM = {
    level: document.getElementById('level'),
    hpText: document.getElementById('hpText'),
    manaText: document.getElementById('manaText'),
    expText: document.getElementById('expText'),
    hpBar: document.getElementById('hpBar'),
    manaBar: document.getElementById('manaBar'),
    expBar: document.getElementById('expBar'),
    gold: document.getElementById('gold'),
    kills: document.getElementById('kills'),
    wave: document.getElementById('wave'),
    combo: document.getElementById('combo'),
    heroName: document.getElementById('heroName'),
    passiveIndicator: document.getElementById('passiveIndicator'),
    statusEffects: document.getElementById('statusEffects'),
    skillButtons: [
        document.getElementById('skill1'),
        document.getElementById('skill2'),
        document.getElementById('skill3'),
        document.getElementById('skill4')
    ]
};

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    if (minimapCanvas) {
        minimapCanvas.width = 150;
        minimapCanvas.height = 150;
    }
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ===== SCREEN SHAKE =====
let screenShake = { intensity: 0, duration: 0 };

function addScreenShake(intensity, duration) {
    screenShake.intensity = Math.max(screenShake.intensity, intensity);
    screenShake.duration = Math.max(screenShake.duration, duration);
}

// ===== HERO DATA =====
const heroes = {
    sakura: {
        name: 'Sakura', color: '#ff69b4', hp: 100, mana: 50, speed: 3.5, damage: 12,
        passive: 'Cherry Blossom', passiveDesc: 'Projéteis explodem causando 50% de dano em área',
        skills: [
            { name: 'Pétala Veloz', icon: '🌸', cooldown: 800, manaCost: 5, level: 1, maxLevel: 5 },
            { name: 'Explosão Floral', icon: '💮', cooldown: 2500, manaCost: 15, level: 1, maxLevel: 5 },
            { name: 'Jardim Místico', icon: '🌺', cooldown: 4000, manaCost: 20, level: 1, maxLevel: 5 },
            { name: 'Tempestade de Pétalas', icon: '🌸💫', cooldown: 8000, manaCost: 35, level: 1, maxLevel: 5 }
        ]
    },
    ryu: {
        name: 'Ryu', color: '#ff4500', hp: 150, mana: 40, speed: 2.5, damage: 18,
        passive: 'Dragon Fury', passiveDesc: 'A cada 5 kills ganha 10% de dano permanente',
        skills: [
            { name: 'Garra do Dragão', icon: '🐉', cooldown: 1000, manaCost: 8, level: 1, maxLevel: 5 },
            { name: 'Sopro de Fogo', icon: '🔥', cooldown: 3000, manaCost: 18, level: 1, maxLevel: 5 },
            { name: 'Escamas Dracônicas', icon: '🛡️', cooldown: 5000, manaCost: 25, level: 1, maxLevel: 5 },
            { name: 'Fúria do Dragão', icon: '🐲', cooldown: 10000, manaCost: 40, level: 1, maxLevel: 5 }
        ]
    },
    luna: {
        name: 'Luna', color: '#00bfff', hp: 80, mana: 60, speed: 4.5, damage: 10,
        passive: 'Moonlight', passiveDesc: 'Críticos congelam inimigos por 1.5s',
        skills: [
            { name: 'Flecha Lunar', icon: '🌙', cooldown: 600, manaCost: 4, level: 1, maxLevel: 5 },
            { name: 'Chuva de Estrelas', icon: '✨', cooldown: 2000, manaCost: 12, level: 1, maxLevel: 5 },
            { name: 'Eclipse', icon: '🌑', cooldown: 4500, manaCost: 22, level: 1, maxLevel: 5 },
            { name: 'Constelação', icon: '⭐', cooldown: 9000, manaCost: 38, level: 1, maxLevel: 5 }
        ]
    },
    kaito: {
        name: 'Kaito', color: '#ffd700', hp: 90, mana: 55, speed: 4.0, damage: 14,
        passive: 'Lightning Strike', passiveDesc: '15% chance de teleportar atrás do inimigo',
        skills: [
            { name: 'Raio Veloz', icon: '⚡', cooldown: 700, manaCost: 6, level: 1, maxLevel: 5 },
            { name: 'Relâmpago', icon: '🌩️', cooldown: 2800, manaCost: 16, level: 1, maxLevel: 5 },
            { name: 'Tempestade Elétrica', icon: '⛈️', cooldown: 4200, manaCost: 24, level: 1, maxLevel: 5 },
            { name: 'Julgamento Divino', icon: '⚡💫', cooldown: 8500, manaCost: 36, level: 1, maxLevel: 5 }
        ]
    },
    yuki: {
        name: 'Yuki', color: '#9370db', hp: 75, mana: 55, speed: 4.8, damage: 13,
        passive: 'Shadow Step', passiveDesc: '20% chance de esquiva',
        skills: [
            { name: 'Shuriken', icon: '🥷', cooldown: 500, manaCost: 4, level: 1, maxLevel: 5 },
            { name: 'Sombra Mortal', icon: '💀', cooldown: 2200, manaCost: 14, level: 1, maxLevel: 5 },
            { name: 'Clones', icon: '👥', cooldown: 4000, manaCost: 20, level: 1, maxLevel: 5 },
            { name: 'Assassinato', icon: '🗡️', cooldown: 9000, manaCost: 35, level: 1, maxLevel: 5 }
        ]
    },
    hiro: {
        name: 'Hiro', color: '#ffd700', hp: 160, mana: 45, speed: 2.2, damage: 16,
        passive: 'Holy Shield', passiveDesc: 'Regenera escudo a cada 10s',
        skills: [
            { name: 'Golpe Sagrado', icon: '🛡️', cooldown: 900, manaCost: 7, level: 1, maxLevel: 5 },
            { name: 'Luz Divina', icon: '✨', cooldown: 2800, manaCost: 16, level: 1, maxLevel: 5 },
            { name: 'Escudo Sagrado', icon: '🛡️✨', cooldown: 4500, manaCost: 22, level: 1, maxLevel: 5 },
            { name: 'Julgamento', icon: '⚔️', cooldown: 9500, manaCost: 38, level: 1, maxLevel: 5 }
        ]
    },
    mei: {
        name: 'Mei', color: '#00ffff', hp: 95, mana: 65, speed: 3.2, damage: 11,
        passive: 'Frost Aura', passiveDesc: 'Inimigos próximos são desacelerados',
        skills: [
            { name: 'Bola de Gelo', icon: '❄️', cooldown: 750, manaCost: 6, level: 1, maxLevel: 5 },
            { name: 'Nevasca', icon: '🌨️', cooldown: 2600, manaCost: 15, level: 1, maxLevel: 5 },
            { name: 'Muralha de Gelo', icon: '🧊', cooldown: 4300, manaCost: 21, level: 1, maxLevel: 5 },
            { name: 'Era Glacial', icon: '❄️💫', cooldown: 8800, manaCost: 37, level: 1, maxLevel: 5 }
        ]
    },
    ken: {
        name: 'Ken', color: '#dc143c', hp: 120, mana: 50, speed: 3.8, damage: 15,
        passive: 'Blade Master', passiveDesc: 'Ataques em combo causam dano extra',
        skills: [
            { name: 'Corte Rápido', icon: '🗡️', cooldown: 650, manaCost: 5, level: 1, maxLevel: 5 },
            { name: 'Dança das Lâminas', icon: '⚔️', cooldown: 2400, manaCost: 14, level: 1, maxLevel: 5 },
            { name: 'Contra-Ataque', icon: '🛡️⚔️', cooldown: 4100, manaCost: 20, level: 1, maxLevel: 5 },
            { name: 'Mil Cortes', icon: '⚔️💫', cooldown: 8700, manaCost: 36, level: 1, maxLevel: 5 }
        ]
    }
};

// ===== ENEMY TYPES =====
const enemyTypes = {
    normal: { color: '#ff6b6b', speed: 1, hp: 1, size: 1, worth: 1, name: 'Normal' },
    fast: { color: '#00d2d3', speed: 2.8, hp: 0.5, size: 0.8, worth: 1.5, name: 'Rápido' },
    tank: { color: '#a29bfe', speed: 0.6, hp: 3.5, size: 1.5, worth: 2.5, name: 'Tank' },
    shooter: { color: '#fdcb6e', speed: 0.8, hp: 0.8, size: 1, worth: 2.5, name: 'Atirador', shoots: true },
    healer: { color: '#00b894', speed: 0.7, hp: 1.2, size: 1.2, worth: 3, name: 'Curandeiro', heals: true },
    elite: { color: '#e17055', speed: 1.5, hp: 2, size: 1.3, worth: 3.5, name: 'Elite', armor: true },
    necromancer: { color: '#6c5ce7', speed: 0.5, hp: 1.5, size: 1.1, worth: 4, name: 'Necromante', summons: true },
    teleporter: { color: '#00cec9', speed: 2, hp: 0.7, size: 0.9, worth: 3, name: 'Teletransportador', teleports: true },
    berserker: { color: '#d63031', speed: 2.2, hp: 1.8, size: 1.4, worth: 4, name: 'Berserker', enrage: true },
    ghost: { color: '#b2bec3', speed: 1.2, hp: 0.6, size: 1, worth: 3.5, name: 'Fantasma', phase: true }
};

// ===== DIFFICULTY SETTINGS =====
const difficultySettings = {
    easy: { playerHpMult: 1.5, enemyDamageMult: 0.75, goldMult: 1.2, name: 'Fácil' },
    normal: { playerHpMult: 1, enemyDamageMult: 1, goldMult: 1, name: 'Normal' },
    hard: { playerHpMult: 0.75, enemyDamageMult: 1.5, goldMult: 1.3, name: 'Difícil' },
    nightmare: { playerHpMult: 0.5, enemyDamageMult: 2, goldMult: 1.5, name: 'Pesadelo' }
};

// ===== ITEM DROP SYSTEM =====
const itemRarities = {
    common: { color: '#aaa', chance: 0.4, goldBonus: 1.2, name: 'Comum' },
    rare: { color: '#00bfff', chance: 0.3, goldBonus: 1.5, name: 'Raro' },
    epic: { color: '#a855f7', chance: 0.2, goldBonus: 2, name: 'Épico' },
    legendary: { color: '#ffd700', chance: 0.1, goldBonus: 3, name: 'Lendário' }
};

// ===== GAME STATE =====
const game = {
    player: null,
    enemies: [],
    projectiles: [],
    particles: [],
    powerUps: [],
    droppedItems: [],
    damageTexts: [],
    boss: null,
    pet: null,
    kills: 0,
    gold: 0,
    level: 1,
    exp: 0,
    expToLevel: 100,
    running: false,
    paused: false,
    keys: {},
    joystick: { active: false, x: 0, y: 0 },
    wave: 1,
    waveEnemies: 0,
    waveEnemiesKilled: 0,
    waveActive: false,
    waveTimer: 0,
    combo: 0,
    comboTimer: 0,
    maxCombo: 0,
    comboMultiplier: 1,
    skillPoints: 0,
    difficulty: 'normal',
    achievements: {
        kills50: false, kills100: false, kills500: false, kills1000: false,
        level10: false, level20: false, level30: false,
        wave10: false, wave20: false, wave30: false,
        boss1: false, boss5: false, boss10: false,
        gold1000: false, gold5000: false, gold10000: false,
        combo50: false, combo100: false
    },
    stats: { 
        totalKills: 0, bossesKilled: 0, highestWave: 0, 
        highestCombo: 0, totalGold: 0, playTime: 0 
    },
    highScore: {
        hero: '---',
        wave: 0,
        kills: 0,
        difficulty: '---'
    },
    selectedHero: null,
    heroPassiveStacks: 0,
    passiveTimer: 0,
    upgrades: {
        attackDamage: 0, attackSpeed: 0, projectileSpeed: 0,
        health: 0, armor: 0, healthRegen: 0,
        moveSpeed: 0, manaRegen: 0, maxMana: 0,
        vampirism: false, criticalStrike: false, multiShot: false,
        shield: false, hasPet: false
    },
    talents: {
        moreDamage: 0, moreHealth: 0, moreSpeed: 0,
        critChance: 0, expBonus: 0, goldBonus: 0,
        petDamage: 0, comboMaster: false, bossHunter: false, survivor: false
    },
    talentPoints: 0,
    survivorUsed: false
};

// ===== SHOP ITEMS =====
const shopItems = {
    attack: [
        {
            id: 'attackDamage', name: 'Espada Afiada', icon: '⚔️',
            description: '+5 de dano por nível', price: 50, maxLevel: 15,
            effect: () => { game.player.damage += 5; }
        },
        {
            id: 'attackSpeed', name: 'Luvas Rápidas', icon: '🥊',
            description: '-10% cooldown das skills', price: 100, maxLevel: 5,
            effect: () => { 
                game.player.skills.forEach(skill => skill.cooldown *= 0.9); 
            }
        },
        {
            id: 'projectileSpeed', name: 'Vento Veloz', icon: '💨',
            description: '+20% velocidade dos projéteis', price: 75, maxLevel: 5,
            effect: () => { }
        }
    ],
    defense: [
        {
            id: 'health', name: 'Coração Robusto', icon: '❤️',
            description: '+30 HP máximo', price: 60, maxLevel: 15,
            effect: () => { 
                game.player.maxHp += 30; 
                game.player.hp += 30; 
            }
        },
        {
            id: 'armor', name: 'Armadura Pesada', icon: '🛡️',
            description: '-10% de dano recebido', price: 80, maxLevel: 8,
            effect: () => { }
        },
        {
            id: 'healthRegen', name: 'Anel Curativo', icon: '💚',
            description: 'Regenera 0.5 HP/s', price: 120, maxLevel: 10,
            effect: () => { }
        }
    ],
    speed: [
        {
            id: 'moveSpeed', name: 'Botas Leves', icon: '👟',
            description: '+15% velocidade', price: 70, maxLevel: 8,
            effect: () => { game.player.speed *= 1.15; }
        },
        {
            id: 'manaRegen', name: 'Cristal Místico', icon: '🔮',
            description: '+50% regeneração de mana', price: 90, maxLevel: 8,
            effect: () => { }
        },
        {
            id: 'maxMana', name: 'Orbe de Mana', icon: '💙',
            description: '+20 mana máxima', price: 80, maxLevel: 10,
            effect: () => { 
                game.player.maxMana += 20; 
                game.player.mana += 20; 
            }
        }
    ],
    special: [
        {
            id: 'vampirism', name: 'Vampirismo', icon: '🧛',
            description: 'Recupera 15% do dano', price: 250, maxLevel: 1,
            effect: () => { game.upgrades.vampirism = true; }
        },
        {
            id: 'criticalStrike', name: 'Golpe Crítico', icon: '💥',
            description: '20% chance de dano x2', price: 300, maxLevel: 1,
            effect: () => { game.upgrades.criticalStrike = true; }
        },
        {
            id: 'multiShot', name: 'Tiro Múltiplo', icon: '🎯',
            description: 'Skills +2 projéteis', price: 350, maxLevel: 1,
            effect: () => { game.upgrades.multiShot = true; }
        },
        {
            id: 'shield', name: 'Escudo Mágico', icon: '✨',
            description: 'Absorve 50 de dano', price: 200, maxLevel: 1,
            effect: () => { 
                game.upgrades.shield = true; 
                game.player.shield = 50; 
            }
        },
        {
            id: 'hasPet', name: 'Companheiro', icon: '🐱',
            description: 'Pet que atira', price: 400, maxLevel: 1,
            effect: () => { 
                game.upgrades.hasPet = true; 
                game.pet = new Pet(); 
            }
        }
    ]
};

// ===== TALENT TREE =====
const talentTree = {
    moreDamage: { name: 'Força Bruta', icon: '⚔️', desc: '+10% dano', max: 5, cost: 1 },
    moreHealth: { name: 'Vitalidade', icon: '❤️', desc: '+15% HP', max: 5, cost: 1 },
    moreSpeed: { name: 'Agilidade', icon: '⚡', desc: '+10% velocidade', max: 5, cost: 1 },
    critChance: { name: 'Precisão', icon: '🎯', desc: '+5% crítico', max: 5, cost: 1 },
    expBonus: { name: 'Sabedoria', icon: '📚', desc: '+20% XP', max: 3, cost: 2 },
    goldBonus: { name: 'Fortuna', icon: '💰', desc: '+20% Gold', max: 3, cost: 2 },
    petDamage: { name: 'Vínculo', icon: '🐾', desc: '+25% dano pet', max: 5, cost: 1 },
    comboMaster: { name: 'Mestre Combo', icon: '🔥', desc: 'Combo dura +50%', max: 1, cost: 3 },
    bossHunter: { name: 'Caçador Boss', icon: '👹', desc: '+25% vs boss', max: 1, cost: 3 },
    survivor: { name: 'Sobrevivente', icon: '💚', desc: 'Revive 1x', max: 1, cost: 5 }
};

// ===== ACHIEVEMENTS =====
const achievementList = [
    { id: 'kills50', name: 'Iniciante', desc: 'Elimine 50 inimigos', reward: 100, check: () => game.stats.totalKills >= 50 },
    { id: 'kills100', name: 'Veterano', desc: 'Elimine 100 inimigos', reward: 200, check: () => game.stats.totalKills >= 100 },
    { id: 'kills500', name: 'Lenda', desc: 'Elimine 500 inimigos', reward: 500, check: () => game.stats.totalKills >= 500 },
    { id: 'kills1000', name: 'Imortal', desc: 'Elimine 1000 inimigos', reward: 1000, check: () => game.stats.totalKills >= 1000 },
    { id: 'level10', name: 'Ascensão', desc: 'Chegue ao nível 10', reward: 150, check: () => game.level >= 10 },
    { id: 'level20', name: 'Mestre', desc: 'Chegue ao nível 20', reward: 300, check: () => game.level >= 20 },
    { id: 'level30', name: 'Divino', desc: 'Chegue ao nível 30', reward: 600, check: () => game.level >= 30 },
    { id: 'wave10', name: 'Resistente', desc: 'Complete 10 ondas', reward: 200, check: () => game.stats.highestWave >= 10 },
    { id: 'wave20', name: 'Inabalável', desc: 'Complete 20 ondas', reward: 400, check: () => game.stats.highestWave >= 20 },
    { id: 'wave30', name: 'Eterno', desc: 'Complete 30 ondas', reward: 800, check: () => game.stats.highestWave >= 30 },
    { id: 'boss1', name: 'Exterminador', desc: 'Derrote 1 boss', reward: 250, check: () => game.stats.bossesKilled >= 1 },
    { id: 'boss5', name: 'Titã', desc: 'Derrote 5 bosses', reward: 500, check: () => game.stats.bossesKilled >= 5 },
    { id: 'boss10', name: 'Matador de Deuses', desc: 'Derrote 10 bosses', reward: 1000, check: () => game.stats.bossesKilled >= 10 },
    { id: 'gold1000', name: 'Rico', desc: 'Colete 1000 gold', reward: 0, check: () => game.stats.totalGold >= 1000 },
    { id: 'gold5000', name: 'Milionário', desc: 'Colete 5000 gold', reward: 0, check: () => game.stats.totalGold >= 5000 },
    { id: 'gold10000', name: 'Imperador', desc: 'Colete 10000 gold', reward: 0, check: () => game.stats.totalGold >= 10000 },
    { id: 'combo50', name: 'Combo Master', desc: 'Faça combo de 50', reward: 300, check: () => game.stats.highestCombo >= 50 },
    { id: 'combo100', name: 'Combo Divino', desc: 'Faça combo de 100', reward: 600, check: () => game.stats.highestCombo >= 100 }
];

// ===== OBJECT POOLING =====
const objectPools = {
    particles: [],
    projectiles: []
};

// ===== CLASSES =====
class Player {
    constructor(heroId) {
        const hero = heroes[heroId];
        const diffSettings = difficultySettings[game.difficulty];
        
        this.heroId = heroId;
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.size = 20;
        this.speed = hero.speed * (1 + game.talents.moreSpeed * 0.1);
        this.hp = hero.hp * diffSettings.playerHpMult * (1 + game.talents.moreHealth * 0.15);
        this.maxHp = this.hp;
        this.mana = hero.mana;
        this.maxMana = hero.mana;
        this.color = hero.color;
        this.damage = hero.damage * (1 + game.talents.moreDamage * 0.1);
        this.angle = 0;
        this.shield = 0;
        this.invulnerable = 0;
        this.skills = JSON.parse(JSON.stringify(hero.skills));
        this.skills.forEach(skill => { skill.lastUsed = 0; });
        this.trail = [];
        this.glowPhase = 0;
        this.statusEffects = [];
        this.counterAttack = false;
        this.reflectDamage = false;
    }

    update() {
        if (this.invulnerable > 0) this.invulnerable--;
        
        // Update status effects
        this.statusEffects = this.statusEffects.filter(effect => {
            effect.duration--;
            if (effect.type === 'burn' && effect.duration % 30 === 0) {
                this.takeDamage(5);
                showFloatingText(this.x, this.y - 30, '-5', '#ff4500', 14);
            }
            return effect.duration > 0;
        });
        
        let dx = 0, dy = 0;
        if (game.keys['w'] || game.keys['W'] || game.keys['ArrowUp']) dy -= 1;
        if (game.keys['s'] || game.keys['S'] || game.keys['ArrowDown']) dy += 1;
        if (game.keys['a'] || game.keys['A'] || game.keys['ArrowLeft']) dx -= 1;
        if (game.keys['d'] || game.keys['D'] || game.keys['ArrowRight']) dx += 1;
        if (game.joystick.active) {
            dx = game.joystick.x;
            dy = game.joystick.y;
        }
        
        if (dx !== 0 && dy !== 0) {
            dx *= 0.707;
            dy *= 0.707;
        }
        
        this.x += dx * this.speed;
        this.y += dy * this.speed;
        this.x = Math.max(this.size, Math.min(canvas.width - this.size, this.x));
        this.y = Math.max(this.size, Math.min(canvas.height - this.size, this.y));
        
        if (dx !== 0 || dy !== 0) {
            this.angle = Math.atan2(dy, dx);
            // Trail effect (reduced frequency)
            if (game.running && Math.random() < 0.15) {
                this.trail.push({ x: this.x, y: this.y, life: 15, color: this.color });
            }
        }
        
        this.trail = this.trail.filter(t => {
            t.life--;
            return t.life > 0;
        });
        
        // Mana regen
        const manaRegen = 0.1 * (1 + game.upgrades.manaRegen * 0.5);
        if (this.mana < this.maxMana) {
            this.mana = Math.min(this.maxMana, this.mana + manaRegen);
        }
        
        // HP regen
        if (game.upgrades.healthRegen > 0) {
            const hpRegen = game.upgrades.healthRegen * 0.5 / 60;
            if (this.hp < this.maxHp) {
                this.hp = Math.min(this.maxHp, this.hp + hpRegen);
            }
        }
        
        // Hiro passive - Holy Shield
        if (this.heroId === 'hiro') {
            game.passiveTimer++;
            if (game.passiveTimer >= 600) { // 10 seconds
                game.passiveTimer = 0;
                this.shield = Math.min(this.shield + 30, 100);
                showFloatingText(this.x, this.y, '+ESCUDO', '#ffd700', 18);
            }
        }
        
        // Mei passive - Frost Aura
        if (this.heroId === 'mei') {
            game.enemies.forEach(e => {
                const dist = Math.hypot(e.x - this.x, e.y - this.y);
                if (dist < 100) {
                    e.speed = Math.max(e.speed * 0.98, enemyTypes[e.type].speed * 0.5);
                }
            });
        }
        
        this.glowPhase += 0.1;
    }

    draw() {
        ctx.save();
        
        // Draw trail
        this.trail.forEach(t => {
            ctx.globalAlpha = t.life / 15 * 0.4;
            ctx.fillStyle = t.color;
            ctx.beginPath();
            ctx.arc(t.x, t.y, this.size * 0.6, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        
        ctx.translate(this.x, this.y);
        
        if (this.invulnerable > 0 && Math.floor(this.invulnerable / 5) % 2 === 0) {
            ctx.globalAlpha = 0.5;
        }
        
        ctx.rotate(this.angle);
        
        // Glow effect
        const glowSize = this.size + Math.sin(this.glowPhase) * 2;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        
        // Shield
        if (this.shield > 0) {
            ctx.strokeStyle = 'rgba(100, 200, 255, 0.7)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, this.size + 6, 0, Math.PI * 2);
            ctx.stroke();
        }
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, glowSize, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 0;
        
        // Eyes
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-6, -5, 3, 0, Math.PI * 2);
        ctx.arc(6, -5, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Weapon
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(this.size, 0);
        ctx.lineTo(this.size + 12, 0);
        ctx.stroke();
        
        ctx.restore();
        
        // Bars
        this.drawBar(this.x, this.y - this.size - 10, this.hp / this.maxHp, '#e74c3c');
        if (this.shield > 0) {
            this.drawBar(this.x, this.y - this.size - 15, this.shield / 100, '#00bfff');
        }
    }

    drawBar(x, y, percent, color) {
        const width = 40, height = 4;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(x - width / 2, y, width, height);
        ctx.fillStyle = color;
        ctx.fillRect(x - width / 2, y, width * percent, height);
    }

    takeDamage(amount) {
        if (this.invulnerable > 0) return;
        
        // Yuki passive - Shadow Step (dodge)
        if (this.heroId === 'yuki' && Math.random() < 0.2) {
            showFloatingText(this.x, this.y, 'ESQUIVA!', '#9370db', 20);
            return;
        }
        
        // Hiro passive - Reflect damage
        if (this.reflectDamage) {
            // Find nearest enemy and damage it
            let nearest = null, nearestDist = Infinity;
            game.enemies.forEach(e => {
                const dist = Math.hypot(e.x - this.x, e.y - this.y);
                if (dist < nearestDist) {
                    nearestDist = dist;
                    nearest = e;
                }
            });
            
            if (nearest && nearestDist < 200) {
                const reflectDamage = amount * 1.5;
                if (nearest.takeDamage(reflectDamage)) {
                    game.enemies.splice(game.enemies.indexOf(nearest), 1);
                    killEnemy(nearest);
                }
                showFloatingText(nearest.x, nearest.y, `REFLETIDO! -${Math.floor(reflectDamage)}`, '#ffd700', 20);
                
                // Visual effect
                for (let i = 0; i < 10; i++) {
                    game.particles.push(new Particle(nearest.x, nearest.y, '#ffd700'));
                }
            }
        }
        
        if (game.upgrades.armor > 0) {
            amount *= Math.pow(0.9, game.upgrades.armor);
        }
        
        if (this.shield > 0) {
            if (this.shield >= amount) {
                this.shield -= amount;
                amount = 0;
            } else {
                amount -= this.shield;
                this.shield = 0;
            }
        }
        
        this.hp -= amount;
        addScreenShake(3, 10);
        
        if (this.hp <= 0) {
            if (game.talents.survivor && !game.survivorUsed) {
                this.hp = this.maxHp * 0.5;
                this.invulnerable = 180;
                game.survivorUsed = true;
                showFloatingText(this.x, this.y, 'REVIVIDO!', '#00ff00', 30);
                addScreenShake(10, 30);
                // Explosion effect
                for (let i = 0; i < 50; i++) {
                    game.particles.push(new Particle(this.x, this.y, '#00ff00', Math.random() * 8 + 4));
                }
            } else {
                this.hp = 0;
                gameOver();
            }
        }
        
        updateUI();
    }

    addStatusEffect(type, duration) {
        const existing = this.statusEffects.find(e => e.type === type);
        if (existing) {
            existing.duration = duration;
        } else {
            this.statusEffects.push({ type, duration });
        }
    }
}

class Enemy {
    constructor(type = 'normal', isBoss = false) {
        const side = Math.floor(Math.random() * 4);
        if (side === 0) {
            this.x = Math.random() * canvas.width;
            this.y = -30;
        } else if (side === 1) {
            this.x = canvas.width + 30;
            this.y = Math.random() * canvas.height;
        } else if (side === 2) {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 30;
        } else {
            this.x = -30;
            this.y = Math.random() * canvas.height;
        }
        
        const eType = enemyTypes[type];
        const diffSettings = difficultySettings[game.difficulty];
        this.type = type;
        this.isBoss = isBoss;
        
        const sizeMultiplier = isBoss ? 3 : 1;
        const hpMultiplier = isBoss ? 10 : 1;
        
        this.size = (15 + Math.random() * 10) * eType.size * sizeMultiplier;
        this.speed = eType.speed * (isBoss ? 0.7 : 1);
        this.hp = (20 + game.wave * 10) * eType.hp * hpMultiplier;
        this.maxHp = this.hp;
        this.color = isBoss ? '#8e44ad' : eType.color;
        this.damage = (5 + game.wave * 2) * (isBoss ? 2 : 1) * diffSettings.enemyDamageMult;
        this.worth = Math.floor((10 + this.size) * eType.worth * (isBoss ? 5 : 1) * diffSettings.goldMult);
        
        this.shootTimer = 0;
        this.healTimer = 0;
        this.summonTimer = 0;
        this.teleportTimer = 0;
        this.frozen = 0;
        this.phasing = false;
        this.phaseTimer = 0;
        this.enraged = false;
        this.glowPhase = Math.random() * Math.PI * 2;
    }

    update() {
        if (this.frozen > 0) {
            this.frozen--;
            return;
        }
        
        this.glowPhase += 0.05;
        
        const dx = game.player.x - this.x;
        const dy = game.player.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 0) {
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }
        
        // Collision with player
        if (dist < this.size + game.player.size) {
            game.player.takeDamage(this.damage * 0.1);
        }
        
        // Special abilities
        if (enemyTypes[this.type]?.shoots) {
            this.shootTimer++;
            if (this.shootTimer > 120) {
                this.shootTimer = 0;
                const angle = Math.atan2(dy, dx);
                game.projectiles.push(new EnemyProjectile(this.x, this.y, angle, 3, this.damage));
            }
        }
        
        if (enemyTypes[this.type]?.heals) {
            this.healTimer++;
            if (this.healTimer > 180) {
                this.healTimer = 0;
                game.enemies.forEach(e => {
                    if (e !== this && e.hp < e.maxHp) {
                        const healDist = Math.hypot(e.x - this.x, e.y - this.y);
                        if (healDist < 100) {
                            e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.1);
                            showFloatingText(e.x, e.y, '+HP', '#00ff00', 16);
                        }
                    }
                });
            }
        }
        
        if (enemyTypes[this.type]?.summons) {
            this.summonTimer++;
            if (this.summonTimer > 300 && game.enemies.length < 50) {
                this.summonTimer = 0;
                game.enemies.push(new Enemy('normal'));
                showFloatingText(this.x, this.y, 'SUMMON!', '#6c5ce7', 16);
            }
        }
        
        if (enemyTypes[this.type]?.teleports) {
            this.teleportTimer++;
            if (this.teleportTimer > 180) {
                this.teleportTimer = 0;
                if (Math.random() < 0.5) {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                    for (let i = 0; i < 8; i++) {
                        game.particles.push(new Particle(this.x, this.y, this.color));
                    }
                }
            }
        }
        
        if (enemyTypes[this.type]?.enrage && !this.enraged && this.hp < this.maxHp * 0.5) {
            this.enraged = true;
            this.speed *= 1.5;
            this.damage *= 1.3;
            this.color = '#ff0000';
            showFloatingText(this.x, this.y, 'ENRAGE!', '#ff0000', 20);
        }
        
        if (enemyTypes[this.type]?.phase) {
            this.phaseTimer++;
            if (this.phaseTimer > 120) {
                this.phaseTimer = 0;
                this.phasing = !this.phasing;
            }
        }
    }

    draw() {
        const prevAlpha = ctx.globalAlpha;
        if (this.phasing) {
            ctx.globalAlpha = 0.3;
        }
        
        if (this.frozen > 0) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00bfff';
        }
        
        // Glow effect for bosses
        if (this.isBoss) {
            const glowSize = this.size + Math.sin(this.glowPhase) * 4;
            ctx.shadowBlur = 20;
            ctx.shadowColor = this.color;
            ctx.fillStyle = this.color;
            ctx.globalAlpha = 0.3 * prevAlpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, glowSize, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = prevAlpha;
        }
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        if (this.isBoss) {
            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
        
        // Eyes
        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(this.x - this.size * 0.3, this.y - this.size * 0.2, this.size * 0.1, 0, Math.PI * 2);
        ctx.arc(this.x + this.size * 0.3, this.y - this.size * 0.2, this.size * 0.1, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        
        this.drawBar(this.x, this.y - this.size - 8, this.hp / this.maxHp);
    }

    drawBar(x, y, percent) {
        const width = this.size * 1.5, height = 4;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(x - width / 2, y, width, height);
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(x - width / 2, y, width * percent, height);
    }

    takeDamage(amount) {
        if (this.phasing && Math.random() < 0.5) {
            showFloatingText(this.x, this.y, 'MISS', '#ffffff', 16);
            return false;
        }
        
        if (enemyTypes[this.type]?.armor) {
            amount *= 0.7;
        }
        
        this.hp -= amount;
        return this.hp <= 0;
    }
}

class Boss extends Enemy {
    constructor() {
        super('normal', true);
        this.phase = 1;
        this.attackPattern = 0;
        this.attackTimer = 0;
    }

    update() {
        super.update();
        this.attackTimer++;
        
        if (this.attackTimer > 180) {
            this.attackTimer = 0;
            this.attackPattern = Math.floor(Math.random() * 4);
            
            if (this.attackPattern === 0) {
                // Circular pattern
                for (let i = 0; i < 16; i++) {
                    const angle = (Math.PI * 2 / 16) * i;
                    game.projectiles.push(new EnemyProjectile(this.x, this.y, angle, 4, this.damage));
                }
            } else if (this.attackPattern === 1) {
                // Aimed burst
                const angle = Math.atan2(game.player.y - this.y, game.player.x - this.x);
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => {
                        if (game.running) {
                            game.projectiles.push(new EnemyProjectile(this.x, this.y, angle + (Math.random() - 0.5) * 0.3, 5, this.damage));
                        }
                    }, i * 100);
                }
            } else if (this.attackPattern === 2) {
                // Summon minions
                for (let i = 0; i < 3; i++) {
                    if (game.enemies.length < 30) {
                        game.enemies.push(new Enemy('fast'));
                    }
                }
            } else {
                // Spiral
                for (let i = 0; i < 8; i++) {
                    setTimeout(() => {
                        if (game.running) {
                            const spiralAngle = (Date.now() / 200) + i;
                            game.projectiles.push(new EnemyProjectile(this.x, this.y, spiralAngle, 3, this.damage));
                        }
                    }, i * 50);
                }
            }
        }
        
        if (this.hp < this.maxHp * 0.5 && this.phase === 1) {
            this.phase = 2;
            this.speed *= 1.5;
            this.color = '#e74c3c';
            showFloatingText(this.x, this.y, 'RAGE MODE!', '#ff0000', 40);
            addScreenShake(15, 40);
        }
        
        if (this.hp < this.maxHp * 0.25 && this.phase === 2) {
            this.phase = 3;
            this.speed *= 1.3;
            this.color = '#8e44ad';
            showFloatingText(this.x, this.y, 'FINAL FORM!', '#8e44ad', 40);
            addScreenShake(20, 50);
        }
    }
}

class EnemyProjectile {
    constructor(x, y, angle, speed, damage) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = speed;
        this.damage = damage;
        this.size = 6;
        this.color = '#ff0000';
        this.life = 120;
        this.trail = [];
    }

    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.life--;
        
        if (Math.random() < 0.3) {
            this.trail.push({ x: this.x, y: this.y, life: 8 });
        }
        this.trail = this.trail.filter(t => {
            t.life--;
            return t.life > 0;
        });
        
        const dx = this.x - game.player.x;
        const dy = this.y - game.player.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < this.size + game.player.size) {
            game.player.takeDamage(this.damage);
            return true;
        }
        
        return this.life <= 0 || this.x < -50 || this.x > canvas.width + 50 || 
               this.y < -50 || this.y > canvas.height + 50;
    }

    draw() {
        // Trail
        this.trail.forEach(t => {
            ctx.globalAlpha = t.life / 8 * 0.4;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(t.x, t.y, this.size * 0.6, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

class Pet {
    constructor() {
        this.size = 12;
        this.angle = 0;
        this.shootTimer = 0;
        this.orbitAngle = 0;
        this.x = game.player.x;
        this.y = game.player.y;
    }

    update() {
        this.orbitAngle += 0.05;
        this.x = game.player.x + Math.cos(this.orbitAngle) * 40;
        this.y = game.player.y + Math.sin(this.orbitAngle) * 40;
        
        let closest = null, closestDist = Infinity;
        for (let i = 0; i < game.enemies.length; i++) {
            const e = game.enemies[i];
            const dist = Math.hypot(e.x - this.x, e.y - this.y);
            if (dist < closestDist) {
                closestDist = dist;
                closest = e;
            }
        }
        
        if (closest) {
            this.angle = Math.atan2(closest.y - this.y, closest.x - this.x);
            this.shootTimer++;
            if (this.shootTimer > 60) {
                this.shootTimer = 0;
                const damage = (game.player.damage * 0.5) * (1 + game.talents.petDamage * 0.25);
                game.projectiles.push(new Projectile(this.x, this.y, this.angle, 6, damage, '#ff1493'));
            }
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff1493';
        
        ctx.fillStyle = '#ff1493';
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 0;
        
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(-4, -3, 2, 0, Math.PI * 2);
        ctx.arc(4, -3, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class Projectile {
    constructor(x, y, angle, speed, damage, color = '#ffff00') {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = speed;
        this.damage = damage;
        this.size = 5;
        this.color = color;
        this.life = 100;
        this.trail = [];
    }

    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.life--;
        
        if (Math.random() < 0.4) {
            this.trail.push({ x: this.x, y: this.y, life: 12 });
        }
        this.trail = this.trail.filter(t => {
            t.life--;
            return t.life > 0;
        });
        
        return this.life <= 0 || this.x < -50 || this.x > canvas.width + 50 || 
               this.y < -50 || this.y > canvas.height + 50;
    }

    draw() {
        // Enhanced trail
        this.trail.forEach(t => {
            ctx.globalAlpha = t.life / 12 * 0.5;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(t.x, t.y, this.size * 0.7, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - Math.cos(this.angle) * 8, this.y - Math.sin(this.angle) * 8);
        ctx.stroke();
        
        ctx.shadowBlur = 0;
    }
}

class Particle {
    constructor(x, y, color, size = null) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 4;
        this.vy = (Math.random() - 0.5) * 4;
        this.size = size || (Math.random() * 4 + 2);
        this.color = color;
        this.life = 25;
        this.maxLife = 25;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
        this.size *= 0.96;
        return this.life <= 0;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life / this.maxLife;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }
}

class PowerUp {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.size = 10;
        this.life = 600;
        this.bobOffset = Math.random() * Math.PI * 2;
        
        const types = {
            hp: { color: '#e74c3c', icon: '❤️' },
            mana: { color: '#3498db', icon: '💙' },
            xp: { color: '#f39c12', icon: '⭐' },
            shield: { color: '#00bfff', icon: '✨' },
            damage: { color: '#ff4500', icon: '⚔️' }
        };
        
        this.color = types[type].color;
        this.icon = types[type].icon;
    }

    update() {
        this.life--;
        
        const dx = game.player.x - this.x;
        const dy = game.player.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 50) {
            this.x += (dx / dist) * 2;
            this.y += (dy / dist) * 2;
        }
        
        if (dist < this.size + game.player.size) {
            this.collect();
            return true;
        }
        
        return this.life <= 0;
    }

    collect() {
        switch (this.type) {
            case 'hp':
                game.player.hp = Math.min(game.player.maxHp, game.player.hp + game.player.maxHp * 0.3);
                showFloatingText(this.x, this.y, '+HP', '#e74c3c', 20);
                break;
            case 'mana':
                game.player.mana = Math.min(game.player.maxMana, game.player.mana + game.player.maxMana * 0.5);
                showFloatingText(this.x, this.y, '+MANA', '#3498db', 20);
                break;
            case 'xp':
                game.exp += 50;
                showFloatingText(this.x, this.y, '+50 XP', '#f39c12', 20);
                checkLevelUp();
                break;
            case 'shield':
                if (game.upgrades.shield) game.player.shield = 50;
                showFloatingText(this.x, this.y, '+ESCUDO', '#00bfff', 20);
                break;
            case 'damage':
                game.player.damage += 2;
                showFloatingText(this.x, this.y, '+DANO', '#ff4500', 20);
                break;
        }
    }

    draw() {
        const bob = Math.sin(Date.now() / 200 + this.bobOffset) * 4;
        
        ctx.globalAlpha = 0.3;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y + bob, this.size + 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        
        ctx.font = `${this.size * 2}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.icon, this.x, this.y + bob);
    }
}

class DroppedItem {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 15;
        this.life = 900;
        this.bobOffset = Math.random() * Math.PI * 2;
        
        const rand = Math.random();
        if (rand < 0.1) {
            this.rarity = 'legendary';
        } else if (rand < 0.3) {
            this.rarity = 'epic';
        } else if (rand < 0.6) {
            this.rarity = 'rare';
        } else {
            this.rarity = 'common';
        }
        
        const rarityData = itemRarities[this.rarity];
        this.color = rarityData.color;
        this.goldBonus = rarityData.goldBonus;
        this.icon = ['💎', '⚡', '🔮', '✨'][Math.floor(Math.random() * 4)];
    }

    update() {
        this.life--;
        
        const dx = game.player.x - this.x;
        const dy = game.player.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 60) {
            this.x += (dx / dist) * 3;
            this.y += (dy / dist) * 3;
        }
        
        if (dist < this.size + game.player.size) {
            this.collect();
            return true;
        }
        
        return this.life <= 0;
    }

    collect() {
        const baseGold = 20 + game.wave * 5;
        const goldEarned = Math.floor(baseGold * this.goldBonus);
        game.gold += goldEarned;
        game.stats.totalGold += goldEarned;
        
        const rarityData = itemRarities[this.rarity];
        showFloatingText(this.x, this.y, `+${goldEarned} 💰`, this.color, 22);
        showFloatingText(this.x, this.y - 20, rarityData.name, this.color, 16);
        
        for (let i = 0; i < 12; i++) {
            game.particles.push(new Particle(this.x, this.y, this.color, Math.random() * 3 + 2));
        }
        
        addScreenShake(2, 10);
    }

    draw() {
        const bob = Math.sin(Date.now() / 150 + this.bobOffset) * 6;
        const pulse = Math.sin(Date.now() / 200 + this.bobOffset) * 0.2 + 1;
        
        ctx.globalAlpha = 0.4;
        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y + bob, (this.size + 8) * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        
        ctx.font = `${this.size * 2.2}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        ctx.fillText(this.icon, this.x, this.y + bob);
        ctx.shadowBlur = 0;
        
        ctx.fillStyle = this.color;
        ctx.font = 'bold 10px Arial';
        ctx.fillText(itemRarities[this.rarity].name[0], this.x, this.y + bob + this.size + 8);
    }
}

class DamageText {
    constructor(x, y, text, color, size) {
        this.x = x + (Math.random() - 0.5) * 20;
        this.y = y;
        this.text = text;
        this.color = color;
        this.size = size;
        this.life = 50;
        this.vy = -2;
    }

    update() {
        this.y += this.vy;
        this.life--;
        return this.life <= 0;
    }

    draw() {
        ctx.font = `bold ${this.size}px Arial`;
        ctx.fillStyle = this.color;
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.textAlign = 'center';
        ctx.globalAlpha = this.life / 50;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.strokeText(this.text, this.x, this.y);
        ctx.fillText(this.text, this.x, this.y);
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }
}

function showFloatingText(x, y, text, color, size) {
    if (game.damageTexts.length < 50) { // Limit floating texts
        game.damageTexts.push(new DamageText(x, y, text, color, size));
    }
}

// ===== SKILL SYSTEM =====
function useSkill(index) {
    const skill = game.player.skills[index];
    const now = Date.now();
    
    if (now - skill.lastUsed < skill.cooldown) return;
    if (game.player.mana < skill.manaCost) return;
    
    skill.lastUsed = now;
    game.player.mana -= skill.manaCost;
    
    const speedBonus = 1 + (game.upgrades.projectileSpeed * 0.2);
    const extraProj = game.upgrades.multiShot ? 2 : 0;
    const skillLevel = skill.level;
    
    // SAKURA SKILLS
    if (game.selectedHero === 'sakura') {
        switch (index) {
            case 0: // Pétala Veloz
                const count1 = 3 + extraProj + Math.floor(skillLevel / 2);
                for (let i = 0; i < count1; i++) {
                    const angle = game.player.angle + (i - Math.floor(count1 / 2)) * 0.2;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle, 
                        (9 + skillLevel) * speedBonus, game.player.damage + 5 * skillLevel, '#ff69b4'
                    ));
                }
                break;
            case 1: // Explosão Floral
                game.projectiles.push(new Projectile(
                    game.player.x, game.player.y, game.player.angle,
                    (7 + skillLevel * 0.5) * speedBonus, game.player.damage + 25 + skillLevel * 5, '#ff1493'
                ));
                addScreenShake(5, 15);
                break;
            case 2: // Jardim Místico
                const count2 = 12 + extraProj + skillLevel * 2;
                for (let i = 0; i < count2; i++) {
                    const angle = (Math.PI * 2 / count2) * i;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (8 + skillLevel * 0.5) * speedBonus, game.player.damage + 15 + skillLevel * 3, '#ff69b4'
                    ));
                }
                addScreenShake(8, 20);
                break;
            case 3: // Tempestade de Pétalas
                const count3 = 24 + (extraProj * 2) + skillLevel * 3;
                for (let i = 0; i < count3; i++) {
                    const angle = (Math.PI * 2 / count3) * i;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (10 + skillLevel) * speedBonus, game.player.damage + 35 + skillLevel * 7, '#ff1493'
                    ));
                }
                addScreenShake(12, 30);
                break;
        }
    }
    
    // RYU SKILLS
    else if (game.selectedHero === 'ryu') {
        switch (index) {
            case 0: // Garra do Dragão
                const count1 = 5 + extraProj + Math.floor(skillLevel / 2);
                for (let i = 0; i < count1; i++) {
                    const angle = game.player.angle + (i - Math.floor(count1 / 2)) * 0.15;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (8 + skillLevel * 0.5) * speedBonus, game.player.damage + 8 + skillLevel * 2, '#ff4500'
                    ));
                }
                break;
            case 1: // Sopro de Fogo
                const fireCount = 3 + Math.floor(skillLevel / 2);
                for (let i = 0; i < fireCount; i++) {
                    setTimeout(() => {
                        if (game.running) {
                            game.projectiles.push(new Projectile(
                                game.player.x, game.player.y, game.player.angle + (Math.random() - 0.5) * 0.2,
                                (6 + skillLevel * 0.3) * speedBonus, game.player.damage + 30 + skillLevel * 6, '#ff6600'
                            ));
                        }
                    }, i * 100);
                }
                addScreenShake(6, 20);
                break;
            case 2: // Escamas Dracônicas
                game.player.shield += 100 + skillLevel * 20;
                game.player.invulnerable = 60 + skillLevel * 10;
                showFloatingText(game.player.x, game.player.y, 'PROTEÇÃO!', '#ffd700', 25);
                for (let i = 0; i < 20; i++) {
                    game.particles.push(new Particle(game.player.x, game.player.y, '#ffd700', Math.random() * 5 + 3));
                }
                break;
            case 3: // Fúria do Dragão
                const count3 = 32 + (extraProj * 2) + skillLevel * 4;
                for (let i = 0; i < count3; i++) {
                    const angle = (Math.PI * 2 / count3) * i;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (12 + skillLevel) * speedBonus, game.player.damage + 40 + skillLevel * 8, '#ff0000'
                    ));
                }
                game.player.damage += 10 + skillLevel * 2;
                addScreenShake(15, 40);
                break;
        }
    }
    
    // LUNA SKILLS
    else if (game.selectedHero === 'luna') {
        switch (index) {
            case 0: // Flecha Lunar
                const count1 = 1 + extraProj + Math.floor(skillLevel / 3);
                for (let i = 0; i < count1; i++) {
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, 
                        game.player.angle + (i - Math.floor(count1 / 2)) * 0.1,
                        (12 + skillLevel) * speedBonus, game.player.damage + 6 + skillLevel * 2, '#00bfff'
                    ));
                }
                break;
            case 1: // Chuva de Estrelas
                const starCount = 8 + extraProj + skillLevel * 2;
                for (let i = 0; i < starCount; i++) {
                    setTimeout(() => {
                        if (game.running) {
                            const angle = game.player.angle + (Math.random() - 0.5) * 0.5;
                            game.projectiles.push(new Projectile(
                                game.player.x, game.player.y, angle,
                                (10 + skillLevel * 0.5) * speedBonus, game.player.damage + 12 + skillLevel * 3, '#ffff00'
                            ));
                        }
                    }, i * 80);
                }
                addScreenShake(7, 25);
                break;
            case 2: // Eclipse
                game.enemies.forEach(e => {
                    const dist = Math.hypot(e.x - game.player.x, e.y - game.player.y);
                    const range = 150 + skillLevel * 20;
                    if (dist < range) {
                        e.frozen = 90 + skillLevel * 15;
                        e.takeDamage(game.player.damage + 20 + skillLevel * 5);
                        for (let i = 0; i < 5; i++) {
                            game.particles.push(new Particle(e.x, e.y, '#00bfff'));
                        }
                    }
                });
                showFloatingText(game.player.x, game.player.y, 'ECLIPSE!', '#000080', 30);
                addScreenShake(10, 30);
                break;
            case 3: // Constelação
                const waves = 3 + Math.floor(skillLevel / 2);
                for (let wave = 0; wave < waves; wave++) {
                    setTimeout(() => {
                        if (game.running) {
                            const count = 16 + skillLevel * 2;
                            for (let i = 0; i < count; i++) {
                                const angle = (Math.PI * 2 / count) * i + wave * 0.3;
                                game.projectiles.push(new Projectile(
                                    game.player.x, game.player.y, angle,
                                    (8 + skillLevel * 0.5) * speedBonus, game.player.damage + 25 + skillLevel * 5, '#00ffff'
                                ));
                            }
                        }
                    }, wave * 200);
                }
                addScreenShake(12, 35);
                break;
        }
    }
    
    // KAITO SKILLS
    else if (game.selectedHero === 'kaito') {
        switch (index) {
            case 0: // Raio Veloz
                const count1 = 3 + extraProj + Math.floor(skillLevel / 2);
                for (let i = 0; i < count1; i++) {
                    const angle = game.player.angle + (i - Math.floor(count1 / 2)) * 0.25;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (15 + skillLevel) * speedBonus, game.player.damage + 7 + skillLevel * 2, '#ffff00'
                    ));
                }
                break;
            case 1: // Relâmpago
                const lightningRange = 200 + skillLevel * 30;
                game.enemies.forEach(e => {
                    const dist = Math.hypot(e.x - game.player.x, e.y - game.player.y);
                    if (dist < lightningRange) {
                        const damage = game.player.damage + 25 + skillLevel * 5;
                        if (e.takeDamage(damage)) {
                            killEnemy(e);
                        }
                        showFloatingText(e.x, e.y, Math.floor(damage), '#ffff00', 18);
                        for (let i = 0; i < 5; i++) {
                            game.particles.push(new Particle(e.x, e.y, '#ffff00'));
                        }
                    }
                });
                showFloatingText(game.player.x, game.player.y, 'RELÂMPAGO!', '#ffff00', 30);
                addScreenShake(8, 25);
                break;
            case 2: // Tempestade Elétrica
                const stormCount = 10 + skillLevel * 2;
                for (let i = 0; i < stormCount; i++) {
                    setTimeout(() => {
                        if (game.running && game.enemies.length > 0) {
                            const target = game.enemies[Math.floor(Math.random() * game.enemies.length)];
                            const angle = Math.atan2(target.y - game.player.y, target.x - game.player.x);
                            game.projectiles.push(new Projectile(
                                game.player.x, game.player.y, angle,
                                (12 + skillLevel) * speedBonus, game.player.damage + 18 + skillLevel * 4, '#ffd700'
                            ));
                        }
                    }, i * 100);
                }
                addScreenShake(10, 30);
                break;
            case 3: // Julgamento Divino
                game.player.x = canvas.width / 2;
                game.player.y = canvas.height / 2;
                const count3 = 48 + (extraProj * 3) + skillLevel * 6;
                for (let i = 0; i < count3; i++) {
                    const angle = (Math.PI * 2 / count3) * i;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (14 + skillLevel) * speedBonus, game.player.damage + 45 + skillLevel * 9, '#ffff00'
                    ));
                }
                game.player.invulnerable = 90 + skillLevel * 15;
                addScreenShake(20, 50);
                for (let i = 0; i < 30; i++) {
                    game.particles.push(new Particle(game.player.x, game.player.y, '#ffff00', Math.random() * 6 + 4));
                }
                break;
        }
    }
    
    // YUKI SKILLS
    else if (game.selectedHero === 'yuki') {
        switch (index) {
            case 0: // Shuriken
                const count1 = 4 + extraProj + Math.floor(skillLevel / 2);
                for (let i = 0; i < count1; i++) {
                    const angle = game.player.angle + (i - Math.floor(count1 / 2)) * 0.2;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (16 + skillLevel) * speedBonus, game.player.damage + 6 + skillLevel * 2, '#9370db'
                    ));
                }
                break;
            case 1: // Sombra Mortal
                // Teleport behind nearest enemy
                let nearest = null, nearestDist = Infinity;
                game.enemies.forEach(e => {
                    const dist = Math.hypot(e.x - game.player.x, e.y - game.player.y);
                    if (dist < nearestDist) {
                        nearestDist = dist;
                        nearest = e;
                    }
                });
                
                if (nearest) {
                    const angle = Math.atan2(nearest.y - game.player.y, nearest.x - game.player.x);
                    game.player.x = nearest.x - Math.cos(angle) * (nearest.size + 40);
                    game.player.y = nearest.y - Math.sin(angle) * (nearest.size + 40);
                    
                    // Deal massive damage
                    const damage = game.player.damage + 40 + skillLevel * 8;
                    if (nearest.takeDamage(damage)) {
                        game.enemies.splice(game.enemies.indexOf(nearest), 1);
                        killEnemy(nearest);
                    }
                    showFloatingText(nearest.x, nearest.y, Math.floor(damage), '#ff0000', 24);
                    game.player.invulnerable = 30 + skillLevel * 5;
                    
                    for (let i = 0; i < 20; i++) {
                        game.particles.push(new Particle(game.player.x, game.player.y, '#9370db', Math.random() * 5 + 3));
                    }
                }
                addScreenShake(8, 25);
                break;
            case 2: // Clones
                const cloneCount = 2 + Math.floor(skillLevel / 2);
                for (let i = 0; i < cloneCount; i++) {
                    setTimeout(() => {
                        if (game.running) {
                            const spreadAngle = (Math.PI * 2 / cloneCount) * i;
                            for (let j = 0; j < 8; j++) {
                                const angle = spreadAngle + (j * Math.PI / 4);
                                game.projectiles.push(new Projectile(
                                    game.player.x, game.player.y, angle,
                                    (10 + skillLevel) * speedBonus, game.player.damage + 12 + skillLevel * 3, '#9370db'
                                ));
                            }
                        }
                    }, i * 200);
                }
                addScreenShake(10, 30);
                break;
            case 3: // Assassinato
                game.player.invulnerable = 120 + skillLevel * 20;
                game.player.speed *= 2;
                
                setTimeout(() => {
                    if (game.running) game.player.speed /= 2;
                }, 3000);
                
                // Multi-hit attack
                for (let i = 0; i < 6 + skillLevel; i++) {
                    setTimeout(() => {
                        if (game.running && game.enemies.length > 0) {
                            const target = game.enemies[Math.floor(Math.random() * game.enemies.length)];
                            const angle = Math.atan2(target.y - game.player.y, target.x - game.player.x);
                            game.projectiles.push(new Projectile(
                                game.player.x, game.player.y, angle,
                                (18 + skillLevel) * speedBonus, game.player.damage + 30 + skillLevel * 6, '#9370db'
                            ));
                        }
                    }, i * 150);
                }
                showFloatingText(game.player.x, game.player.y, 'MODO ASSASSINO!', '#9370db', 35);
                addScreenShake(15, 45);
                break;
        }
    }
    
    // HIRO SKILLS
    else if (game.selectedHero === 'hiro') {
        switch (index) {
            case 0: // Golpe Sagrado
                const count1 = 3 + extraProj + Math.floor(skillLevel / 2);
                for (let i = 0; i < count1; i++) {
                    const angle = game.player.angle + (i - Math.floor(count1 / 2)) * 0.18;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (7 + skillLevel * 0.5) * speedBonus, game.player.damage + 10 + skillLevel * 2, '#ffd700'
                    ));
                }
                // Heal on hit
                game.player.hp = Math.min(game.player.maxHp, game.player.hp + 5 + skillLevel);
                break;
            case 1: // Luz Divina
                const healAmount = 30 + skillLevel * 10;
                game.player.hp = Math.min(game.player.maxHp, game.player.hp + healAmount);
                game.player.mana = Math.min(game.player.maxMana, game.player.mana + 20);
                
                // Damage nearby enemies
                game.enemies.forEach(e => {
                    const dist = Math.hypot(e.x - game.player.x, e.y - game.player.y);
                    const range = 120 + skillLevel * 15;
                    if (dist < range) {
                        const damage = game.player.damage + 15 + skillLevel * 3;
                        if (e.takeDamage(damage)) {
                            game.enemies.splice(game.enemies.indexOf(e), 1);
                            killEnemy(e);
                        }
                        showFloatingText(e.x, e.y, Math.floor(damage), '#ffd700', 18);
                        for (let i = 0; i < 5; i++) {
                            game.particles.push(new Particle(e.x, e.y, '#ffd700'));
                        }
                    }
                });
                
                showFloatingText(game.player.x, game.player.y, `+${healAmount} HP`, '#00ff00', 25);
                addScreenShake(7, 25);
                
                for (let i = 0; i < 30; i++) {
                    game.particles.push(new Particle(game.player.x, game.player.y, '#ffd700', Math.random() * 6 + 3));
                }
                break;
            case 2: // Escudo Sagrado
                game.player.shield += 150 + skillLevel * 30;
                game.player.invulnerable = 90 + skillLevel * 15;
                
                // Reflect damage
                const reflectDuration = 180 + skillLevel * 30;
                game.player.reflectDamage = true;
                setTimeout(() => {
                    if (game.running) game.player.reflectDamage = false;
                }, reflectDuration * 16.67); // Convert frames to ms
                
                showFloatingText(game.player.x, game.player.y, 'ESCUDO DIVINO!', '#00bfff', 30);
                addScreenShake(10, 30);
                
                for (let i = 0; i < 25; i++) {
                    game.particles.push(new Particle(game.player.x, game.player.y, '#00bfff', Math.random() * 5 + 3));
                }
                break;
            case 3: // Julgamento
                const judgementCount = 20 + skillLevel * 3;
                for (let i = 0; i < judgementCount; i++) {
                    setTimeout(() => {
                        if (game.running) {
                            // Rain of holy projectiles
                            const x = Math.random() * canvas.width;
                            const y = -20;
                            const angle = Math.PI / 2; // Downward
                            game.projectiles.push(new Projectile(
                                x, y, angle,
                                (8 + skillLevel) * speedBonus, game.player.damage + 35 + skillLevel * 7, '#ffd700'
                            ));
                        }
                    }, i * 100);
                }
                
                // Also heal
                game.player.hp = Math.min(game.player.maxHp, game.player.hp + 50 + skillLevel * 10);
                
                showFloatingText(game.player.x, game.player.y, 'JULGAMENTO DIVINO!', '#ffd700', 40);
                addScreenShake(18, 50);
                break;
        }
    }
    
    // MEI SKILLS
    else if (game.selectedHero === 'mei') {
        switch (index) {
            case 0: // Bola de Gelo
                const count1 = 2 + extraProj + Math.floor(skillLevel / 3);
                for (let i = 0; i < count1; i++) {
                    const angle = game.player.angle + (i - Math.floor(count1 / 2)) * 0.15;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (9 + skillLevel) * speedBonus, game.player.damage + 7 + skillLevel * 2, '#00ffff'
                    ));
                }
                
                // Freeze on hit (handled in collision)
                break;
            case 1: // Nevasca
                const blizzardCount = 12 + extraProj + skillLevel * 2;
                for (let i = 0; i < blizzardCount; i++) {
                    setTimeout(() => {
                        if (game.running) {
                            const angle = game.player.angle + (Math.random() - 0.5) * 0.8;
                            game.projectiles.push(new Projectile(
                                game.player.x, game.player.y, angle,
                                (8 + skillLevel * 0.5) * speedBonus, game.player.damage + 10 + skillLevel * 2, '#87ceeb'
                            ));
                        }
                    }, i * 80);
                }
                
                // Slow all enemies
                game.enemies.forEach(e => {
                    e.frozen = 60 + skillLevel * 10;
                });
                
                addScreenShake(8, 25);
                break;
            case 2: // Muralha de Gelo
                // Create ice wall (damage + freeze in area)
                game.enemies.forEach(e => {
                    const dist = Math.hypot(e.x - game.player.x, e.y - game.player.y);
                    const range = 180 + skillLevel * 25;
                    if (dist < range) {
                        e.frozen = 120 + skillLevel * 20;
                        const damage = game.player.damage + 25 + skillLevel * 5;
                        if (e.takeDamage(damage)) {
                            game.enemies.splice(game.enemies.indexOf(e), 1);
                            killEnemy(e);
                        }
                        showFloatingText(e.x, e.y, Math.floor(damage), '#00ffff', 20);
                        for (let i = 0; i < 8; i++) {
                            game.particles.push(new Particle(e.x, e.y, '#00ffff'));
                        }
                    }
                });
                
                // Create circular projectiles
                const wallCount = 16 + skillLevel * 2;
                for (let i = 0; i < wallCount; i++) {
                    const angle = (Math.PI * 2 / wallCount) * i;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (6 + skillLevel * 0.5) * speedBonus, game.player.damage + 15 + skillLevel * 3, '#00ffff'
                    ));
                }
                
                showFloatingText(game.player.x, game.player.y, 'MURALHA DE GELO!', '#00ffff', 30);
                addScreenShake(12, 35);
                break;
            case 3: // Era Glacial
                // Massive freeze + damage
                game.enemies.forEach(e => {
                    e.frozen = 180 + skillLevel * 30;
                    e.speed = Math.max(e.speed * 0.3, 0.2);
                    
                    const damage = game.player.damage + 40 + skillLevel * 8;
                    if (e.takeDamage(damage)) {
                        game.enemies.splice(game.enemies.indexOf(e), 1);
                        killEnemy(e);
                    }
                    showFloatingText(e.x, e.y, Math.floor(damage), '#00ffff', 22);
                });
                
                // Spiral ice projectiles
                const spirals = 4 + Math.floor(skillLevel / 2);
                for (let s = 0; s < spirals; s++) {
                    for (let i = 0; i < 12; i++) {
                        setTimeout(() => {
                            if (game.running) {
                                const spiralAngle = (Date.now() / 150) + i + (s * Math.PI / 2);
                                game.projectiles.push(new Projectile(
                                    game.player.x, game.player.y, spiralAngle,
                                    (7 + skillLevel * 0.5) * speedBonus, game.player.damage + 20 + skillLevel * 4, '#00ffff'
                                ));
                            }
                        }, i * 60 + s * 200);
                    }
                }
                
                showFloatingText(game.player.x, game.player.y, 'ERA GLACIAL!', '#00ffff', 45);
                addScreenShake(20, 55);
                
                for (let i = 0; i < 40; i++) {
                    game.particles.push(new Particle(game.player.x, game.player.y, '#00ffff', Math.random() * 7 + 4));
                }
                break;
        }
    }
    
    // KEN SKILLS
    else if (game.selectedHero === 'ken') {
        switch (index) {
            case 0: // Corte Rápido
                const count1 = 5 + extraProj + Math.floor(skillLevel / 2);
                for (let i = 0; i < count1; i++) {
                    const angle = game.player.angle + (i - Math.floor(count1 / 2)) * 0.12;
                    game.projectiles.push(new Projectile(
                        game.player.x, game.player.y, angle,
                        (14 + skillLevel) * speedBonus, game.player.damage + 8 + skillLevel * 2, '#dc143c'
                    ));
                }
                
                // Increase combo bonus
                if (game.combo > 0) {
                    game.player.damage += Math.floor(game.combo * 0.2);
                }
                break;
            case 1: // Dança das Lâminas
                // Dash attack
                const dashCount = 4 + Math.floor(skillLevel / 2);
                for (let i = 0; i < dashCount; i++) {
                    setTimeout(() => {
                        if (game.running) {
                            // Create slash effect
                            const slashCount = 8 + skillLevel;
                            for (let j = 0; j < slashCount; j++) {
                                const angle = game.player.angle + (j - slashCount / 2) * 0.15;
                                game.projectiles.push(new Projectile(
                                    game.player.x, game.player.y, angle,
                                    (12 + skillLevel) * speedBonus, game.player.damage + 15 + skillLevel * 3, '#dc143c'
                                ));
                            }
                            
                            // Small dash forward
                            game.player.x += Math.cos(game.player.angle) * 30;
                            game.player.y += Math.sin(game.player.angle) * 30;
                            
                            for (let k = 0; k < 8; k++) {
                                game.particles.push(new Particle(game.player.x, game.player.y, '#dc143c'));
                            }
                        }
                    }, i * 150);
                }
                addScreenShake(10, 30);
                break;
            case 2: // Contra-Ataque
                game.player.invulnerable = 90 + skillLevel * 15;
                game.player.counterAttack = true;
                
                setTimeout(() => {
                    if (game.running) {
                        game.player.counterAttack = false;
                        
                        // Release counter slash
                        const counterCount = 24 + skillLevel * 3;
                        for (let i = 0; i < counterCount; i++) {
                            const angle = (Math.PI * 2 / counterCount) * i;
                            game.projectiles.push(new Projectile(
                                game.player.x, game.player.y, angle,
                                (11 + skillLevel) * speedBonus, game.player.damage + 25 + skillLevel * 5, '#dc143c'
                            ));
                        }
                        addScreenShake(12, 30);
                    }
                }, 1500);
                
                showFloatingText(game.player.x, game.player.y, 'CONTRA-ATAQUE!', '#dc143c', 28);
                
                for (let i = 0; i < 20; i++) {
                    game.particles.push(new Particle(game.player.x, game.player.y, '#dc143c', Math.random() * 5 + 3));
                }
                break;
            case 3: // Mil Cortes
                game.player.invulnerable = 120 + skillLevel * 20;
                
                // Rapid strikes
                const strikeWaves = 6 + Math.floor(skillLevel / 2);
                for (let wave = 0; wave < strikeWaves; wave++) {
                    setTimeout(() => {
                        if (game.running) {
                            // Each wave shoots projectiles
                            const projectilesPerWave = 16 + skillLevel * 2;
                            for (let i = 0; i < projectilesPerWave; i++) {
                                const angle = (Math.PI * 2 / projectilesPerWave) * i + wave * 0.2;
                                game.projectiles.push(new Projectile(
                                    game.player.x, game.player.y, angle,
                                    (13 + skillLevel) * speedBonus, game.player.damage + 35 + skillLevel * 7, '#dc143c'
                                ));
                            }
                            
                            // Bonus damage from combo
                            if (game.combo > 10) {
                                game.player.damage += game.combo;
                            }
                            
                            addScreenShake(8, 15);
                        }
                    }, wave * 200);
                }
                
                showFloatingText(game.player.x, game.player.y, 'MIL CORTES!', '#dc143c', 45);
                addScreenShake(20, 60);
                
                for (let i = 0; i < 50; i++) {
                    game.particles.push(new Particle(game.player.x, game.player.y, '#dc143c', Math.random() * 8 + 4));
                }
                break;
        }
    }
    
    updateUI();
    updateSkillUI();
}

function killEnemy(enemy) {
    game.kills++;
    game.waveEnemiesKilled++;
    game.stats.totalKills++;
    
    const diffSettings = difficultySettings[game.difficulty];
    const goldEarned = Math.floor(enemy.worth * (1 + game.talents.goldBonus * 0.2) * diffSettings.goldMult);
    game.gold += goldEarned;
    game.stats.totalGold += goldEarned;
    
    const expEarned = Math.floor(20 * (1 + game.talents.expBonus * 0.2));
    game.exp += expEarned;
    
    if (enemy.isBoss) {
        game.stats.bossesKilled++;
        game.boss = null;
        showFloatingText(enemy.x, enemy.y, 'BOSS DERROTADO!', '#ff0000', 40);
        addScreenShake(20, 50);
        game.droppedItems.push(new DroppedItem(enemy.x, enemy.y));
        for (let i = 0; i < 30; i++) {
            game.particles.push(new Particle(enemy.x, enemy.y, enemy.color, Math.random() * 6 + 4));
        }
    } else {
        if (Math.random() < 0.15 + game.wave * 0.01) {
            game.droppedItems.push(new DroppedItem(enemy.x, enemy.y));
        }
        // Reduced particles
        for (let j = 0; j < 12; j++) {
            game.particles.push(new Particle(enemy.x, enemy.y, enemy.color));
        }
    }
    
    // Passiva Ryu - Dragon Fury
    if (game.selectedHero === 'ryu') {
        game.heroPassiveStacks++;
        if (game.heroPassiveStacks % 5 === 0) {
            game.player.damage *= 1.1;
            showFloatingText(game.player.x, game.player.y, 'PODER +10%!', '#ff4500', 25);
        }
    }
    
    // Ken passive - Blade Master (combo damage)
    if (game.selectedHero === 'ken' && game.combo > 5) {
        const bonusDamage = Math.floor(game.combo * 0.5);
        game.player.damage += bonusDamage;
    }
    
    if (game.upgrades.vampirism) {
        const heal = game.player.damage * 0.15;
        game.player.hp = Math.min(game.player.maxHp, game.player.hp + heal);
    }
    
    checkLevelUp();
    addCombo();
    spawnPowerUp(enemy.x, enemy.y);
    checkWaveComplete();
    checkAchievements();
}

function updateSkillCooldowns() {
    const now = Date.now();
    game.player.skills.forEach((skill, i) => {
        const btn = DOM.skillButtons[i];
        if (!btn) return;
        
        const overlay = btn.querySelector('.cooldown-overlay');
        const cdText = btn.querySelector('.cooldown-text');
        const remaining = skill.cooldown - (now - skill.lastUsed);
        
        if (remaining > 0) {
            btn.classList.add('cooldown');
            const percent = (remaining / skill.cooldown) * 100;
            if (overlay) overlay.style.height = `${percent}%`;
            if (cdText) {
                cdText.style.display = 'block';
                cdText.textContent = Math.ceil(remaining / 1000);
            }
        } else {
            btn.classList.remove('cooldown');
            if (overlay) overlay.style.height = '0%';
            if (cdText) cdText.style.display = 'none';
        }
    });
}

function updateSkillUI() {
    game.player.skills.forEach((skill, i) => {
        const btn = DOM.skillButtons[i];
        if (btn) {
            const icon = btn.querySelector('.skill-icon');
            const name = btn.querySelector('.skill-name');
            const levelEl = btn.querySelector('.skill-level');
            if (icon) icon.textContent = skill.icon;
            if (name) name.textContent = skill.name;
            if (levelEl) levelEl.textContent = `Nv.${skill.level}`;
        }
    });
}

function updateStatusEffectsUI() {
    if (!DOM.statusEffects) return;
    
    DOM.statusEffects.innerHTML = '';
    game.player.statusEffects.forEach(effect => {
        const div = document.createElement('div');
        div.className = `status-effect ${effect.type}`;
        const icons = { burn: '🔥', poison: '☠️', freeze: '❄️' };
        div.textContent = icons[effect.type] || '?';
        DOM.statusEffects.appendChild(div);
    });
}

// ===== GAME LOOP & INITIALIZATION =====
function init() {
    if (!game.selectedHero) return;
    
    game.player = new Player(game.selectedHero);
    game.enemies = [];
    game.projectiles = [];
    game.particles = [];
    game.powerUps = [];
    game.droppedItems = [];
    game.damageTexts = [];
    game.boss = null;
    game.pet = game.upgrades.hasPet ? new Pet() : null;
    game.kills = 0;
    game.wave = 1;
    game.waveEnemies = 5;
    game.waveEnemiesKilled = 0;
    game.waveActive = false;
    game.waveTimer = 300;
    game.combo = 0;
    game.comboTimer = 0;
    game.comboMultiplier = 1;
    game.running = true;
    game.paused = false;
    game.survivorUsed = false;
    game.heroPassiveStacks = 0;
    game.passiveTimer = 0;
    game.skillPoints = 0;
    
    updateUI();
    updateSkillUI();
    updatePassiveIndicator();
    startWave();
}

function startWave() {
    game.waveActive = true;
    game.waveEnemiesKilled = 0;
    game.waveEnemies = 5 + game.wave * 2;
    
    showFloatingText(canvas.width / 2, canvas.height / 2, `ONDA ${game.wave}`, '#ffd700', 40);
    addScreenShake(10, 30);
    
    if (game.wave % 5 === 0) {
        game.boss = new Boss();
        game.enemies.push(game.boss);
        game.waveEnemies++;
    }
}

function spawnWaveEnemy() {
    // Limit enemy count for performance
    if (game.enemies.length < Math.min(game.waveEnemies - game.waveEnemiesKilled, 30)) {
        const types = Object.keys(enemyTypes);
        let type;
        
        if (game.wave < 5) {
            type = types[Math.floor(Math.random() * Math.min(3, types.length))];
        } else if (game.wave < 10) {
            type = types[Math.floor(Math.random() * Math.min(6, types.length))];
        } else {
            type = types[Math.floor(Math.random() * types.length)];
        }
        
        game.enemies.push(new Enemy(type));
    }
}

function checkWaveComplete() {
    if (game.waveEnemiesKilled >= game.waveEnemies && game.enemies.length === 0) {
        game.waveActive = false;
        game.waveTimer = 300;
        game.wave++;
        game.talentPoints++;
        game.skillPoints++;
        game.stats.highestWave = Math.max(game.stats.highestWave, game.wave);
        
        game.gold += game.wave * 10;
        game.exp += game.wave * 20;
        checkLevelUp();
        
        for (let i = 0; i < 3; i++) {
            const types = ['hp', 'mana', 'xp', 'shield', 'damage'];
            const type = types[Math.floor(Math.random() * types.length)];
            game.powerUps.push(new PowerUp(
                Math.random() * canvas.width,
                Math.random() * canvas.height,
                type
            ));
        }
        
        showFloatingText(canvas.width / 2, canvas.height / 2, `ONDA ${game.wave - 1} COMPLETA!`, '#00ff00', 35);
        addScreenShake(12, 35);
        checkAchievements();
        updateUI();
    }
}

function checkLevelUp() {
    if (game.exp >= game.expToLevel) {
        game.level++;
        game.exp = 0;
        game.expToLevel += 50;
        
        game.player.maxHp += 20;
        game.player.hp = game.player.maxHp;
        game.player.maxMana += 10;
        game.player.mana = game.player.maxMana;
        game.player.damage += 5;
        game.talentPoints++;
        game.skillPoints++;
        
        if (game.upgrades.shield) game.player.shield = 50;
        
        showFloatingText(game.player.x, game.player.y, 'LEVEL UP!', '#ffd700', 35);
        addScreenShake(15, 40);
        checkAchievements();
        
        for (let i = 0; i < 25; i++) {
            game.particles.push(new Particle(game.player.x, game.player.y, '#ffd700', Math.random() * 6 + 3));
        }
    }
}

function updateCombo() {
    if (game.combo > 0) {
        const comboTime = game.talents.comboMaster ? 180 : 120;
        game.comboTimer--;
        if (game.comboTimer <= 0) {
            game.combo = 0;
            game.comboMultiplier = 1;
        } else {
            game.comboMultiplier = 1 + Math.floor(game.combo / 10) * 0.1;
        }
    }
}

function addCombo() {
    game.combo++;
    const comboTime = game.talents.comboMaster ? 180 : 120;
    game.comboTimer = comboTime;
    game.stats.highestCombo = Math.max(game.stats.highestCombo, game.combo);
    game.maxCombo = Math.max(game.maxCombo, game.combo);
    
    if (game.combo % 25 === 0) {
        showFloatingText(game.player.x, game.player.y, `COMBO x${game.combo}!`, '#ff6b6b', 28);
        addScreenShake(8, 20);
    }
}

function spawnPowerUp(x, y) {
    if (Math.random() < 0.25 && game.powerUps.length < 20) {
        const types = ['hp', 'mana', 'xp', 'shield', 'damage'];
        const type = types[Math.floor(Math.random() * types.length)];
        game.powerUps.push(new PowerUp(x, y, type));
    }
}

function checkAchievements() {
    achievementList.forEach(ach => {
        if (!game.achievements[ach.id] && ach.check()) {
            game.achievements[ach.id] = true;
            game.gold += ach.reward;
            showFloatingText(canvas.width / 2, 100, `${ach.name} Desbloqueado! +${ach.reward}G`, '#ffd700', 25);
            addScreenShake(10, 30);
            saveGame();
        }
    });
}

// ===== OPTIMIZED UPDATE FUNCTION =====
let lastUpdateTime = 0;
const targetFPS = 60;
const frameTime = 1000 / targetFPS;

function update() {
    if (!game.running || game.paused) return;
    
    game.stats.playTime++;
    
    if (!game.waveActive) {
        game.waveTimer--;
        if (game.waveTimer <= 0) startWave();
    } else {
        if (Math.random() < 0.3) spawnWaveEnemy();
    }
    
    game.player.update();
    if (game.pet) game.pet.update();
    
    // Optimized enemy update
    for (let i = 0; i < game.enemies.length; i++) {
        game.enemies[i].update();
    }
    
    game.powerUps = game.powerUps.filter(p => !p.update());
    game.droppedItems = game.droppedItems.filter(d => !d.update());
    game.damageTexts = game.damageTexts.filter(t => !t.update());
    
    updateCombo();
    
    // Optimized projectile update and collision
    game.projectiles = game.projectiles.filter(proj => {
        if (proj instanceof EnemyProjectile) return !proj.update();
        
        const out = proj.update();
        if (out) return false;
        
        // Spatial optimization: only check nearby enemies
        for (let i = game.enemies.length - 1; i >= 0; i--) {
            const enemy = game.enemies[i];
            const dx = proj.x - enemy.x;
            const dy = proj.y - enemy.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < proj.size + enemy.size) {
                let damage = proj.damage * game.comboMultiplier;
                let isCrit = false;
                
                const critChance = (game.upgrades.criticalStrike ? 0.2 : 0) + (game.talents.critChance * 0.05);
                if (Math.random() < critChance) {
                    damage *= 2;
                    isCrit = true;
                    
                    if (game.selectedHero === 'luna' && !enemy.frozen) {
                        enemy.frozen = 90;
                        showFloatingText(enemy.x, enemy.y, 'CONGELADO!', '#00bfff', 18);
                    }
                    
                    for (let j = 0; j < 6; j++) {
                        game.particles.push(new Particle(enemy.x, enemy.y, '#ffd700'));
                    }
                    addScreenShake(3, 10);
                }
                
                if (enemy.isBoss && game.talents.bossHunter) damage *= 1.25;
                
                // Passiva Sakura - Cherry Blossom
                if (game.selectedHero === 'sakura') {
                    game.enemies.forEach(e => {
                        if (e !== enemy) {
                            const explosionDist = Math.hypot(e.x - enemy.x, e.y - enemy.y);
                            if (explosionDist < 50) {
                                const splashDamage = damage * 0.5;
                                if (e.takeDamage(splashDamage)) {
                                    game.enemies.splice(game.enemies.indexOf(e), 1);
                                    killEnemy(e);
                                }
                                showFloatingText(e.x, e.y, Math.floor(splashDamage), '#ff69b4', 14);
                            }
                        }
                    });
                }
                
                // Passiva Kaito - Lightning Strike
                if (game.selectedHero === 'kaito' && Math.random() < 0.15) {
                    const angle = Math.atan2(enemy.y - game.player.y, enemy.x - game.player.x);
                    game.player.x = enemy.x - Math.cos(angle) * (enemy.size + 30);
                    game.player.y = enemy.y - Math.sin(angle) * (enemy.size + 30);
                    showFloatingText(game.player.x, game.player.y, 'TELEPORTE!', '#ffd700', 20);
                    for (let j = 0; j < 10; j++) {
                        game.particles.push(new Particle(game.player.x, game.player.y, '#ffff00'));
                    }
                    addScreenShake(5, 15);
                }
                
                // Passiva Mei - Freeze projectiles
                if (game.selectedHero === 'mei' && proj.color === '#00ffff' || proj.color === '#87ceeb') {
                    enemy.frozen = 60 + game.player.skills[0].level * 10;
                    showFloatingText(enemy.x, enemy.y, 'CONGELADO!', '#00ffff', 16);
                }
                
                showFloatingText(enemy.x, enemy.y, Math.floor(damage), isCrit ? '#ffff00' : '#fff', isCrit ? 24 : 16);
                
                if (enemy.takeDamage(damage)) {
                    game.enemies.splice(i, 1);
                    killEnemy(enemy);
                }
                
                return false;
            }
        }
        return true;
    });
    
    // Particle limit for performance
    if (game.particles.length > 200) {
        game.particles = game.particles.slice(-150);
    }
    game.particles = game.particles.filter(p => !p.update());
    
    updateSkillCooldowns();
    updateStatusEffectsUI();
    
    // Update screen shake
    if (screenShake.duration > 0) {
        screenShake.duration--;
        if (screenShake.duration === 0) screenShake.intensity = 0;
    }
}

// ===== OPTIMIZED DRAW FUNCTION =====
function draw() {
    // Apply screen shake
    let shakeX = 0, shakeY = 0;
    if (screenShake.duration > 0) {
        shakeX = (Math.random() - 0.5) * screenShake.intensity;
        shakeY = (Math.random() - 0.5) * screenShake.intensity;
    }
    
    ctx.save();
    ctx.translate(shakeX, shakeY);
    
    // Background
    ctx.fillStyle = 'rgba(26, 77, 46, 0.3)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Grid (optimized)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x += 50) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
    }
    for (let y = 0; y < canvas.height; y += 50) {
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
    }
    ctx.stroke();
    
    // Draw all entities
    game.powerUps.forEach(p => p.draw());
    game.droppedItems.forEach(d => d.draw());
    game.particles.forEach(p => p.draw());
    game.enemies.forEach(e => e.draw());
    game.projectiles.forEach(p => p.draw());
    game.player.draw();
    if (game.pet) game.pet.draw();
    game.damageTexts.forEach(t => t.draw());
    
    ctx.restore();
    
    // Wave timer
    if (!game.waveActive && game.waveTimer > 0) {
        ctx.font = 'bold 42px Arial';
        ctx.fillStyle = '#ffd700';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 4;
        ctx.textAlign = 'center';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ffd700';
        const seconds = Math.ceil(game.waveTimer / 60);
        ctx.strokeText(`Próxima onda em: ${seconds}`, canvas.width / 2, canvas.height / 2);
        ctx.fillText(`Próxima onda em: ${seconds}`, canvas.width / 2, canvas.height / 2);
        ctx.shadowBlur = 0;
    }
    
    drawMinimap();
}

function drawMinimap() {
    if (!minimapCtx || !game.running) return;
    
    minimapCtx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    minimapCtx.fillRect(0, 0, 150, 150);
    
    const scaleX = 150 / canvas.width;
    const scaleY = 150 / canvas.height;
    
    // Player
    minimapCtx.fillStyle = game.player.color;
    minimapCtx.shadowBlur = 5;
    minimapCtx.shadowColor = game.player.color;
    minimapCtx.beginPath();
    minimapCtx.arc(game.player.x * scaleX, game.player.y * scaleY, 3, 0, Math.PI * 2);
    minimapCtx.fill();
    minimapCtx.shadowBlur = 0;
    
    // Enemies
    game.enemies.forEach(e => {
        minimapCtx.fillStyle = e.isBoss ? '#ff0000' : 'rgba(255, 100, 100, 0.7)';
        minimapCtx.beginPath();
        minimapCtx.arc(e.x * scaleX, e.y * scaleY, e.isBoss ? 4 : 2, 0, Math.PI * 2);
        minimapCtx.fill();
    });
    
    // Powerups
    minimapCtx.fillStyle = 'rgba(255, 215, 0, 0.6)';
    game.powerUps.forEach(p => {
        minimapCtx.fillRect(p.x * scaleX - 1, p.y * scaleY - 1, 2, 2);
    });
    
    // Dropped items
    game.droppedItems.forEach(d => {
        minimapCtx.fillStyle = d.color;
        minimapCtx.fillRect(d.x * scaleX - 1.5, d.y * scaleY - 1.5, 3, 3);
    });
}

// ===== OPTIMIZED GAME LOOP =====
function gameLoop(currentTime) {
    if (!lastUpdateTime) lastUpdateTime = currentTime;
    const deltaTime = currentTime - lastUpdateTime;
    
    if (deltaTime >= frameTime) {
        update();
        draw();
        lastUpdateTime = currentTime;
    }
    
    requestAnimationFrame(gameLoop);
}

function updateUI() {
    if (DOM.level) DOM.level.textContent = game.level;
    if (DOM.hpText) DOM.hpText.textContent = `${Math.floor(game.player.hp)}/${game.player.maxHp}`;
    if (DOM.manaText) DOM.manaText.textContent = `${Math.floor(game.player.mana)}/${game.player.maxMana}`;
    if (DOM.expText) DOM.expText.textContent = `${game.exp}/${game.expToLevel}`;
    if (DOM.hpBar) DOM.hpBar.style.width = (game.player.hp / game.player.maxHp * 100) + '%';
    if (DOM.manaBar) DOM.manaBar.style.width = (game.player.mana / game.player.maxMana * 100) + '%';
    if (DOM.expBar) DOM.expBar.style.width = (game.exp / game.expToLevel * 100) + '%';
    if (DOM.gold) DOM.gold.textContent = game.gold;
    if (DOM.kills) DOM.kills.textContent = game.kills;
    if (DOM.wave) DOM.wave.textContent = game.wave;
    if (DOM.combo) DOM.combo.textContent = game.combo;
    if (DOM.heroName) DOM.heroName.textContent = heroes[game.selectedHero].name;
    
    // Update shop gold
    const shopGold = document.getElementById('shopGold');
    const skillUpgradeGold = document.getElementById('skillUpgradeGold');
    const talentPointsModal = document.getElementById('talentPointsModal');
    const skillPointsModal = document.getElementById('skillPointsModal');
    
    if (shopGold) shopGold.textContent = game.gold;
    if (skillUpgradeGold) skillUpgradeGold.textContent = game.gold;
    if (talentPointsModal) talentPointsModal.textContent = game.talentPoints;
    if (skillPointsModal) skillPointsModal.textContent = game.skillPoints;
}

function updatePassiveIndicator() {
    if (!DOM.passiveIndicator) return;
    const hero = heroes[game.selectedHero];
    DOM.passiveIndicator.innerHTML = `<strong>${hero.passive}:</strong> ${hero.passiveDesc}`;
}

function updateHighScore() {
    if (game.wave > game.highScore.wave || 
        (game.wave === game.highScore.wave && game.kills > game.highScore.kills)) {
        game.highScore = {
            hero: heroes[game.selectedHero].name,
            wave: game.wave,
            kills: game.kills,
            difficulty: difficultySettings[game.difficulty].name
        };
        saveGame();
    }
}

function displayHighScore() {
    const heroEl = document.getElementById('highScoreHero');
    const waveEl = document.getElementById('highScoreWave');
    const killsEl = document.getElementById('highScoreKills');
    const diffEl = document.getElementById('highScoreDifficulty');
    
    if (heroEl) heroEl.textContent = game.highScore.hero;
    if (waveEl) waveEl.textContent = game.highScore.wave;
    if (killsEl) killsEl.textContent = game.highScore.kills;
    if (diffEl) diffEl.textContent = game.highScore.difficulty;
}

function gameOver() {
    game.running = false;
    updateHighScore();
    saveGame();
    
    const gameOverText = document.getElementById('gameOverText');
    const finalScore = document.getElementById('finalScore');
    const gameOverDiv = document.getElementById('gameOver');
    
    if (gameOverText) gameOverText.textContent = 'GAME OVER!';
    if (finalScore) {
        finalScore.innerHTML = `
            <strong>Estatísticas Finais:</strong><br><br>
            Herói: <strong>${heroes[game.selectedHero].name}</strong><br>
            Dificuldade: <strong>${difficultySettings[game.difficulty].name}</strong><br>
            Inimigos: <strong>${game.kills}</strong><br>
            Onda: <strong>${game.wave}</strong><br>
            Gold: <strong>${game.gold}</strong><br>
            Level: <strong>${game.level}</strong><br>
            Combo Máximo: <strong>${game.maxCombo}</strong><br>
            Tempo: <strong>${Math.floor(game.stats.playTime / 60)}s</strong>
        `;
    }
    
    if (gameOverDiv) gameOverDiv.style.display = 'block';
}

function restartGame() {
    const gameOverDiv = document.getElementById('gameOver');
    if (gameOverDiv) gameOverDiv.style.display = 'none';
    resetUpgrades();
    init();
}

function backToHeroSelection() {
    const gameOverDiv = document.getElementById('gameOver');
    const gameContainer = document.getElementById('gameContainer');
    const heroSelection = document.getElementById('heroSelection');
    
    if (gameOverDiv) gameOverDiv.style.display = 'none';
    if (gameContainer) gameContainer.style.display = 'none';
    if (heroSelection) heroSelection.style.display = 'flex';
    
    game.selectedHero = null;
    game.running = false;
    displayHighScore();
}

function resetUpgrades() {
    game.upgrades = {
        attackDamage: 0, attackSpeed: 0, projectileSpeed: 0,
        health: 0, armor: 0, healthRegen: 0,
        moveSpeed: 0, manaRegen: 0, maxMana: 0,
        vampirism: false, criticalStrike: false, multiShot: false,
        shield: false, hasPet: false
    };
}

function saveGame() {
    const saveData = {
        talents: game.talents,
        achievements: game.achievements,
        stats: game.stats,
        highScore: game.highScore
    };
    try {
        localStorage.setItem('animeMobaSave', JSON.stringify(saveData));
    } catch (e) {
        console.error('Failed to save game:', e);
    }
}

function loadGame() {
    try {
        const saved = localStorage.getItem('animeMobaSave');
        if (saved) {
            const data = JSON.parse(saved);
            game.talents = data.talents || game.talents;
            game.achievements = data.achievements || game.achievements;
            game.stats = data.stats || game.stats;
            game.highScore = data.highScore || game.highScore;
        }
    } catch (e) {
        console.error('Failed to load game:', e);
    }
}

// ===== SHOP =====
function toggleShop() {
    const shop = document.getElementById('shop');
    if (!shop) return;
    
    if (shop.classList.contains('active')) {
        shop.classList.remove('active');
        game.paused = false;
    } else {
        shop.classList.add('active');
        game.paused = true;
        renderShop();
    }
}

function renderShop() {
    const categories = {
        attackItems: shopItems.attack,
        defenseItems: shopItems.defense,
        speedItems: shopItems.speed,
        specialItems: shopItems.special
    };
    
    Object.entries(categories).forEach(([containerId, items]) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        items.forEach(item => {
            const currentLevel = game.upgrades[item.id] || 0;
            const isMaxLevel = currentLevel >= item.maxLevel;
            const canAfford = game.gold >= item.price;
            
            const itemDiv = document.createElement('div');
            itemDiv.className = 'shop-item';
            if (isMaxLevel) itemDiv.classList.add('purchased');
            else if (!canAfford) itemDiv.classList.add('cannot-afford');
            
            itemDiv.innerHTML = `
                <div class="item-icon">${item.icon}</div>
                <div class="item-name">${item.name}</div>
                <div class="item-description">${item.description}</div>
                ${!isMaxLevel ? `<div class="item-level">Nível: ${currentLevel}/${item.maxLevel}</div>` : ''}
                ${!isMaxLevel ? `<div class="item-price">💰 ${item.price}</div>` : '<div class="item-max">MÁXIMO</div>'}
            `;
            
            if (!isMaxLevel) itemDiv.onclick = () => buyItem(item);
            container.appendChild(itemDiv);
        });
    });
    
    updateUI();
}

function buyItem(item) {
    const currentLevel = game.upgrades[item.id] || 0;
    if (currentLevel >= item.maxLevel || game.gold < item.price) return;
    
    game.gold -= item.price;
    game.upgrades[item.id] = currentLevel + 1;
    item.effect(game.upgrades[item.id]);
    updateUI();
    renderShop();
    
    showFloatingText(game.player.x, game.player.y, `+${item.name}!`, '#00ff00', 20);
}

// ===== SKILL UPGRADES =====
function toggleSkillUpgrades() {
    const modal = document.getElementById('skillUpgrades');
    if (!modal) return;
    
    if (modal.classList.contains('active')) {
        modal.classList.remove('active');
        game.paused = false;
    } else {
        modal.classList.add('active');
        game.paused = true;
        renderSkillUpgrades();
    }
}

function renderSkillUpgrades() {
    const container = document.getElementById('skillUpgradesList');
    if (!container) return;
    
    updateUI();
    
    container.innerHTML = '';
    game.player.skills.forEach((skill, index) => {
        const isMaxLevel = skill.level >= skill.maxLevel;
        const canAfford = game.skillPoints > 0 || game.gold >= 100;
        
        const skillDiv = document.createElement('div');
        skillDiv.className = 'skill-upgrade-item';
        if (isMaxLevel) skillDiv.classList.add('max-level');
        else if (!canAfford) skillDiv.classList.add('cannot-afford');
        
        const upgradeCost = game.skillPoints > 0 ? '1 Ponto' : '100 Gold';
        
        skillDiv.innerHTML = `
            <div class="skill-upgrade-header">
                <div class="skill-upgrade-icon">${skill.icon}</div>
                <div>
                    <div class="skill-upgrade-name">${skill.name}</div>
                    <div class="skill-upgrade-level">Nível: ${skill.level}/${skill.maxLevel}</div>
                </div>
            </div>
            <div class="skill-upgrade-desc">
                Melhora o dano, alcance e efeitos da habilidade.<br>
                CD: ${Math.floor(skill.cooldown)}ms | Mana: ${skill.manaCost}
            </div>
            ${!isMaxLevel ? `<div class="skill-upgrade-cost">Custo: ${upgradeCost}</div>` : '<div class="item-max">MÁXIMO</div>'}
        `;
        
        if (!isMaxLevel) skillDiv.onclick = () => upgradeSkill(index);
        container.appendChild(skillDiv);
    });
}

function upgradeSkill(index) {
    const skill = game.player.skills[index];
    if (skill.level >= skill.maxLevel) return;
    
    if (game.skillPoints > 0) {
        game.skillPoints--;
        skill.level++;
    } else if (game.gold >= 100) {
        game.gold -= 100;
        skill.level++;
    } else {
        return;
    }
    
    skill.cooldown *= 0.95;
    skill.manaCost = Math.max(skill.manaCost - 1, 1);
    
    updateUI();
    updateSkillUI();
    renderSkillUpgrades();
    showFloatingText(game.player.x, game.player.y, `${skill.name} +1!`, '#00ff00', 20);
}

// ===== TALENTS =====
function toggleTalents() {
    const talents = document.getElementById('talents');
    if (!talents) return;
    
    if (talents.classList.contains('active')) {
        talents.classList.remove('active');
        game.paused = false;
    } else {
        talents.classList.add('active');
        game.paused = true;
        renderTalents();
    }
}

function renderTalents() {
    const container = document.getElementById('talentsList');
    if (!container) return;
    
    updateUI();
    
    container.innerHTML = '';
    Object.entries(talentTree).forEach(([id, talent]) => {
        const currentLevel = game.talents[id] || 0;
        const isMaxLevel = currentLevel >= talent.max;
        const canAfford = game.talentPoints >= talent.cost;
        
        const talentDiv = document.createElement('div');
        talentDiv.className = 'talent-item';
        if (isMaxLevel) talentDiv.classList.add('max-level');
        else if (!canAfford) talentDiv.classList.add('cannot-afford');
        
        talentDiv.innerHTML = `
            <div class="talent-header">
                <div class="talent-icon">${talent.icon}</div>
                <div class="talent-name">${talent.name}</div>
            </div>
            <div class="talent-desc">${talent.desc}</div>
            <div class="talent-level">Nível: ${currentLevel}/${talent.max}</div>
            <div class="talent-cost">Custo: ${talent.cost} ponto${talent.cost > 1 ? 's' : ''}</div>
        `;
        
        if (!isMaxLevel) talentDiv.onclick = () => buyTalent(id, talent);
        container.appendChild(talentDiv);
    });
}

function buyTalent(id, talent) {
    const currentLevel = game.talents[id] || 0;
    if (currentLevel >= talent.max || game.talentPoints < talent.cost) return;
    
    game.talentPoints -= talent.cost;
    game.talents[id] = currentLevel + 1;
    
    if (game.player) {
        if (id === 'moreHealth') {
            const bonus = game.player.maxHp * 0.15;
            game.player.maxHp += bonus;
            game.player.hp += bonus;
        }
        if (id === 'moreDamage') game.player.damage *= 1.1;
        if (id === 'moreSpeed') game.player.speed *= 1.1;
    }
    
    saveGame();
    updateUI();
    renderTalents();
    showFloatingText(game.player.x, game.player.y, `${talent.name} +1!`, '#ffd700', 20);
}

// ===== ACHIEVEMENTS =====
function toggleAchievements() {
    const achievements = document.getElementById('achievements');
    if (!achievements) return;
    
    if (achievements.classList.contains('active')) {
        achievements.classList.remove('active');
        game.paused = false;
    } else {
        achievements.classList.add('active');
        game.paused = true;
        renderAchievements();
    }
}

function renderAchievements() {
    const container = document.getElementById('achievementsList');
    if (!container) return;
    
    container.innerHTML = '';
    achievementList.forEach(ach => {
        const isUnlocked = game.achievements[ach.id];
        const achDiv = document.createElement('div');
        achDiv.className = 'achievement-item';
        if (isUnlocked) achDiv.classList.add('unlocked');
        
        achDiv.innerHTML = `
            <div class="achievement-header">
                <div class="achievement-icon">🏆</div>
                <div class="achievement-name">${ach.name}</div>
            </div>
            <div class="achievement-desc">${ach.desc}</div>
            ${ach.reward > 0 ? `<div class="achievement-reward">Recompensa: ${ach.reward} Gold</div>` : ''}
            <div class="achievement-status">${isUnlocked ? '✓ Desbloqueado' : 'Bloqueado'}</div>
        `;
        
        container.appendChild(achDiv);
    });
}

// ===== HERO SELECTION =====
document.querySelectorAll('.hero-card').forEach(card => {
    card.addEventListener('click', function() {
        document.querySelectorAll('.hero-card').forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        game.selectedHero = this.dataset.hero;
        const startBtn = document.getElementById('startGameBtn');
        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = 'INICIAR JOGO';
        }
    });
});

document.querySelectorAll('.difficulty-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        game.difficulty = this.dataset.difficulty;
    });
});

const startGameBtn = document.getElementById('startGameBtn');
if (startGameBtn) {
    startGameBtn.addEventListener('click', function() {
        if (!game.selectedHero) return;
        
        const heroSelection = document.getElementById('heroSelection');
        const gameContainer = document.getElementById('gameContainer');
        
        if (heroSelection) heroSelection.style.display = 'none';
        if (gameContainer) gameContainer.style.display = 'block';
        
        loadGame();
        init();
        requestAnimationFrame(gameLoop);
    });
}

// ===== EVENT LISTENERS =====
window.addEventListener('keydown', e => {
    game.keys[e.key] = true;
    if (e.key === '1') useSkill(0);
    if (e.key === '2') useSkill(1);
    if (e.key === '3') useSkill(2);
    if (e.key === '4') useSkill(3);
    if (e.key === 'b' || e.key === 'B') toggleShop();
});

window.addEventListener('keyup', e => {
    game.keys[e.key] = false;
});

canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
    const mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);
    if (game.player) {
        game.player.angle = Math.atan2(mouseY - game.player.y, mouseX - game.player.x);
    }
});

// Joystick Mobile
const joystickBase = document.querySelector('.joystick-base');
const joystickStick = document.querySelector('.joystick-stick');

if (joystickBase && joystickStick) {
    joystickBase.addEventListener('touchstart', e => {
        e.preventDefault();
        game.joystick.active = true;
    });
    
    joystickBase.addEventListener('touchmove', e => {
        e.preventDefault();
        if (!game.joystick.active) return;
        
        const touch = e.touches[0];
        const rect = joystickBase.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        let dx = touch.clientX - centerX;
        let dy = touch.clientY - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = rect.width / 2 - 25;
        
        if (distance > maxDistance) {
            dx = (dx / distance) * maxDistance;
            dy = (dy / distance) * maxDistance;
        }
        
        joystickStick.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
        game.joystick.x = dx / maxDistance;
        game.joystick.y = dy / maxDistance;
    });
    
    joystickBase.addEventListener('touchend', () => {
        game.joystick.active = false;
        game.joystick.x = 0;
        game.joystick.y = 0;
        joystickStick.style.transform = 'translate(-50%, -50%)';
    });
}

canvas.addEventListener('touchstart', e => {
    const t = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const x = (t.clientX - rect.left) * (canvas.width / rect.width);
    const y = (t.clientY - rect.top) * (canvas.height / rect.height);
    if (game.player) {
        game.player.angle = Math.atan2(y - game.player.y, x - game.player.x);
    }
});

// Initialize
loadGame();
displayHighScore();