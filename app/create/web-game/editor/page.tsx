"use client"

import { useSearchParams } from "next/navigation"
import { CreditsTracker } from "@/lib/credits-tracker"
import { AuthGuard } from "@/components/auth-guard"
import { EmbotChat } from "@/components/embot-chat"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Play,
  Save,
  Download,
  Settings,
  FolderOpen,
  ImageIcon,
  Code,
  Eye,
  Smartphone,
  Monitor,
  Tablet,
  ArrowLeft,
  Sparkles,
  Plus,
  FileText,
  X,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

interface ProjectFile {
  name: string
  content: string
  type: string
}

const gameTemplates = {
  "space-shooter": {
    name: "Space Shooter",
    files: [
      {
        name: "index.html",
        type: "html",
        content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Space Shooter Game</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="gameContainer">
        <canvas id="gameCanvas" width="800" height="600"></canvas>
        <div id="gameUI">
            <div id="score">Score: <span id="scoreValue">0</span></div>
            <div id="lives">Lives: <span id="livesValue">3</span></div>
        </div>
        <div id="gameOver" class="hidden">
            <h2>Game Over!</h2>
            <p>Final Score: <span id="finalScore">0</span></p>
            <button onclick="restartGame()">Play Again</button>
        </div>
    </div>
    <script src="game.js"></script>
</body>
</html>`,
      },
      {
        name: "style.css",
        type: "css",
        content: `body {
    margin: 0;
    padding: 0;
    background: linear-gradient(to bottom, #000428, #004e92);
    font-family: 'Arial', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    overflow: hidden;
}

#gameContainer {
    position: relative;
    border: 2px solid #00ffff;
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
}

#gameCanvas {
    background: radial-gradient(ellipse at center, #001122 0%, #000000 100%);
    display: block;
}

#gameUI {
    position: absolute;
    top: 10px;
    left: 10px;
    color: #00ffff;
    font-size: 18px;
    font-weight: bold;
    text-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
}

#score, #lives {
    margin-bottom: 10px;
}

#gameOver {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.9);
    color: #00ffff;
    padding: 30px;
    border-radius: 10px;
    text-align: center;
    border: 2px solid #00ffff;
}

#gameOver.hidden {
    display: none;
}

#gameOver button {
    background: #00ffff;
    color: #000;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    margin-top: 15px;
}

#gameOver button:hover {
    background: #00cccc;
}`,
      },
      {
        name: "game.js",
        type: "javascript",
        content: `const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game variables
let player = {
    x: canvas.width / 2 - 25,
    y: canvas.height - 60,
    width: 50,
    height: 40,
    speed: 5
};

let bullets = [];
let enemies = [];
let particles = [];
let score = 0;
let lives = 3;
let gameRunning = true;

// Input handling
let keys = {};
document.addEventListener('keydown', (e) => keys[e.key] = true);
document.addEventListener('keyup', (e) => keys[e.key] = false);

// Game functions
function createBullet() {
    bullets.push({
        x: player.x + player.width / 2 - 2,
        y: player.y,
        width: 4,
        height: 10,
        speed: 7
    });
}

function createEnemy() {
    enemies.push({
        x: Math.random() * (canvas.width - 40),
        y: -40,
        width: 40,
        height: 30,
        speed: 2 + Math.random() * 2
    });
}

function createParticle(x, y) {
    for (let i = 0; i < 8; i++) {
        particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            life: 30,
            maxLife: 30
        });
    }
}

