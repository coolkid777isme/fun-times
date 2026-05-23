// Core Ball Game
let coreballState = {
    canvas: null,
    ctx: null,
    ball: { x: 0, y: 0, radius: 15, velocityX: 0, velocityY: 0 },
    platforms: [],
    score: 0,
    gameRunning: false,
    gameOver: false,
    animationId: null,
    gravity: 0.5,
    friction: 0.99,
    mouseX: 0,
    mouseY: 0
};

function initCoreBall() {
    coreballState.canvas = document.getElementById('gameCanvas');
    coreballState.ctx = coreballState.canvas.getContext('2d');
    coreballState.canvas.width = window.innerWidth;
    coreballState.canvas.height = window.innerHeight - 80;
    
    // Reset state
    coreballState.ball = {
        x: coreballState.canvas.width / 2,
        y: 50,
        radius: 15,
        velocityX: 0,
        velocityY: 0
    };
    coreballState.platforms = [];
    coreballState.score = 0;
    coreballState.gameRunning = true;
    coreballState.gameOver = false;
    
    // Create platforms
    for (let i = 0; i < 8; i++) {
        coreballState.platforms.push({
            x: Math.random() * (coreballState.canvas.width - 80),
            y: i * 80 + 100,
            width: 80,
            height: 15,
            active: true
        });
    }
    
    document.addEventListener('mousemove', handleCoreballMouseMove);
    window.addEventListener('resize', resizeCoreballCanvas);
    
    coreballGameLoop();
}

function handleCoreballMouseMove(e) {
    const rect = coreballState.canvas.getBoundingClientRect();
    coreballState.mouseX = e.clientX - rect.left;
    coreballState.mouseY = e.clientY - rect.top;
}

function resizeCoreballCanvas() {
    if (coreballState.canvas) {
        coreballState.canvas.width = window.innerWidth;
        coreballState.canvas.height = window.innerHeight - 80;
    }
}

function updateCoreBall() {
    if (!coreballState.gameRunning) return;
    
    // Apply gravity
    coreballState.ball.velocityY += coreballState.gravity;
    
    // Apply friction
    coreballState.ball.velocityX *= coreballState.friction;
    
    // Update position
    coreballState.ball.x += coreballState.ball.velocityX;
    coreballState.ball.y += coreballState.ball.velocityY;
    
    // Boundary collision
    if (coreballState.ball.x - coreballState.ball.radius < 0) {
        coreballState.ball.x = coreballState.ball.radius;
        coreballState.ball.velocityX *= -0.8;
    }
    if (coreballState.ball.x + coreballState.ball.radius > coreballState.canvas.width) {
        coreballState.ball.x = coreballState.canvas.width - coreballState.ball.radius;
        coreballState.ball.velocityX *= -0.8;
    }
    
    // Platform collision
    for (let platform of coreballState.platforms) {
        if (platform.active &&
            coreballState.ball.x > platform.x &&
            coreballState.ball.x < platform.x + platform.width &&
            coreballState.ball.y + coreballState.ball.radius > platform.y &&
            coreballState.ball.y + coreballState.ball.radius < platform.y + platform.height &&
            coreballState.ball.velocityY >= 0) {
            
            coreballState.ball.velocityY = -15;
            coreballState.ball.y = platform.y - coreballState.ball.radius;
            
            // Add horizontal velocity based on where ball hit platform
            const hitPos = (coreballState.ball.x - platform.x) / platform.width;
            coreballState.ball.velocityX = (hitPos - 0.5) * 10;
            
            platform.active = false;
            coreballState.score += 10;
        }
    }
    
    // Game over if ball falls
    if (coreballState.ball.y > coreballState.canvas.height) {
        coreballGameOver();
    }
    
    // Generate new platforms if needed
    const lowestPlatform = Math.max(...coreballState.platforms.map(p => p.y));
    if (lowestPlatform < coreballState.canvas.height + 100) {
        coreballState.platforms.push({
            x: Math.random() * (coreballState.canvas.width - 80),
            y: lowestPlatform + 80,
            width: 80,
            height: 15,
            active: true
        });
    }
}

function drawCoreBall() {
    const ctx = coreballState.ctx;
    const canvas = coreballState.canvas;
    
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw platforms
    for (let platform of coreballState.platforms) {
        if (platform.active) {
            ctx.fillStyle = '#16a085';
        } else {
            ctx.fillStyle = '#555';
        }
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
    }
    
    // Draw ball
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(coreballState.ball.x, coreballState.ball.y, coreballState.ball.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 24px Arial';
    ctx.fillText('Score: ' + coreballState.score, 10, 40);
}

function coreballGameLoop() {
    updateCoreBall();
    drawCoreBall();
    coreballState.animationId = requestAnimationFrame(coreballGameLoop);
}

function coreballGameOver() {
    coreballState.gameRunning = false;
    coreballState.gameOver = true;
    showGameOverMenu('Core Ball', coreballState.score, 'core-ball');
}

function stopCoreBall() {
    if (coreballState.animationId) {
        cancelAnimationFrame(coreballState.animationId);
    }
    document.removeEventListener('mousemove', handleCoreballMouseMove);
    window.removeEventListener('resize', resizeCoreballCanvas);
}