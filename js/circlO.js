// CirclO Game
let circlOState = {
    canvas: null,
    ctx: null,
    playerCircle: { x: 0, y: 0, radius: 20, color: '#3498db' },
    collectibles: [],
    enemies: [],
    score: 0,
    level: 1,
    gameRunning: false,
    animationId: null,
    speed: 5
};

function initCirclO() {
    circlOState.canvas = document.getElementById('gameCanvas');
    circlOState.ctx = circlOState.canvas.getContext('2d');
    circlOState.canvas.width = window.innerWidth;
    circlOState.canvas.height = window.innerHeight - 80;
    
    // Reset state
    circlOState.playerCircle = {
        x: circlOState.canvas.width / 2,
        y: circlOState.canvas.height / 2,
        radius: 20,
        color: '#3498db'
    };
    circlOState.collectibles = [];
    circlOState.enemies = [];
    circlOState.score = 0;
    circlOState.level = 1;
    circlOState.gameRunning = true;
    
    // Generate initial collectibles and enemies
    for (let i = 0; i < 5; i++) {
        circlOState.collectibles.push({
            x: Math.random() * circlOState.canvas.width,
            y: Math.random() * circlOState.canvas.height,
            radius: 10,
            color: '#f39c12'
        });
    }
    
    for (let i = 0; i < circlOState.level; i++) {
        circlOState.enemies.push({
            x: Math.random() * circlOState.canvas.width,
            y: Math.random() * circlOState.canvas.height,
            radius: 15,
            color: '#e74c3c',
            velocityX: (Math.random() - 0.5) * 3,
            velocityY: (Math.random() - 0.5) * 3
        });
    }
    
    document.addEventListener('mousemove', handleCirclOMouseMove);
    window.addEventListener('resize', resizeCirclOCanvas);
    
    circlOGameLoop();
}

function handleCirclOMouseMove(e) {
    const rect = circlOState.canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const dx = mouseX - circlOState.playerCircle.x;
    const dy = mouseY - circlOState.playerCircle.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > circlOState.speed) {
        circlOState.playerCircle.x += (dx / distance) * circlOState.speed;
        circlOState.playerCircle.y += (dy / distance) * circlOState.speed;
    }
}

function resizeCirclOCanvas() {
    if (circlOState.canvas) {
        circlOState.canvas.width = window.innerWidth;
        circlOState.canvas.height = window.innerHeight - 80;
    }
}

function updateCirclO() {
    if (!circlOState.gameRunning) return;
    
    // Update enemies
    for (let enemy of circlOState.enemies) {
        enemy.x += enemy.velocityX;
        enemy.y += enemy.velocityY;
        
        // Bounce off walls
        if (enemy.x - enemy.radius < 0 || enemy.x + enemy.radius > circlOState.canvas.width) {
            enemy.velocityX *= -1;
        }
        if (enemy.y - enemy.radius < 0 || enemy.y + enemy.radius > circlOState.canvas.height) {
            enemy.velocityY *= -1;
        }
        
        // Check collision with player
        const dx = enemy.x - circlOState.playerCircle.x;
        const dy = enemy.y - circlOState.playerCircle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < circlOState.playerCircle.radius + enemy.radius) {
            circlOGameOver();
            return;
        }
    }
    
    // Check collectibles
    for (let i = 0; i < circlOState.collectibles.length; i++) {
        const collectible = circlOState.collectibles[i];
        const dx = collectible.x - circlOState.playerCircle.x;
        const dy = collectible.y - circlOState.playerCircle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < circlOState.playerCircle.radius + collectible.radius) {
            circlOState.collectibles.splice(i, 1);
            circlOState.score += 10;
            circlOState.playerCircle.radius += 2;
            
            // Generate new collectible
            circlOState.collectibles.push({
                x: Math.random() * circlOState.canvas.width,
                y: Math.random() * circlOState.canvas.height,
                radius: 10,
                color: '#f39c12'
            });
            
            // Level up every 50 points
            if (circlOState.score % 50 === 0) {
                circlOState.level++;
                circlOState.enemies.push({
                    x: Math.random() * circlOState.canvas.width,
                    y: Math.random() * circlOState.canvas.height,
                    radius: 15,
                    color: '#e74c3c',
                    velocityX: (Math.random() - 0.5) * 3,
                    velocityY: (Math.random() - 0.5) * 3
                });
            }
        }
    }
}

function drawCirclO() {
    const ctx = circlOState.ctx;
    const canvas = circlOState.canvas;
    
    // Clear canvas
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#0f0c29');
    gradient.addColorStop(0.5, '#302b63');
    gradient.addColorStop(1, '#24243e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw collectibles
    for (let collectible of circlOState.collectibles) {
        ctx.fillStyle = collectible.color;
        ctx.beginPath();
        ctx.arc(collectible.x, collectible.y, collectible.radius, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Draw enemies
    for (let enemy of circlOState.enemies) {
        ctx.fillStyle = enemy.color;
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Draw player
    ctx.fillStyle = circlOState.playerCircle.color;
    ctx.beginPath();
    ctx.arc(circlOState.playerCircle.x, circlOState.playerCircle.y, circlOState.playerCircle.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw UI
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 24px Arial';
    ctx.fillText('Score: ' + circlOState.score, 20, 40);
    ctx.fillText('Level: ' + circlOState.level, 20, 70);
}

function circlOGameLoop() {
    updateCirclO();
    drawCirclO();
    circlOState.animationId = requestAnimationFrame(circlOGameLoop);
}

function circlOGameOver() {
    circlOState.gameRunning = false;
    showGameOverMenu('CirclO', circlOState.score, 'circlO');
}

function stopCirclO() {
    if (circlOState.animationId) {
        cancelAnimationFrame(circlOState.animationId);
    }
    document.removeEventListener('mousemove', handleCirclOMouseMove);
    window.removeEventListener('resize', resizeCirclOCanvas);
}