function update() {
    if (!gameRunning) return;

    // Player movement
    if (keys['ArrowLeft'] && player.x > 0) player.x -= player.speed;
    if (keys['ArrowRight'] && player.x < canvas.width - player.width) player.x += player.speed;
    if (keys[' ']) {
        if (bullets.length < 5) createBullet();
    }

    // Update bullets
    bullets.forEach((bullet, index) => {
        bullet.y -= bullet.speed;
        if (bullet.y < 0) bullets.splice(index, 1);
    });

    // Update enemies
    enemies.forEach((enemy, index) => {
        enemy.y += enemy.speed;
        if (enemy.y > canvas.height) {
            enemies.splice(index, 1);
            lives--;
            if (lives <= 0) gameOver();
        }
    });

    // Update particles
    particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;
        if (particle.life <= 0) particles.splice(index, 1);
    });

    // Collision detection
    bullets.forEach((bullet, bulletIndex) => {
        enemies.forEach((enemy, enemyIndex) => {
            if (bullet.x < enemy.x + enemy.width &&
                bullet.x + bullet.width > enemy.x &&
                bullet.y < enemy.y + enemy.height &&
                bullet.y + bullet.height > enemy.y) {
                
                createParticle(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);
                bullets.splice(bulletIndex, 1);
                enemies.splice(enemyIndex, 1);
                score += 10;
                document.getElementById('scoreValue').textContent = score;
            }
        });
    });

    // Player-enemy collision
    enemies.forEach((enemy, index) => {
        if (player.x < enemy.x + enemy.width &&
            player.x + player.width > enemy.x &&
            player.y < enemy.y + enemy.height &&
            player.y + player.height > enemy.y) {
            
            enemies.splice(index, 1);
            lives--;
            document.getElementById('livesValue').textContent = lives;
            if (lives <= 0) gameOver();
        }
    });

    // Spawn enemies
    if (Math.random() < 0.02) createEnemy();
}

function draw() {
    // Clear canvas
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw stars
    ctx.fillStyle = 'white';
    for (let i = 0; i < 100; i++) {
        ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1, 1);
    }

    // Draw player
    ctx.fillStyle = '#00ffff';
    ctx.fillRect(player.x, player.y, player.width, player.height);
    
    // Draw player details
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(player.x + 20, player.y - 5, 10, 5);

    // Draw bullets
    ctx.fillStyle = '#ffff00';
    bullets.forEach(bullet => {
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    });

    // Draw enemies
    ctx.fillStyle = '#ff0000';
    enemies.forEach(enemy => {
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
    });

    // Draw particles
    particles.forEach(particle => {
        ctx.fillStyle = \`rgba(255, 255, 0, \${particle.life / particle.maxLife})\`;
        ctx.fillRect(particle.x, particle.y, 3, 3);
    });
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

function gameOver() {
    gameRunning = false;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOver').classList.remove('hidden');
}

function restartGame() {
    gameRunning = true;
    score = 0;
    lives = 3;
    bullets = [];
    enemies = [];
    particles = [];
    player.x = canvas.width / 2 - 25;
    document.getElementById('scoreValue').textContent = score;
    document.getElementById('livesValue').textContent = lives;
    document.getElementById('gameOver').classList.add('hidden');
}

// Start game
gameLoop();`,
      },
    ],
  },
  "platformer-adventure": {
    name: "Platformer Adventure",
    files: [
      {
        name: "index.html",
        type: "html",
        content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Platformer Adventure</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="gameContainer">
        <canvas id="gameCanvas" width="800" height="400"></canvas>
        <div id="gameUI">
            <div id="score">Coins: <span id="coinCount">0</span></div>
            <div id="level">Level: <span id="levelNumber">1</span></div>
        </div>
        <div id="instructions">
            <p>Use ARROW KEYS to move and SPACE to jump</p>
        </div>
    </div>
    <script src="platformer.js"></script>
</body>
</html>`,
      },
      {
        name: "style.css",
        type: "css",
        content: `body {
    margin: 0;
    padding: 0;
    background: linear-gradient(to bottom, #87CEEB, #98FB98);
    font-family: 'Arial', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

#gameContainer {
    position: relative;
    border: 3px solid #8B4513;
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.3);
}

#gameCanvas {
    background: linear-gradient(to bottom, #87CEEB 0%, #98FB98 70%, #8B4513 100%);
    display: block;
}

#gameUI {
    position: absolute;
    top: 10px;
    left: 10px;
    color: #2F4F4F;
    font-size: 18px;
    font-weight: bold;
    text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.8);
}

#instructions {
    position: absolute;
    bottom: -40px;
    left: 50%;
    transform: translateX(-50%);
    color: #2F4F4F;
    font-size: 14px;
    text-align: center;
}`,
      },
      {
        name: "platformer.js",
        type: "javascript",
        content: `const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game variables
let player = {
    x: 50,
    y: canvas.height - 100,
    width: 30,
    height: 40,
    velX: 0,
    velY: 0,
    speed: 5,
    jumpPower: 12,
    grounded: false,
    color: '#FF6B6B'
};

