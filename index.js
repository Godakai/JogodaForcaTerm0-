// --- CONFIGURAÇÃO DE SONS ---
const somVitoria = new Audio('vitoria.mp3'); 
const somDerrota = new Audio('bob.mp3'); 
// ----------------------------

const bancoDePalavras = ['TURBINA', 'CALDEIRA', 'CONDENSADOR'];
const dicasPorPalavra = {
    'TURBINA': '• Trabalho: Fornece<br>• Calor: Nenhum<br>• Pressão: Diminui<br>• Entalpia: Diminui',
    'CALDEIRA': '• Trabalho: Nenhum<br>• Calor: Recebe<br>• Pressão: Constante<br>• Entalpia: Aumenta',
    'CONDENSADOR': '• Trabalho: Nenhum<br>• Calor: Rejeita<br>• Pressão: Constante<br>• Entalpia: Diminui'
};

const listaSonsOriginal = ['AII.mp3', 'bob.mp3', 'fahh.mp3', 'metal.mp3', 'ohhell.mp3'];
let sonsErro = [];
let palavraAtual = '', letrasAdivinhadas = [], erros = 0;
const limiteErros = 5;

function embaralharArray(array) {
    let a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function iniciarJogo() {
    palavraAtual = bancoDePalavras[Math.floor(Math.random() * bancoDePalavras.length)];
    letrasAdivinhadas = []; erros = 0;
    sonsErro = embaralharArray(listaSonsOriginal);
    document.getElementById('lista-dicas').innerHTML = dicasPorPalavra[palavraAtual];
    document.getElementById('message').textContent = 'Boa sorte!';
    document.getElementById('game-overlay').classList.add('d-none');
    renderizarBombas(); renderizarPalavra(); renderizarTeclado();
}

function renderizarBombas() {
    const cont = document.getElementById('lives-container');
    cont.innerHTML = '';
    for (let i = 0; i < limiteErros; i++) {
        const img = document.createElement('img');
        img.src = 'bomba.png'; img.className = 'bomb-icon'; img.id = `bomb-${i}`;
        cont.appendChild(img);
    }
}

function renderizarPalavra() {
    const cont = document.getElementById('word-container');
    cont.innerHTML = '';
    let vitoria = true;
    for (let letra of palavraAtual) {
        const d = document.createElement('div'); d.className = 'letter-box';
        if (letrasAdivinhadas.includes(letra)) { d.textContent = letra; d.classList.add('anim-pop'); } else vitoria = false;
        cont.appendChild(d);
    }
    if (vitoria && letrasAdivinhadas.length > 0) finalizarJogo(true);
}

function renderizarTeclado() {
    const cont = document.getElementById('keyboard');
    cont.innerHTML = '';
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(letra => {
        const btn = document.createElement('button');
        btn.textContent = letra; btn.className = 'btn btn-outline-secondary fw-bold m-1';
        btn.style.width = '40px';
        btn.addEventListener('click', () => processarPalpite(letra, btn));
        cont.appendChild(btn);
    });
}

function processarPalpite(letra, btn) {
    btn.disabled = true;
    if (palavraAtual.includes(letra)) {
        btn.classList.replace('btn-outline-secondary', 'btn-success');
        letrasAdivinhadas.push(letra); renderizarPalavra();
    } else {
        if (erros < sonsErro.length) new Audio(sonsErro[erros]).play();
        btn.classList.replace('btn-outline-secondary', 'btn-danger');
        const b = document.getElementById(`bomb-${erros}`);
        if (b) b.classList.add('bomb-hidden');
        erros++;
        if (erros >= limiteErros) finalizarJogo(false);
    }
}

function finalizarJogo(venceu) {
    const overlay = document.getElementById('game-overlay');
    const imgElement = document.getElementById('result-img');
    
    if (venceu) {
        imgElement.src = 'img2.png';
        imgElement.classList.remove('d-none');
        document.getElementById('result-text').textContent = '🎉 Parabéns!';
        somVitoria.play();
    } else {
        imgElement.classList.add('d-none');
        document.getElementById('result-text').textContent = `💥 Fim de jogo! A palavra era: ${palavraAtual}`;
        somDerrota.play();
    }
    overlay.classList.remove('d-none');
}

document.getElementById('restart-btn').addEventListener('click', iniciarJogo);
document.getElementById('modal-restart-btn').addEventListener('click', () => { iniciarJogo(); });
window.onload = iniciarJogo;