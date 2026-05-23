// BitLife Game
let bitlifeState = {
    canvas: null,
    ctx: null,
    gameRunning: false,
    animationId: null,
    age: 0,
    health: 100,
    happiness: 100,
    money: 1000,
    education: 0,
    career: 'Unemployed',
    relationships: 0,
    events: [],
    currentEventIndex: 0,
    gameLog: []
};

const bitlifeEvents = [
    { text: 'You were born!', happiness: 10, health: 100 },
    { text: 'Started school', happiness: 5, education: 10 },
    { text: 'Found $50', money: 50, happiness: 10 },
    { text: 'Made a friend', relationships: 1, happiness: 20 },
    { text: 'Got a job!', money: 200, happiness: 15 },
    { text: 'Promotion at work!', money: 500, happiness: 30 },
    { text: 'Had an argument', happiness: -20, relationships: -1 },
    { text: 'Went to college', education: 30, money: -2000, happiness: 5 },
    { text: 'Got married!', relationships: 5, happiness: 50 },
    { text: 'Had a child', happiness: 40, money: -1000 },
    { text: 'Won the lottery!', money: 10000, happiness: 100 },
    { text: 'Lost a job', money: -500, happiness: -30 },
    { text: 'Got sick', health: -30, happiness: -20 },
    { text: 'Vacation time', happiness: 40, health: 20 },
    { text: 'Graduated!', education: 50, happiness: 30, money: 1000 }
];

function initBitLife() {
    bitlifeState.canvas = document.getElementById('gameCanvas');
    bitlifeState.ctx = bitlifeState.canvas.getContext('2d');
    bitlifeState.canvas.width = window.innerWidth;
    bitlifeState.canvas.height = window.innerHeight - 80;
    
    // Reset state
    bitlifeState.age = 0;
    bitlifeState.health = 100;
    bitlifeState.happiness = 100;
    bitlifeState.money = 1000;
    bitlifeState.education = 0;
    bitlifeState.relationships = 0;
    bitlifeState.gameLog = [];
    bitlifeState.currentEventIndex = 0;
    bitlifeState.gameRunning = true;
    
    document.addEventListener('click', handleBitLifeClick);
    document.addEventListener('keydown', handleBitLifeKeydown);
    window.addEventListener('resize', resizeBitLifeCanvas);
    
    bitlifeGameLoop();
}

function handleBitLifeClick() {
    if (bitlifeState.gameRunning) {
        advanceBitLifeYear();
    }
}

function handleBitLifeKeydown(e) {
    if (e.code === 'Space') {
        e.preventDefault();
        advanceBitLifeYear();
    }
}

function resizeBitLifeCanvas() {
    if (bitlifeState.canvas) {
        bitlifeState.canvas.width = window.innerWidth;
        bitlifeState.canvas.height = window.innerHeight - 80;
    }
}

function advanceBitLifeYear() {
    bitlifeState.age++;
    
    // Random event
    const randomEvent = bitlifeEvents[Math.floor(Math.random() * bitlifeEvents.length)];
    
    // Apply event effects
    bitlifeState.health = Math.max(0, Math.min(100, bitlifeState.health + (randomEvent.health || 0)));
    bitlifeState.happiness = Math.max(0, Math.min(100, bitlifeState.happiness + (randomEvent.happiness || 0)));
    bitlifeState.money = Math.max(0, bitlifeState.money + (randomEvent.money || 0));
    bitlifeState.education = Math.min(100, bitlifeState.education + (randomEvent.education || 0));
    bitlifeState.relationships = Math.max(0, bitlifeState.relationships + (randomEvent.relationships || 0));
    
    // Add to log
    bitlifeState.gameLog.push({
        age: bitlifeState.age,
        event: randomEvent.text,
        stats: { ...bitlifeState }
    });
    
    // Check if alive
    if (bitlifeState.health <= 0 || bitlifeState.age > 120) {
        bitlifeGameOver();
    }
}

function drawBitLifeUI() {
    const ctx = bitlifeState.ctx;
    const canvas = bitlifeState.canvas;
    
    // Clear canvas
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Title
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 32px Arial';
    ctx.fillText('BitLife Simulator', canvas.width / 2 - 120, 50);
    
    // Stats
    ctx.font = 'bold 20px Arial';
    ctx.fillStyle = '#00ff00';
    ctx.fillText(`Age: ${bitlifeState.age}`, 50, 120);
    
    ctx.fillStyle = '#ff6b6b';
    ctx.fillText(`Health: ${bitlifeState.health}%`, 50, 160);
    
    ctx.fillStyle = '#ffd93d';
    ctx.fillText(`Happiness: ${bitlifeState.happiness}%`, 50, 200);
    
    ctx.fillStyle = '#6bcf7f';
    ctx.fillText(`Money: $${bitlifeState.money}`, 50, 240);
    
    ctx.fillStyle = '#4d96ff';
    ctx.fillText(`Education: ${bitlifeState.education}%`, 50, 280);
    
    ctx.fillStyle = '#ff69b4';
    ctx.fillText(`Relationships: ${bitlifeState.relationships}`, 50, 320);
    
    // Recent events
    ctx.font = '14px Arial';
    ctx.fillStyle = '#fff';
    ctx.fillText('Recent Events:', 50, 380);
    
    const startIdx = Math.max(0, bitlifeState.gameLog.length - 5);
    for (let i = startIdx; i < bitlifeState.gameLog.length; i++) {
        const log = bitlifeState.gameLog[i];
        ctx.fillText(`Age ${log.age}: ${log.event}`, 70, 410 + (i - startIdx) * 25);
    }
    
    // Instructions
    ctx.fillStyle = '#aaa';
    ctx.font = '14px Arial';
    ctx.fillText('Click or Press SPACE to advance year', 50, canvas.height - 30);
}

function bitlifeGameLoop() {
    drawBitLifeUI();
    bitlifeState.animationId = requestAnimationFrame(bitlifeGameLoop);
}

function bitlifeGameOver() {
    bitlifeState.gameRunning = false;
    const finalScore = bitlifeState.money + (bitlifeState.relationships * 100) + (bitlifeState.age * 10);
    showGameOverMenu('BitLife', finalScore, 'bitlife');
}

function stopBitLife() {
    if (bitlifeState.animationId) {
        cancelAnimationFrame(bitlifeState.animationId);
    }
    document.removeEventListener('click', handleBitLifeClick);
    document.removeEventListener('keydown', handleBitLifeKeydown);
    window.removeEventListener('resize', resizeBitLifeCanvas);
}