let platforms = [
    {x: 0, y: canvas.height - 20, width: canvas.width, height: 20},
    {x: 200, y: canvas.height - 80, width: 150, height: 20},
    {x: 400, y: canvas.height - 140, width: 150, height: 20},
    {x: 600, y: canvas.height - 100, width: 100, height: 20}
];

let coins = [
    {x: 220, y: canvas.height - 120, width: 20, height: 20, collected: false},
    {x: 420, y: canvas.height - 180, width: 20, height: 20, collected: false},
    {x: 620, y: canvas.height - 140, width: 20, height: 20, collected: false}
];

let keys = {};
let coinCount = 0;
let gravity = 0.5;

// Input handling
document.addEventListener('keydown', (e) => keys[e.key] = true);
document.addEventListener('keyup', (e) => keys[e.key] = false);

function update() {
    // Player movement
    if (keys['ArrowLeft']) {
        player.velX = -player.speed;
    } else if (keys['ArrowRight']) {
        player.velX = player.speed;
    } else {
        player.velX *= 0.8; // Friction
    }

    // Jumping
    if (keys[' '] && player.grounded) {
        player.velY = -player.jumpPower;
        player.grounded = false;
    }

    // Apply gravity
    player.velY += gravity;

    // Update position
    player.x += player.velX;
    player.y += player.velY;

    // Platform collision
    player.grounded = false;
    platforms.forEach(platform => {
        if (player.x < platform.x + platform.width &&
            player.x + player.width > platform.x &&
            player.y < platform.y + platform.height &&
            player.y + player.height > platform.y) {
            
            // Landing on top of platform
            if (player.velY > 0 && player.y < platform.y) {
                player.y = platform.y - player.height;
                player.velY = 0;
                player.grounded = true;
            }
        }
    });

    // Coin collection
    coins.forEach(coin => {
        if (!coin.collected &&
            player.x < coin.x + coin.width &&
            player.x + player.width > coin.x &&
            player.y < coin.y + coin.height &&
            player.y + player.height > coin.y) {
            
            coin.collected = true;
            coinCount++;
            document.getElementById('coinCount').textContent = coinCount;
        }
    });

    // Keep player in bounds
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
    
    // Reset if player falls
    if (player.y > canvas.height) {
        player.x = 50;
        player.y = canvas.height - 100;
        player.velX = 0;
        player.velY = 0;
    }
}

