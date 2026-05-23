// Menu Navigation
function startGame(gameName) {
    const menuContainer = document.getElementById('menuContainer');
    const gameContainer = document.getElementById('gameContainer');
    const gameTitle = document.getElementById('gameTitle');

    // Hide menu, show game
    menuContainer.style.display = 'none';
    gameContainer.style.display = 'flex';

    // Set game title and initialize appropriate game
    switch(gameName) {
        case 'flappy-bird':
            gameTitle.textContent = '🐦 Flappy Bird';
            initFlappyBird();
            break;
        case 'minecraft':
            gameTitle.textContent = '⛏️ Minecraft-like';
            initMinecraft();
            break;
        case 'bitlife':
            gameTitle.textContent = '👤 BitLife';
            initBitLife();
            break;
        case 'core-ball':
            gameTitle.textContent = '⚽ Core Ball';
            initCoreBall();
            break;
        case 'circlO':
            gameTitle.textContent = '⭕ CirclO';
            initCirclO();
            break;
    }
}

function backToMenu() {
    const menuContainer = document.getElementById('menuContainer');
    const gameContainer = document.getElementById('gameContainer');

    // Stop current game
    stopCurrentGame();

    // Show menu, hide game
    menuContainer.style.display = 'flex';
    gameContainer.style.display = 'none';
}

function stopCurrentGame() {
    try {
        stopFlappyBird();
    } catch (e) {}
    try {
        stopMinecraft();
    } catch (e) {}
    try {
        stopBitLife();
    } catch (e) {}
    try {
        stopCoreBall();
    } catch (e) {}
    try {
        stopCirclO();
    } catch (e) {}
}

function showGameOverMenu(gameName, score, gameId) {
    const gameContainer = document.getElementById('gameContainer');
    const canvas = document.getElementById('gameCanvas');

    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    `;

    const gameOverBox = document.createElement('div');
    gameOverBox.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 15px;
        text-align: center;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;

    gameOverBox.innerHTML = `
        <h2 style="font-size: 32px; margin-bottom: 20px; color: #333;">Game Over!</h2>
        <p style="font-size: 24px; margin-bottom: 30px; color: #666;">Score: ${score}</p>
        <button onclick="location.reload()" style="
            padding: 12px 30px;
            margin: 10px;
            font-size: 16px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
        ">Play Again</button>
        <button onclick="backToMenu()" style="
            padding: 12px 30px;
            margin: 10px;
            font-size: 16px;
            background: #764ba2;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
        ">Back to Menu</button>
    `;

    overlay.appendChild(gameOverBox);
    gameContainer.appendChild(overlay);
}