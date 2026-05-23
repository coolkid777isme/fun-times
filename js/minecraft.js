// Minecraft-like Game
let minecraftState = {
    canvas: null,
    ctx: null,
    blocks: [],
    selectedBlock: 1,
    score: 0,
    gameRunning: false,
    animationId: null,
    blockSize: 40,
    currentTool: 'place' // 'place' or 'destroy'
};

const blockTypes = {
    0: { name: 'Air', color: '#87CEEB' },
    1: { name: 'Grass', color: '#228B22' },
    2: { name: 'Dirt', color: '#8B4513' },
    3: { name: 'Stone', color: '#808080' },
    4: { name: 'Wood', color: '#654321' },
    5: { name: 'Diamond', color: '#00CED1' },
    6: { name: 'Gold', color: '#FFD700' }
};

function initMinecraft() {
    minecraftState.canvas = document.getElementById('gameCanvas');
    minecraftState.ctx = minecraftState.canvas.getContext('2d');
    minecraftState.canvas.width = window.innerWidth;
    minecraftState.canvas.height = window.innerHeight - 80;
    
    // Reset state
    minecraftState.blocks = [];
    minecraftState.score = 0;
    minecraftState.gameRunning = true;
    minecraftState.selectedBlock = 1;
    
    // Initialize terrain
    generateMinecraftTerrain();
    
    document.addEventListener('click', handleMinecraftClick);
    document.addEventListener('keydown', handleMinecraftKeydown);
    window.addEventListener('resize', resizeMinecraftCanvas);
    
    minecraftGameLoop();
}

function generateMinecraftTerrain() {
    const cols = Math.ceil(minecraftState.canvas.width / minecraftState.blockSize);
    const rows = Math.ceil(minecraftState.canvas.height / minecraftState.blockSize);
    
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            let blockType = 1; // Grass by default
            if (y > rows - 5) {
                blockType = 2; // Dirt
            }
            if (y > rows - 10) {
                blockType = 3; // Stone
            }
            minecraftState.blocks.push({ x, y, type: blockType });
        }
    }
}

function handleMinecraftClick(e) {
    if (!minecraftState.gameRunning) return;
    
    const rect = minecraftState.canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    const col = Math.floor(clickX / minecraftState.blockSize);
    const row = Math.floor(clickY / minecraftState.blockSize);
    
    for (let block of minecraftState.blocks) {
        if (block.x === col && block.y === row) {
            if (e.button === 0) {
                // Left click - place
                block.type = minecraftState.selectedBlock;
                minecraftState.score += 5;
            } else if (e.button === 2) {
                // Right click - destroy
                block.type = 0;
                minecraftState.score += 2;
            }
            break;
        }
    }
}

function handleMinecraftKeydown(e) {
    if (e.key >= '1' && e.key <= '6') {
        minecraftState.selectedBlock = parseInt(e.key);
    }
}

function resizeMinecraftCanvas() {
    if (minecraftState.canvas) {
        minecraftState.canvas.width = window.innerWidth;
        minecraftState.canvas.height = window.innerHeight - 80;
        generateMinecraftTerrain();
    }
}

function drawMinecraft() {
    const ctx = minecraftState.ctx;
    const canvas = minecraftState.canvas;
    const blockSize = minecraftState.blockSize;
    
    // Clear canvas
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw blocks
    for (let block of minecraftState.blocks) {
        const x = block.x * blockSize;
        const y = block.y * blockSize;
        
        if (block.type !== 0) {
            ctx.fillStyle = blockTypes[block.type].color;
            ctx.fillRect(x, y, blockSize, blockSize);
            
            // Draw border
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, blockSize, blockSize);
        }
    }
    
    // Draw UI
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(10, 10, 300, 100);
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px Arial';
    ctx.fillText('Score: ' + minecraftState.score, 20, 35);
    ctx.fillText('Selected: ' + blockTypes[minecraftState.selectedBlock].name, 20, 60);
    ctx.fillText('Press 1-6 to change block', 20, 85);
}

function minecraftGameLoop() {
    drawMinecraft();
    minecraftState.animationId = requestAnimationFrame(minecraftGameLoop);
}

function stopMinecraft() {
    if (minecraftState.animationId) {
        cancelAnimationFrame(minecraftState.animationId);
    }
    document.removeEventListener('click', handleMinecraftClick);
    document.removeEventListener('keydown', handleMinecraftKeydown);
    window.removeEventListener('resize', resizeMinecraftCanvas);
    document.removeEventListener('contextmenu', (e) => e.preventDefault());
}