function draw() {
    // Clear canvas with gradient background
    let gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(0.7, '#98FB98');
    gradient.addColorStop(1, '#8B4513');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.beginPath();
    ctx.arc(150, 80, 30, 0, Math.PI * 2);
    ctx.arc(180, 80, 40, 0, Math.PI * 2);
    ctx.arc(210, 80, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(500, 60, 25, 0, Math.PI * 2);
    ctx.arc(520, 60, 35, 0, Math.PI * 2);
    ctx.arc(545, 60, 25, 0, Math.PI * 2);
    ctx.fill();

    // Draw platforms
    ctx.fillStyle = '#8B4513';
    platforms.forEach(platform => {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        
        // Add grass on top
        ctx.fillStyle = '#228B22';
        ctx.fillRect(platform.x, platform.y - 5, platform.width, 5);
        ctx.fillStyle = '#8B4513';
    });

    // Draw coins
    coins.forEach(coin => {
        if (!coin.collected) {
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(coin.x + coin.width/2, coin.y + coin.height/2, coin.width/2, 0, Math.PI * 2);
            ctx.fill();
            
            // Coin shine effect
            ctx.fillStyle = '#FFFF99';
            ctx.beginPath();
            ctx.arc(coin.x + coin.width/2 - 3, coin.y + coin.height/2 - 3, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    // Draw player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
    
    // Player details (simple face)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(player.x + 8, player.y + 8, 4, 4); // Left eye
    ctx.fillRect(player.x + 18, player.y + 8, 4, 4); // Right eye
    
    ctx.fillStyle = '#000000';
    ctx.fillRect(player.x + 12, player.y + 18, 6, 2); // Mouth
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Start game
gameLoop();`,
      },
    ],
  },
  "puzzle-match": {
    name: "Puzzle Match",
    files: [
      {
        name: "index.html",
        type: "html",
        content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Puzzle Match Game</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="gameContainer">
        <div id="gameHeader">
            <h1>Puzzle Match</h1>
            <div id="gameStats">
                <div>Score: <span id="score">0</span></div>
                <div>Moves: <span id="moves">30</span></div>
            </div>
        </div>
        <div id="gameBoard"></div>
        <div id="gameOver" class="hidden">
            <h2>Game Over!</h2>
            <p>Final Score: <span id="finalScore">0</span></p>
            <button onclick="restartGame()">Play Again</button>
        </div>
    </div>
    <script src="puzzle.js"></script>
</body>
</html>`,
      },
      {
        name: "style.css",
        type: "css",
        content: `body {
    margin: 0;
    padding: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    font-family: 'Arial', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

#gameContainer {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 15px;
    padding: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    text-align: center;
}

#gameHeader {
    margin-bottom: 20px;
}

#gameHeader h1 {
    color: #333;
    margin: 0 0 15px 0;
    font-size: 2.5em;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

#gameStats {
    display: flex;
    justify-content: space-around;
    font-size: 1.2em;
    font-weight: bold;
    color: #555;
}

#gameBoard {
    display: grid;
    grid-template-columns: repeat(8, 50px);
    grid-template-rows: repeat(8, 50px);
    gap: 2px;
    justify-content: center;
    background: #ddd;
    padding: 10px;
    border-radius: 10px;
    margin: 0 auto;
    width: fit-content;
}

.gem {
    width: 50px;
    height: 50px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: bold;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
    border: 2px solid rgba(255, 255, 255, 0.3);
}

.gem:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.gem.selected {
    transform: scale(1.15);
    box-shadow: 0 0 15px rgba(255, 255, 0, 0.8);
    border-color: #FFD700;
}

.gem.red { background: linear-gradient(135deg, #ff6b6b, #ee5a52); color: white; }
.gem.blue { background: linear-gradient(135deg, #4ecdc4, #44a08d); color: white; }
.gem.green { background: linear-gradient(135deg, #95e1d3, #fce38a); color: #333; }
.gem.yellow { background: linear-gradient(135deg, #fce38a, #f38181); color: #333; }
.gem.purple { background: linear-gradient(135deg, #a8edea, #fed6e3); color: #333; }
.gem.orange { background: linear-gradient(135deg, #ff9a9e, #fecfef); color: white; }

#gameOver {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.9);
    color: white;
    padding: 30px;
    border-radius: 15px;
    text-align: center;
}

#gameOver.hidden {
    display: none;
}

#gameOver button {
    background: #667eea;
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    margin-top: 15px;
    transition: background 0.3s;
}

#gameOver button:hover {
    background: #5a6fd8;
}`,
      },
      {
        name: "puzzle.js",
        type: "javascript",
        content: `const BOARD_SIZE = 8;
const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
const SYMBOLS = ['💎', '🔷', '🟢', '⭐', '🔮', '🧡'];

let board = [];
let score = 0;
let moves = 30;
let selectedGem = null;
let gameRunning = true;

function initializeBoard() {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';
    board = [];

    for (let row = 0; row < BOARD_SIZE; row++) {
        board[row] = [];
        for (let col = 0; col < BOARD_SIZE; col++) {
            let color;
            do {
                color = Math.floor(Math.random() * COLORS.length);
            } while (
                (col >= 2 && board[row][col-1] === color && board[row][col-2] === color) ||
                (row >= 2 && board[row-1] && board[row-1][col] === color && board[row-2][col] === color)
            );
            
            board[row][col] = color;
            
            const gem = document.createElement('div');
            gem.className = \`gem \${COLORS[color]}\`;
            gem.textContent = SYMBOLS[color];
            gem.dataset.row = row;
            gem.dataset.col = col;
            gem.addEventListener('click', () => selectGem(row, col));
            
            gameBoard.appendChild(gem);
        }
    }
}

function selectGem(row, col) {
    if (!gameRunning) return;
    
    const gem = document.querySelector(\`[data-row="\${row}"][data-col="\${col}"]\`);
    
    if (selectedGem) {
        // Deselect previous gem
        selectedGem.classList.remove('selected');
        
        if (selectedGem === gem) {
            selectedGem = null;
            return;
        }
        
        // Check if gems are adjacent
        const prevRow = parseInt(selectedGem.dataset.row);
        const prevCol = parseInt(selectedGem.dataset.col);
        
        if (Math.abs(row - prevRow) + Math.abs(col - prevCol) === 1) {
            swapGems(prevRow, prevCol, row, col);
        }
        
        selectedGem = null;
    } else {
        selectedGem = gem;
        gem.classList.add('selected');
    }
}

function swapGems(row1, col1, row2, col2) {
    // Swap in board array
    const temp = board[row1][col1];
    board[row1][col1] = board[row2][col2];
    board[row2][col2] = temp;
    
    // Update visual representation
    updateBoard();
    
    // Check for matches
    const matches = findMatches();
    if (matches.length > 0) {
        moves--;
        document.getElementById('moves').textContent = moves;
        removeMatches(matches);
        dropGems();
        fillEmptySpaces();
        updateBoard();
        
        // Check for more matches after dropping
        setTimeout(() => {
            const newMatches = findMatches();
            if (newMatches.length > 0) {
                removeMatches(newMatches);
                dropGems();
                fillEmptySpaces();
                updateBoard();
            }
        }, 300);
        
        if (moves <= 0) {
            endGame();
        }
    } else {
        // Swap back if no matches
        const temp = board[row1][col1];
        board[row1][col1] = board[row2][col2];
        board[row2][col2] = temp;
        updateBoard();
    }
}

function findMatches() {
    const matches = [];
    
    // Check horizontal matches
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE - 2; col++) {
            if (board[row][col] === board[row][col + 1] && 
                board[row][col] === board[row][col + 2]) {
                matches.push({row, col});
                matches.push({row, col: col + 1});
                matches.push({row, col: col + 2});
            }
        }
    }
    
    // Check vertical matches
    for (let row = 0; row < BOARD_SIZE - 2; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (board[row][col] === board[row + 1][col] && 
                board[row][col] === board[row + 2][col]) {
                matches.push({row, col});
                matches.push({row: row + 1, col});
                matches.push({row: row + 2, col});
            }
        }
    }
    
    // Remove duplicates
    return matches.filter((match, index, self) => 
        index === self.findIndex(m => m.row === match.row && m.col === match.col)
    );
}

function removeMatches(matches) {
    matches.forEach(match => {
        board[match.row][match.col] = -1; // Mark as empty
    });
    
    score += matches.length * 10;
    document.getElementById('score').textContent = score;
}

function dropGems() {
    for (let col = 0; col < BOARD_SIZE; col++) {
        let writePos = BOARD_SIZE - 1;
        for (let row = BOARD_SIZE - 1; row >= 0; row--) {
            if (board[row][col] !== -1) {
                board[writePos][col] = board[row][col];
                if (writePos !== row) {
                    board[row][col] = -1;
                }
                writePos--;
            }
        }
    }
}

function fillEmptySpaces() {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (board[row][col] === -1) {
                board[row][col] = Math.floor(Math.random() * COLORS.length);
            }
        }
    }
}

function updateBoard() {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const gem = document.querySelector(\`[data-row="\${row}"][data-col="\${col}"]\`);
            const colorIndex = board[row][col];
            gem.className = \`gem \${COLORS[colorIndex]}\`;
            gem.textContent = SYMBOLS[colorIndex];
        }
    }
}

function endGame() {
    gameRunning = false;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOver').classList.remove('hidden');
}

function restartGame() {
    score = 0;
    moves = 30;
    gameRunning = true;
    selectedGem = null;
    
    document.getElementById('score').textContent = score;
    document.getElementById('moves').textContent = moves;
    document.getElementById('gameOver').classList.add('hidden');
    
    initializeBoard();
}

// Initialize game
initializeBoard();`,
      },
    ],
  },
}

export default function EditorPage() {
  const searchParams = useSearchParams()
  const templateName = searchParams?.get("template")
  const creditsTracker = CreditsTracker.getInstance()

  const [files, setFiles] = useState<ProjectFile[]>([
    {
      name: "index.html",
      type: "html",
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Project</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Welcome to EziMake HUB!</h1>
        <p>Start building your amazing project here.</p>
        <button class="button" onclick="showMessage()">Click Me!</button>
    </div>
    <script src="script.js"></script>
</body>
</html>`,
    },
    {
      name: "style.css",
      type: "css",
      content: `body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}

.container {
    background: white;
    padding: 40px;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    text-align: center;
    max-width: 500px;
}

h1 {
    color: #333;
    margin-bottom: 20px;
}

.button {
    background: #667eea;
    color: white;
    padding: 12px 24px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    transition: background 0.3s;
}

.button:hover {
    background: #5a6fd8;
}`,
    },
    {
      name: "script.js",
      type: "javascript",
      content: `function showMessage() {
    alert('Hello from EziMake HUB!');
}

// Add your JavaScript code here
console.log('Project loaded successfully!');`,
    },
  ])

  const [activeFile, setActiveFile] = useState("index.html")
  const [previewDevice, setPreviewDevice] = useState("desktop")
  const [newFileName, setNewFileName] = useState("")
  const [newFileType, setNewFileType] = useState("javascript")
  const [showNewFileDialog, setShowNewFileDialog] = useState(false)
  const [previousContentLength, setPreviousContentLength] = useState<Record<string, number>>({})

  const fileTypes = [
    { value: "html", label: "HTML", extension: ".html" },
    { value: "css", label: "CSS", extension: ".css" },
    { value: "javascript", label: "JavaScript", extension: ".js" },
    { value: "typescript", label: "TypeScript", extension: ".ts" },
    { value: "java", label: "Java", extension: ".java" },
    { value: "python", label: "Python", extension: ".py" },
    { value: "cpp", label: "C++", extension: ".cpp" },
    { value: "c", label: "C", extension: ".c" },
    { value: "json", label: "JSON", extension: ".json" },
    { value: "xml", label: "XML", extension: ".xml" },
    { value: "php", label: "PHP", extension: ".php" },
    { value: "sql", label: "SQL", extension: ".sql" },
  ]

  const getCurrentFile = () => files.find((f) => f.name === activeFile)

  const updateFileContent = (content: string) => {
    const currentFile = getCurrentFile()
    if (!currentFile) return

    const previousLength = previousContentLength[currentFile.name] || 0
    const currentLength = content.split("\n").length
    const linesDifference = currentLength - previousLength

    if (linesDifference >= 10) {
      const creditsStatus = creditsTracker.checkCreditsStatus()
      if (creditsStatus.canUse && !creditsTracker.deductCodeLines(linesDifference)) {
        window.location.reload()
        return
      }
      setPreviousContentLength((prev) => ({
        ...prev,
        [currentFile.name]: currentLength,
      }))
    }

    setFiles(files.map((f) => (f.name === activeFile ? { ...f, content } : f)))
  }

  const createNewFile = () => {
    if (!newFileName.trim()) return

    const creditsStatus = creditsTracker.checkCreditsStatus()
    if (creditsStatus.canUse && !creditsTracker.deductFileImport()) {
      window.location.reload()
      return
    }

    const fileType = fileTypes.find((t) => t.value === newFileType)
    const fileName = newFileName.includes(".") ? newFileName : newFileName + fileType?.extension

    const newFile: ProjectFile = {
      name: fileName,
      type: newFileType,
      content: getDefaultContent(newFileType),
    }

    setFiles([...files, newFile])
    setActiveFile(fileName)
    setNewFileName("")
    setShowNewFileDialog(false)
  }

  const getDefaultContent = (type: string): string => {
    const templates: Record<string, string> = {
      html: "<!DOCTYPE html>\n<html>\n<head>\n    <title>New Page</title>\n</head>\n<body>\n    <h1>Hello World</h1>\n</body>\n</html>",
      css: "/* Add your styles here */\nbody {\n    font-family: Arial, sans-serif;\n    margin: 0;\n    padding: 20px;\n}",
      javascript: '// Add your JavaScript code here\nconsole.log("Hello from JavaScript!");',
      typescript:
        '// Add your TypeScript code here\ninterface User {\n    name: string;\n    age: number;\n}\n\nconst user: User = {\n    name: "John",\n    age: 30\n};',
      java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World!");\n    }\n}',
      python: '# Add your Python code here\nprint("Hello World!")',
      cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello World!" << endl;\n    return 0;\n}',
      c: '#include <stdio.h>\n\nint main() {\n    printf("Hello World!\\n");\n    return 0;\n}',
      json: '{\n    "name": "My Project",\n    "version": "1.0.0",\n    "description": "A new project"\n}',
      xml: '<?xml version="1.0" encoding="UTF-8"?>\n<root>\n    <item>Hello World</item>\n</root>',
      php: '<?php\necho "Hello World!";\n?>',
      sql: "-- Add your SQL queries here\nSELECT * FROM users;",
    }
    return templates[type] || "// New file"
  }

  const deleteFile = (fileName: string) => {
    if (files.length <= 1) return // Keep at least one file
    setFiles(files.filter((f) => f.name !== fileName))
    if (activeFile === fileName) {
      setActiveFile(files.find((f) => f.name !== fileName)?.name || files[0].name)
    }
  }

  const downloadProject = () => {
    // Create a zip-like structure for download
    const projectData = {
      name: "EziMake Project",
      files: files.reduce(
        (acc, file) => {
          acc[file.name] = file.content
          return acc
        },
        {} as Record<string, string>,
      ),
    }

    const dataStr = JSON.stringify(projectData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = "ezimake-project.json"
    link.click()
    URL.revokeObjectURL(url)
  }

  const generatePreviewHTML = () => {
    const htmlFile = files.find((f) => f.type === "html")
    const cssFile = files.find((f) => f.type === "css")
    const jsFile = files.find((f) => f.type === "javascript")

    if (!htmlFile) return "<p>No HTML file found</p>"

    let html = htmlFile.content

    // Inject CSS
    if (cssFile) {
      html = html.replace("</head>", `<style>${cssFile.content}</style></head>`)
    }

    // Inject JavaScript
    if (jsFile) {
      html = html.replace("</body>", `<script>${jsFile.content}</script></body>`)
    }

    return html
  }

  const uploadAsset = () => {
    const creditsStatus = creditsTracker.checkCreditsStatus()
    if (creditsStatus.canUse && !creditsTracker.deductAssetUsage()) {
      window.location.reload()
      return
    }

    // Asset upload logic would go here
    console.log("Asset upload functionality")
  }

  const openPreviewInNewWindow = () => {
    const previewHTML = generatePreviewHTML()
    const newWindow = window.open("", "_blank", "width=1200,height=800")
    if (newWindow) {
      newWindow.document.write(previewHTML)
      newWindow.document.close()
    }
  }

  useEffect(() => {
    if (templateName && gameTemplates[templateName as keyof typeof gameTemplates]) {
      const template = gameTemplates[templateName as keyof typeof gameTemplates]
      setFiles(template.files)
      setActiveFile(template.files[0].name)
    }
  }, [templateName])

  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-gray-900 flex flex-col">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-gray-400 hover:text-white" asChild>
                <Link href="/create/web-game">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-semibold">My Project</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button className="bg-green-600 hover:bg-green-700">
                <Play className="w-4 h-4 mr-2" />
                Run
              </Button>
              <Button
                variant="outline"
                className="border-gray-700 text-gray-300 bg-transparent"
                onClick={downloadProject}
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </header>

        {/* Main Editor */}
        <div className="flex-1 flex">
          {/* Sidebar */}
          <aside className="w-64 bg-gray-800 border-r border-gray-700 p-4">
            <Tabs defaultValue="files" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-700">
                <TabsTrigger value="files" className="data-[state=active]:bg-purple-600">
                  <FolderOpen className="w-4 h-4 mr-1" />
                  Files
                </TabsTrigger>
                <TabsTrigger value="assets" className="data-[state=active]:bg-purple-600">
                  <ImageIcon className="w-4 h-4 mr-1" />
                  Assets
                </TabsTrigger>
              </TabsList>

              <TabsContent value="files" className="mt-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400 text-sm">Project Files</span>
                    <Dialog open={showNewFileDialog} onOpenChange={setShowNewFileDialog}>
                      <DialogTrigger asChild>
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                          <Plus className="w-3 h-3" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-gray-800 border-gray-700">
                        <DialogHeader>
                          <DialogTitle className="text-white">Create New File</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <Input
                            placeholder="File name"
                            value={newFileName}
                            onChange={(e) => setNewFileName(e.target.value)}
                            className="bg-gray-700 border-gray-600 text-white"
                          />
                          <Select value={newFileType} onValueChange={setNewFileType}>
                            <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-700 border-gray-600">
                              {fileTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value} className="text-white">
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Button onClick={createNewFile} className="w-full bg-purple-600 hover:bg-purple-700">
                            Create File
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {files.map((file) => (
                    <div
                      key={file.name}
                      className={`flex items-center justify-between gap-2 p-2 rounded cursor-pointer group ${
                        activeFile === file.name
                          ? "bg-purple-600/20 text-purple-400"
                          : "text-gray-400 hover:bg-gray-700/50"
                      }`}
                      onClick={() => setActiveFile(file.name)}
                    >
                      <div className="flex items-center gap-2 flex-1">
                        <FileText className="w-4 h-4" />
                        <span className="text-sm truncate">{file.name}</span>
                      </div>
                      {files.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="opacity-0 group-hover:opacity-100 h-6 w-6 p-0 text-gray-500 hover:text-red-400"
                          onClick={(e) => {
                            e.stopPropagation()
                            deleteFile(file.name)
                          }}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="assets" className="mt-4">
                <div className="text-center py-8">
                  <ImageIcon className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm">No assets yet</p>
                  <Button size="sm" className="mt-3 bg-purple-600 hover:bg-purple-700" onClick={uploadAsset}>
                    Upload Asset
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </aside>

          {/* Code Editor */}
          <div className="flex-1 flex">
            <div className="flex-1 flex flex-col">
              <div className="bg-gray-800 border-b border-gray-700 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-gray-400" />
                  <span className="text-white text-sm">{activeFile}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="flex-1 bg-gray-900">
                <textarea
                  value={getCurrentFile()?.content || ""}
                  onChange={(e) => updateFileContent(e.target.value)}
                  className="w-full h-full bg-gray-900 text-white font-mono text-sm p-4 resize-none focus:outline-none"
                  style={{ fontFamily: "Monaco, Consolas, 'Courier New', monospace" }}
                />
              </div>
            </div>

            <Separator orientation="vertical" className="bg-gray-700" />

            {/* Preview Panel */}
            <div className="w-1/2 flex flex-col bg-gray-800">
              <div className="border-b border-gray-700 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-gray-400" />
                  <span className="text-white text-sm">Preview</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={openPreviewInNewWindow}
                    className="text-gray-400 hover:text-white ml-2"
                    title="Open in new window"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setPreviewDevice("desktop")}
                    className={`text-gray-400 hover:text-white ${previewDevice === "desktop" ? "bg-purple-600/20 text-purple-400" : ""}`}
                  >
                    <Monitor className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setPreviewDevice("tablet")}
                    className={`text-gray-400 hover:text-white ${previewDevice === "tablet" ? "bg-purple-600/20 text-purple-400" : ""}`}
                  >
                    <Tablet className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setPreviewDevice("mobile")}
                    className={`text-gray-400 hover:text-white ${previewDevice === "mobile" ? "bg-purple-600/20 text-purple-400" : ""}`}
                  >
                    <Smartphone className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="flex-1 p-4 bg-gray-700">
                <div
                  className={`bg-white rounded-lg overflow-hidden shadow-lg mx-auto transition-all ${
                    previewDevice === "mobile"
                      ? "w-80 h-96"
                      : previewDevice === "tablet"
                        ? "w-96 h-80"
                        : "w-full h-full"
                  }`}
                >
                  <iframe
                    srcDoc={generatePreviewHTML()}
                    className="w-full h-full border-0"
                    title="Preview"
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    onLoad={(e) => {
                      const iframe = e.target as HTMLIFrameElement
                      try {
                        if (iframe.contentDocument?.body) {
                          iframe.contentDocument.body.style.margin = "0"
                          iframe.contentDocument.body.style.padding = "8px"
                        }
                      } catch (error) {
                        console.log("[v0] Preview iframe loaded with restrictions")
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <EmbotChat context="web-game" />
      </div>
    </AuthGuard>
  )
}
