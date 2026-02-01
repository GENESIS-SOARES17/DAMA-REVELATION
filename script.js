const bgm = new Audio('assets/sax.mp3'); bgm.loop = true;
const sndMove = new Audio('assets/move.mp3');
const sndCap = new Audio('assets/Uhuul!.mp3');

let gameData = [
    [0, 2, 0, 2, 0, 2, 0, 2], [2, 0, 2, 0, 2, 0, 2, 0], [0, 2, 0, 2, 0, 2, 0, 2],
    [0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 1, 0, 1, 0, 1, 0], [0, 1, 0, 1, 0, 1, 0, 1], [1, 0, 1, 0, 1, 0, 1, 0]
];

let selected = null, turn = 1, isAI = false, difficulty = 0, time = 0;
let p1Cap = 0, p2Cap = 0, comboCount = 0;

document.getElementById('main-start-btn').onclick = function() {
    document.getElementById('splash-screen').style.display = 'none';
    document.getElementById('game-wrapper').style.display = 'flex';
    bgm.play().catch(() => {});
    render();
    setInterval(() => { time++; updateUI(); }, 1000);
};

// MEGA FESTA
function launchParty() {
    for(let i=0; i<250; i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.innerText = ['🎉','👶','💖','💙','⭐','⚽','🎁','🍭'][Math.floor(Math.random()*8)];
            p.style.cssText = `position:fixed; left:${Math.random()*100}vw; top:100vh; font-size:${Math.random()*40+20}px; z-index:10000; transition:4s linear; pointer-events:none;`;
            document.body.appendChild(p);
            setTimeout(() => {
                p.style.transform = `translateY(-120vh) rotate(${Math.random()*720}deg)`;
                p.style.opacity = '0';
            }, 50);
            setTimeout(() => p.remove(), 4500);
        }, i * 10);
    }
}

function render() {
    const b = document.getElementById('board');
    b.innerHTML = '';
    document.getElementById('p1-score').innerText = p1Cap;
    document.getElementById('p2-score').innerText = p2Cap;
    document.getElementById('turn-display').innerText = `VEZ DO: ${turn===1?'MENINO':'MENINA'}`;

    gameData.forEach((row, r) => {
        row.forEach((val, c) => {
            const cell = document.createElement('div');
            cell.className = `cell ${(r+c)%2===0 ? 'light' : 'dark'}`;
            if(val) {
                const p = document.createElement('div');
                p.className = `piece p${val>2?val-2:val} ${val>2?'king':''}`;
                if(selected?.r === r && selected?.c === c) p.style.boxShadow = "0 0 25px white";
                cell.appendChild(p);
            }
            // Clique direto na célula (infalível)
            cell.onclick = (e) => {
                e.preventDefault();
                handleClick(r, c);
            };
            b.appendChild(cell);
        });
    });
}

function handleClick(r, c) {
    const v = gameData[r][c];
    if(v === turn || v === turn + 2) selected = {r, c};
    else if(selected && v === 0 && (r+c)%2 !== 0) move(selected.r, selected.c, r, c);
    render();
}

function move(fR, fC, tR, tC) {
    const dr = tR - fR, dc = tC - fC, val = gameData[fR][fC];
    if(Math.abs(dr) === 2) {
        const mr = fR + dr/2, mc = fC + dc/2;
        gameData[mr][mc] = 0;
        turn === 1 ? p1Cap++ : p2Cap++;
        sndCap.play();
    }
    gameData[tR][tC] = ((turn===1 && tR===0) || (turn===2 && tR===7)) ? turn+2 : val;
    gameData[fR][fC] = 0;
    selected = null; turn = (turn === 1) ? 2 : 1;
    sndMove.play();
    render();
}

function updateUI() {
    const m = Math.floor(time/60).toString().padStart(2,'0');
    const s = (time%60).toString().padStart(2,'0');
    document.getElementById('timer').innerText = `${m}:${s}`;
}

// Funções de interface para garantir resposta
function changeDiff(d) { difficulty = d; document.querySelectorAll('.diff-grid button').forEach((b,i)=>b.classList.toggle('active',i===d)); }
function handleAIToggle() { isAI = !isAI; document.getElementById('ai-toggle-btn').classList.toggle('active', isAI); }
function nextTheme() { /* Lógica de temas */ }