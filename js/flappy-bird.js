// Flappy Bird Game
let flappyBirdState = {
    canvas: null,
    ctx: null,
    bird: { x: 50, y: 150, radius: 15, velocityY: 0 },
    pipes: [],
    score: 0,
    gameRunning: false,
    gameOver: false,
    animationId: null,
    gravity: 0.5,
    jumpPower: -12,
    pipeSpeed: 4,
    gapSize: 150,
    pipeFrequency: 100
};

function initFlappyBird() {
    flappyBirdState.canvas = document.getElementById('gameCanvas');
    flappyBirdState.ctx = flappyBirdState.canvas.getContext('2d');
    flappyBirdState.canvas.width = window.innerWidth;
    flappyBirdState.canvas.height = window.innerHeight - 80;
    
    // Reset state
    flappyBirdState.bird = { x: 50, y: 150, radius: 15, velocityY: 0 };
    flappyBirdState.pipes = [];
    flappyBirdState.score = 0;
    flappyBirdState.gameRunning = true;
    flappyBirdState.gameOver = false;
    flappyBirdState.pipeFrequency = 100;
    
    document.addEventListener('click', handleFlappyBirdClick);
    document.addEventListener('keydown', handleFlappyBirdKeydown);
    window.addEventListener('resize', resizeFlappyBirdCanvas);
    
    flappyBirdGameLoop();
}

function handleFlappyBirdClick() {
    if (flappyBirdState.gameRunning && !flappyBirdState.gameOver) {
        flappyBirdState.bird.velocityY = flappyBirdState.jumpPower;
    }
}

function handleFlappyBirdKeydown(e) {
    if (e.code === 'Space') {
        e.preventDefault();
        if (flappyBirdState.gameRunning && !flappyBirdState.gameOver) {
            flappyBirdState.bird.velocityY = flappyBirdState.jumpPower;
        }
    }
}

function resizeFlappyBirdCanvas() {
    if (flappyBirdState.canvas) {
        flappyBirdState.canvas.width = window.innerWidth;
        flappyBirdState.canvas.height = window.innerHeight - 80;
    }
}

function updateFlappyBird() {
    if (!flappyBirdState.gameRunning) return;
    
    // Apply gravity
    flappyBirdState.bird.velocityY += flappyBirdState.gravity;
    flappyBirdState.bird.y += flappyBirdState.bird.velocityY;
    
    // Generate pipes
    if (flappyBirdState.pipeFrequency <= 0) {
        const gapY = Math.random() * (flappyBirdState.canvas.height - flappyBirdState.gapSize - 50) + 25;
        flappyBirdState.pipes.push({
            x: flappyBirdState.canvas.width,
            gapY: gapY,
            width: 60,
            scored: false
        });
        flappyBirdState.pipeFrequency = 100;
    }
    flappyBirdState.pipeFrequency--;
    
    // Update pipes
    for (let i = 0; i < flappyBirdState.pipes.length; i++) {
        flappyBirdState.pipes[i].x -= flappyBirdState.pipeSpeed;
        
        // Check if bird passed pipe
        if (flappyBirdState.pipes[i].x + flappyBirdState.pipes[i].width < flappyBirdState.bird.x && !flappyBirdState.pipes[i].scored) {
            flappyBirdState.pipes[i].scored = true;
            flappyBirdState.score++;
        }
        
        // Check collision
        if (flappyBirdState.bird.x + flappyBirdState.bird.radius > flappyBirdState.pipes[i].x &&
            flappyBirdState.bird.x - flappyBirdState.bird.radius < flappyBirdState.pipes[i].x + flappyBirdState.pipes[i].width) {
            
            if (flappyBirdState.bird.y - flappyBirdState.bird.radius < flappyBirdState.pipes[i].gapY ||
                flappyBirdState.bird.y + flappyBirdState.bird.radius > flappyBirdState.pipes[i].gapY + flappyBirdState.gapSize) {
                flappyBirdGameOver();
                return;
            }
        }
        
        // Remove off-screen pipes
        if (flappyBirdState.pipes[i].x < -60) {
            flappyBirdState.pipes.splice(i, 1);
        }
    }
    
    // Check boundaries
    if (flappyBirdState.bird.y - flappyBirdState.bird.radius < 0 || flappyBirdState.bird.y + flappyBirdState.bird.radius > flappyBirdState.canvas.height) {
        flappyBirdGameOver();
    }
}

function drawFlappyBird() {
    const ctx = flappyBirdState.ctx;
    const canvas = flappyBirdState.canvas;
    
    // Draw sky
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw pipes
    ctx.fillStyle = '#228B22';
    for (let pipe of flappyBirdState.pipes) {
        // Top pipe
        ctx.fillRect(pipe.x, 0, pipe.width, pipe.gapY);
        // Bottom pipe
        ctx.fillRect(pipe.x, pipe.gapY + flappyBirdState.gapSize, pipe.width, canvas.height - (pipe.gapY + flappyBirdState.gapSize));
    }
    
    // Draw bird
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(flappyBirdState.bird.x, flappyBirdState.bird.y, flappyBirdState.bird.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(flappyBirdState.bird.x - 5, flappyBirdState.bird.y - 3, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 32px Arial';
    ctx.fillText('Score: ' + flappyBirdState.score, 20, 50);
}

function flappyBirdGameLoop() {
    updateFlappyBird();
    drawFlappyBird();
    flappyBirdState.animationId = requestAnimationFrame(flappyBirdGameLoop);
}

function flappyBirdGameOver() {
    flappyBirdState.gameRunning = false;
    flappyBirdState.gameOver = true;
    showGameOverMenu('Flappy Bird', flappyBirdState.score, 'flappy-bird');
}

function stopFlappyBird() {
    if (flappyBirdState.animationId) {
        cancelAnimationFrame(flappyBirdState.animationId);
    }
    document.removeEventListener('click', handleFlappyBirdClick);
    document.removeEventListener('keydown', handleFlappyBirdKeydown);
    window.removeEventListener('resize', resizeFlappyBirdCanvas);
}