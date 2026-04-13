// ==================== ANIMACIONES DE FONDO ====================
function crearEstrellas() {
    for (let i = 0; i < 80; i++) {
        let s = document.createElement('div');
        s.className = 'star';
        s.style.top = Math.random() * 100 + 'vh';
        s.style.left = Math.random() * 100 + 'vw';
        s.style.animationDuration = (1 + Math.random() * 3) + 's';
        document.body.appendChild(s);
    }
}

function crearNivelesFlotantes() {
    const niveles = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
    for (let i = 0; i < 20; i++) {
        let l = document.createElement('div');
        l.className = 'level';
        l.innerText = niveles[Math.floor(Math.random() * niveles.length)];
        l.style.left = Math.random() * 100 + 'vw';
        l.style.animationDuration = (8 + Math.random() * 14) + 's';
        l.style.fontSize = (8 + Math.random() * 8) + 'px';
        document.body.appendChild(l);
    }
}

function crearNubes() {
    for (let i = 0; i < 5; i++) {
        let c = document.createElement('div');
        c.className = 'cloud';
        c.style.top = (30 + Math.random() * 60) + 'vh';
        c.style.animationDuration = (15 + Math.random() * 20) + 's';
        c.style.width = (80 + Math.random() * 80) + 'px';
        document.body.appendChild(c);
    }
}

// ==================== LOGIN Y REGISTRO ====================
function mostrarLogin() {
    document.getElementById('loginOverlay').style.display = 'flex';
    document.getElementById('registroOverlay').style.display = 'none';
}

function mostrarRegistro() {
    document.getElementById('registroOverlay').style.display = 'flex';
    document.getElementById('loginOverlay').style.display = 'none';
}

function cerrarOverlays() {
    document.getElementById('loginOverlay').style.display = 'none';
    document.getElementById('registroOverlay').style.display = 'none';
}

function registrar() {
    let user = document.getElementById('regUser').value.trim();
    let pass = document.getElementById('regPass').value.trim();
    if (!user || !pass) { alert('Por favor completa usuario y contraseña'); return; }
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    if (usuarios.some(u => u.user === user)) { alert('Este usuario ya existe. Elige otro nombre.'); return; }
    usuarios.push({ user, pass });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    alert('¡Cuenta creada correctamente! Bienvenido a Star Languages 🚀');
    cerrarOverlays();
    mostrarLogin();
}

function entrar() {
    let user = document.getElementById('loginUser').value.trim();
    let pass = document.getElementById('loginPass').value.trim();
    if (!user || !pass) { alert('Por favor ingresa usuario y contraseña'); return; }
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    let valido = usuarios.find(u => u.user === user && u.pass === pass);
    if (valido) {
        alert('¡Bienvenido de nuevo, ' + user + '! 🌟');
        cerrarOverlays();
    } else {
        alert('Usuario o contraseña incorrectos');
    }
}

// ==================== TEST ====================
let preguntaActual = 0;
let respuestasCorrectas = 0;

const preguntasTest = [
    { q: "1. I ___ a student.", options: ["is", "am", "are"], correct: 1 },
    { q: "2. 'Yo tengo 15 años' se dice:", options: ["I have 15 years", "I am 15 years old", "I am 15 years"], correct: 1 },
    { q: "3. She ___ to school every day.", options: ["go", "goes", "going"], correct: 1 },
    { q: "4. FAST significa:", options: ["lento", "rápido", "grande"], correct: 1 },
    { q: "5. They ___ playing football.", options: ["is", "are", "am"], correct: 1 },
    { q: "6. What is the opposite of BIG?", options: ["Small", "Tall", "Fast"], correct: 0 },
    { q: "7. I ___ like pizza.", options: ["don't", "doesn't", "not"], correct: 0 },
    { q: "8. '¿Dónde está el baño?' in English is:", options: ["Where is the kitchen?", "Where is the bathroom?", "Where is the bed?"], correct: 1 },
    { q: "9. He ___ a doctor.", options: ["are", "am", "is"], correct: 2 },
    { q: "10. My brother ___ two cats.", options: ["have", "has", "having"], correct: 1 },
    { q: "11. What time ___ you get up?", options: ["do", "does", "are"], correct: 0 },
    { q: "12. Yesterday I ___ to the park.", options: ["go", "went", "going"], correct: 1 },
    { q: "13. This is ___ book.", options: ["my", "mine", "me"], correct: 0 },
    { q: "14. How ___ are you?", options: ["old", "big", "tall"], correct: 0 },
    { q: "15. I like ___ music.", options: ["listen", "listening", "listens"], correct: 1 },
    { q: "16. There ___ two apples.", options: ["is", "are", "be"], correct: 1 },
    { q: "17. She can ___ English very well.", options: ["speak", "speaks", "speaking"], correct: 0 },
    { q: "18. What ___ you do yesterday?", options: ["do", "did", "does"], correct: 1 },
    { q: "19. This is the ___ day of my life.", options: ["good", "better", "best"], correct: 2 },
    { q: "20. I ___ go to the party if I finish my homework.", options: ["will", "would", "can"], correct: 0 }
];

function mostrarPreguntaTest() {
    const contenido = document.getElementById('contenidoPantalla');
    const p = preguntasTest[preguntaActual];
    let html = `<h3 style="margin-bottom:25px; color:#fff;">${p.q}</h3>`;
    p.options.forEach((op, i) => {
        html += `<label style="display:block; margin:14px auto; font-size:16px; background:rgba(255,255,255,0.15); padding:16px; border-radius:10px; cursor:pointer;">
                    <input type="radio" name="respuesta" value="${i}" style="margin-right:12px;"> ${op}
                 </label>`;
    });
    html += `<button onclick="siguientePreguntaTest()" style="margin-top:25px; padding:16px 50px; font-size:15px;">SIGUIENTE →</button>`;
    contenido.innerHTML = html;
}

function siguientePreguntaTest() {
    const seleccion = document.querySelector('input[name="respuesta"]:checked');
    if (!seleccion) { alert("¡Selecciona una respuesta!"); return; }
    if (parseInt(seleccion.value) === preguntasTest[preguntaActual].correct) respuestasCorrectas++;
    preguntaActual++;
    if (preguntaActual < preguntasTest.length) mostrarPreguntaTest();
    else mostrarResultadoTest();
}

function mostrarResultadoTest() {
    let nivel = respuestasCorrectas <= 8 ? 'A1' : respuestasCorrectas <= 13 ? 'A2' : respuestasCorrectas <= 16 ? 'B1' : 'B2';
    localStorage.setItem('nivelUsuario', nivel);
    document.getElementById('contenidoPantalla').innerHTML = `
        <h2>¡TEST COMPLETADO! 🎉</h2>
        <p style="font-size:24px; margin:25px 0;">Correctas: <strong>${respuestasCorrectas}/20</strong></p>
        <p style="font-size:28px; color:#1fd4b8;">Tu nivel es: <strong>${nivel}</strong></p>
        <button onclick="reiniciarTest()" style="padding:18px 50px; font-size:15px;">HACER TEST DE NUEVO</button>
    `;
}

function reiniciarTest() {
    preguntaActual = 0;
    respuestasCorrectas = 0;
    abrirPantalla('test');
}

// ==================== CONSEJOS POR MÓDULO ====================
const consejosPorModulo = {
    A1: `<h2 style="color:#1fd4b8;">💡 CONSEJOS A1 (Básico)</h2><p>★ Aprende los verbos to be, have y can</p><p>★ Practica saludos y presentaciones</p><p>★ Repite en voz alta colores y números</p><p>★ Usa flashcards todos los días</p><p>★ Escucha canciones infantiles en inglés</p>`,
    A2: `<h2 style="color:#1fd4b8;">💡 CONSEJOS A2 (Pre-intermedio)</h2><p>★ Practica Present Continuous y Past Simple</p><p>★ Describe tu rutina diaria</p><p>★ Mira videos cortos con subtítulos</p><p>★ Escribe 5 oraciones simples al día</p><p>★ Habla solo frente al espejo</p>`,
    B1: `<h2 style="color:#1fd4b8;">💡 CONSEJOS B1 (Intermedio)</h2><p>★ Usa Present Perfect y Future forms</p><p>★ Cuenta historias del pasado</p><p>★ Lee artículos cortos en inglés</p><p>★ Practica conversaciones de viajes y trabajo</p><p>★ Escucha podcasts a velocidad normal</p>`,
    B2: `<h2 style="color:#1fd4b8;">💡 CONSEJOS B2 (Avanzado)</h2><p>★ Domina condicionales y pasivos</p><p>★ Debate temas de actualidad</p><p>★ Lee libros simplificados</p><p>★ Escribe ensayos cortos</p><p>★ Mira series sin subtítulos</p>`,
    C1: `<h2 style="color:#1fd4b8;">💡 CONSEJOS C1 (Avanzado)</h2><p>★ Usa phrasal verbs y idioms</p><p>★ Expresa opiniones complejas</p><p>★ Lee noticias reales</p><p>★ Practica speaking con nativos</p><p>★ Escribe textos formales</p>`
};

function mostrarConsejos() {
    let html = `<h2 style="margin-bottom:30px;">💡 CONSEJOS POR MÓDULO</h2><div class="modulo-grid">`;
    ['A1','A2','B1','B2','C1'].forEach(mod => {
        html += `<div class="modulo-card" onclick="mostrarConsejoModulo('${mod}')">${mod}</div>`;
    });
    html += `</div>`;
    document.getElementById('contenidoPantalla').innerHTML = html;
}

function mostrarConsejoModulo(mod) {
    document.getElementById('contenidoPantalla').innerHTML = consejosPorModulo[mod] + `<br><button onclick="abrirPantalla('tips')" style="margin-top:30px;">VOLVER A MÓDULOS</button>`;
}

// ==================== PREGUNTAS DEL JUEGO ====================
const preguntasJuego = {
    A1: [
        { q: "What is this? ___ is a wolf.", options: ["This", "That", "These"], correct: 0, type: "multiple" },
        { q: "I ___ from Colombia.", options: ["am", "is", "are"], correct: 0, type: "multiple" },
        { q: "How old ___ you?", options: ["is", "am", "are"], correct: 2, type: "multiple" },
        { q: "There ___ one book on the table.", options: ["is", "are"], correct: 0, type: "multiple" },
        { q: "My favorite color is ___", options: ["blue", "green", "red"], correct: 0, type: "multiple" },
        { q: "She ___ a teacher.", options: ["is", "am", "are"], correct: 0, type: "multiple" }
    ],
    A2: [
        { q: "I ___ watching TV right now.", options: ["am", "is", "are"], correct: 0, type: "multiple" },
        { q: "Yesterday I ___ to the cinema.", options: ["go", "went", "going"], correct: 1, type: "multiple" },
        { q: "They ___ playing soccer.", options: ["is", "are", "am"], correct: 1, type: "multiple" },
        { q: "She ___ to school every day.", options: ["go", "goes", "going"], correct: 1, type: "multiple" }
    ],
    B1: [
        { q: "I ___ living in Cali since 2020.", options: ["have been", "am", "was"], correct: 0, type: "multiple" },
        { q: "Complete: If I study hard, I ___ pass the exam.", options: null, answer: "will", type: "input" },
        { q: "The book ___ written by a famous author.", options: ["was", "is", "were"], correct: 0, type: "multiple" }
    ],
    B2: [
        { q: "I wish I ___ more time to study.", options: ["had", "have", "would have"], correct: 0, type: "multiple" },
        { q: "Complete: You should have ___ harder next time.", options: null, answer: "studied", type: "input" }
    ],
    C1: [
        { q: "You ___ have told me earlier.", options: ["should", "must", "can"], correct: 0, type: "multiple" },
        { q: "Complete: Had I known, I ___ helped you.", options: null, answer: "would have", type: "input" }
    ]
};

// ==================== PROGRESS & DESBLOQUEO ====================
function getProgress() {
    return JSON.parse(localStorage.getItem('starLanguagesProgress')) || { A1: [], A2: [], B1: [], B2: [], C1: [] };
}

function saveProgress(mod, level) {
    let prog = getProgress();
    if (!prog[mod].includes(level)) prog[mod].push(level);
    localStorage.setItem('starLanguagesProgress', JSON.stringify(prog));
}

// ==================== FEEDBACK BONITO ====================
function showFeedback(text, isCorrect) {
    const feedback = document.createElement('div');
    feedback.className = 'feedback';
    feedback.style.background = isCorrect ? '#1fd4b8' : '#ff4444';
    feedback.style.borderColor = isCorrect ? '#1fd4b8' : '#ff4444';
    feedback.innerHTML = `<h2>${text}</h2>`;
    document.body.appendChild(feedback);
    setTimeout(() => feedback.remove(), 1400);
}

// ==================== VARIABLES GLOBALES DEL JUEGO ====================
let gameCanvas, ctx, player, keys, cameraX, plataformas, estrellas, preguntasNivel, moduloActual, numeroActual, currentQuestion = false, currentPreguntaCorrecta = 0, availableQuestions = [];

// ==================== ABRIR PANTALLAS ====================
function abrirPantalla(tipo) {
    let titulo = '';
    let contenido = '';

    if (tipo === 'test') {
        titulo = '📝 TEST DE NIVEL';
        preguntaActual = 0;
        respuestasCorrectas = 0;
    }
    if (tipo === 'tips') {
        titulo = '💡 CONSEJOS';
    }
    if (tipo === 'game') {
        titulo = '🎮 SELECT MÓDULO';
        contenido = `
            <div style="margin-bottom:40px; font-size:22px;">Elige tu módulo de inglés</div>
            <div class="modulo-grid">
                <div class="modulo-card" onclick="seleccionarModulo('A1')">A1</div>
                <div class="modulo-card" onclick="seleccionarModulo('A2')">A2</div>
                <div class="modulo-card" onclick="seleccionarModulo('B1')">B1</div>
                <div class="modulo-card" onclick="seleccionarModulo('B2')">B2</div>
                <div class="modulo-card" onclick="seleccionarModulo('C1')">C1</div>
            </div>
            <button onclick="cerrarPantalla()" style="margin-top:40px; padding:14px 50px;">VOLVER AL MENÚ</button>
        `;
    }

    document.getElementById('tituloPantalla').innerHTML = titulo;
    document.getElementById('contenidoPantalla').innerHTML = contenido || '';
    document.getElementById('pantalla').style.display = 'flex';

    if (tipo === 'test') mostrarPreguntaTest();
    if (tipo === 'tips') mostrarConsejos();
}

function cerrarPantalla() {
    document.getElementById('pantalla').style.display = 'none';
}

function seleccionarModulo(modulo) {
    moduloActual = modulo;
    const prog = getProgress();
    let html = `<h2 style="margin-bottom:20px; color:#1fd4b8;">MÓDULO ${modulo} - MAPA DE NIVELES</h2>
                <div class="level-map"><div class="mountain-bg"></div><div class="level-grid">`;
    for (let i = 1; i <= 10; i++) {
        const isUnlocked = i === 1 || prog[modulo].includes(i - 1);
        const boxClass = isUnlocked ? 'level-box' : 'level-box locked';
        html += `<div class="${boxClass}" onclick="${isUnlocked ? `iniciarNivel('${modulo}', ${i})` : `alert('Nivel bloqueado. Completa el nivel anterior.')`}">${isUnlocked ? `Nivel ${i}` : `Nivel ${i}`}</div>`;
    }
    html += `</div></div><button onclick="abrirPantalla('game')" style="margin-top:20px; padding:14px 40px;">← VOLVER A MÓDULOS</button>`;
    document.getElementById('contenidoPantalla').innerHTML = html;
}

function iniciarNivel(modulo, numero) {
    moduloActual = modulo;
    numeroActual = numero;
    cerrarPantalla();
    document.getElementById('gameContainer').style.display = 'flex';
    setTimeout(() => iniciarMiniJuego(modulo, numero), 100);
}

function salirDelJuego() {
    document.getElementById('gameContainer').style.display = 'none';
    currentQuestion = false;
}

// ==================== MINI JUEGO ====================
function iniciarMiniJuego(modulo, numero) {
    gameCanvas = document.getElementById('gameCanvas');
    ctx = gameCanvas.getContext('2d');
    
    player = { x: 120, y: 480, width: 52, height: 52, vx: 0, vy: 0, jumping: false, lives: 3 };
    keys = {};
    cameraX = 0;
    
    plataformas = [
        {x: 0, y: 620, w: 3200, h: 50},
        {x: 420, y: 520, w: 260, h: 25},
        {x: 820, y: 410, w: 200, h: 25},
        {x: 1180, y: 530, w: 280, h: 25},
        {x: 1580, y: 340, w: 190, h: 25},
        {x: 1920, y: 570, w: 320, h: 25},
        {x: 2380, y: 450, w: 220, h: 25},
        {x: 2720, y: 380, w: 180, h: 25}
    ];
    
    estrellas = [
        {x: 500, y: 460, collected: false},
        {x: 920, y: 340, collected: false},
        {x: 1300, y: 470, collected: false},
        {x: 1700, y: 280, collected: false},
        {x: 2100, y: 500, collected: false},
        {x: 2500, y: 380, collected: false}
    ];
    
    preguntasNivel = preguntasJuego[modulo] || preguntasJuego.A1;
    availableQuestions = [...preguntasNivel];

    if (!window.gameListenersAdded) {
        document.addEventListener('keydown', e => keys[e.key] = true);
        document.addEventListener('keyup', e => keys[e.key] = false);
        window.gameListenersAdded = true;
    }

    function drawBackground() {
        ctx.fillStyle = '#0a1428';
        ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
        ctx.fillStyle = '#112233';
        ctx.beginPath(); ctx.moveTo(0,620); ctx.lineTo(220,380); ctx.lineTo(480,620); ctx.fill();
        ctx.beginPath(); ctx.moveTo(400,620); ctx.lineTo(680,320); ctx.lineTo(980,620); ctx.fill();
        ctx.beginPath(); ctx.moveTo(800,620); ctx.lineTo(1120,280); ctx.lineTo(1480,620); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = '20px Press Start 2P';
        ctx.fillText('✦', 120, 80); ctx.fillText('✦', 380, 120); ctx.fillText('✦', 650, 60);
        ctx.fillText('✦', 920, 150); ctx.fillText('✦', 1150, 90); ctx.fillText('✦', 1400, 130);
    }

    function draw() {
        drawBackground();
        ctx.fillStyle = '#1fd4b8';
        plataformas.forEach(p => {
            ctx.fillRect(p.x - cameraX, p.y, p.w, p.h);
            ctx.fillStyle = '#f0f8ff';
            ctx.fillRect(p.x - cameraX, p.y - 6, p.w, 8);
            ctx.fillStyle = '#1fd4b8';
        });

        // Lobo
        ctx.fillStyle = '#d0d0d0';
        ctx.fillRect(player.x - cameraX, player.y, player.width, player.height);
        ctx.fillStyle = '#a0a0a0';
        ctx.fillRect(player.x - cameraX + 6, player.y - 8, 12, 12);
        ctx.fillRect(player.x - cameraX + 34, player.y - 8, 12, 12);
        ctx.fillStyle = '#222';
        ctx.fillRect(player.x - cameraX + 18, player.y + 18, 18, 12);
        ctx.fillStyle = '#000';
        ctx.fillRect(player.x - cameraX + 12, player.y + 12, 8, 8);
        ctx.fillRect(player.x - cameraX + 32, player.y + 12, 8, 8);
        ctx.fillStyle = '#fff';
        ctx.fillRect(player.x - cameraX + 14, player.y + 14, 3, 3);
        ctx.fillRect(player.x - cameraX + 34, player.y + 14, 3, 3);
        ctx.fillStyle = '#a0a0a0';
        ctx.fillRect(player.x - cameraX - 12, player.y + 22, 18, 10);

        ctx.fillStyle = '#ffff00';
        ctx.font = 'bold 48px Press Start 2P';
        estrellas.forEach(star => {
            if (!star.collected) ctx.fillText('★', star.x - cameraX, star.y);
        });

        document.getElementById('gameHUD').innerHTML = `Vidas: ${player.lives} &nbsp;&nbsp; Nivel ${modulo}-${numero} &nbsp;&nbsp; Estrellas: ${estrellas.filter(s => s.collected).length}/6`;
    }

    function update() {
        if (currentQuestion) return;
        player.vx = 0;
        if (keys['ArrowLeft'] || keys['a']) player.vx = -9;
        if (keys['ArrowRight'] || keys['d']) player.vx = 9;
        if ((keys[' '] || keys['ArrowUp']) && !player.jumping) {
            player.vy = -19;
            player.jumping = true;
        }
        player.vy += 0.95;
        player.x += player.vx;
        player.y += player.vy;
        player.jumping = true;

        plataformas.forEach(p => {
            if (player.x < p.x + p.w && player.x + player.width > p.x &&
                player.y + player.height > p.y && player.y + player.height - player.vy <= p.y) {
                player.y = p.y - player.height;
                player.vy = 0;
                player.jumping = false;
            }
        });

        if (player.x < 0) player.x = 0;

        estrellas.forEach(star => {
            if (!star.collected && player.x < star.x + 40 && player.x + player.width > star.x &&
                player.y < star.y + 40 && player.y + player.height > star.y - 15) {
                star.collected = true;
                if (availableQuestions.length === 0) availableQuestions = [...preguntasNivel];
                const idx = Math.floor(Math.random() * availableQuestions.length);
                const pregunta = availableQuestions[idx];
                availableQuestions.splice(idx, 1);
                mostrarPreguntaEnJuego(pregunta);
            }
        });

        if (player.x - cameraX > 620) cameraX = player.x - 620;

        if (estrellas.every(s => s.collected)) {
            saveProgress(moduloActual, numeroActual);
            const starsEarned = player.lives;
            showFeedback(`¡NIVEL COMPLETADO!<br>${'⭐'.repeat(starsEarned)}`, true);
            setTimeout(salirDelJuego, 1800);
        }
    }

    function gameLoop() {
        update();
        draw();
        requestAnimationFrame(gameLoop);
    }
    gameLoop();
}

// ==================== PREGUNTA EN EL JUEGO ====================
function mostrarPreguntaEnJuego(pregunta) {
    currentQuestion = true;
    currentPreguntaCorrecta = pregunta.correct || pregunta.answer;

    const div = document.createElement('div');
    div.className = 'question-overlay';
    let html = `<h3>${pregunta.q}</h3><div id="opcionesJuego"></div>`;

    if (pregunta.type === "input") {
        html += `<input id="inputRespuesta" type="text" placeholder="Escribe aquí..." style="width:80%; margin:15px auto; padding:12px; font-size:18px;">`;
    } else {
        pregunta.options.forEach((op, i) => {
            html += `<label style="display:block; margin:14px 0; padding:16px; background:rgba(255,255,255,0.15); border-radius:10px; cursor:pointer;">
                        <input type="radio" name="respuestaJuego" value="${i}" style="margin-right:14px;"> ${op}
                     </label>`;
        });
    }
    html += `<button onclick="responderPreguntaJuego(${pregunta.type === 'input' ? 'true' : 'false'})">RESPONDER</button>`;
    div.innerHTML = html;
    document.body.appendChild(div);
    window.tempQuestionDiv = div;
}

window.responderPreguntaJuego = function(isInput) {
    let respuesta;
    if (isInput) {
        respuesta = document.getElementById('inputRespuesta').value.trim().toLowerCase();
    } else {
        const sel = document.querySelector('input[name="respuestaJuego"]:checked');
        if (!sel) { alert("Elige una respuesta"); return; }
        respuesta = parseInt(sel.value);
    }

    const esCorrecta = isInput ? respuesta === currentPreguntaCorrecta.toLowerCase() : respuesta === currentPreguntaCorrecta;

    showFeedback(esCorrecta ? "CORRECTO" : "INCORRECTO", esCorrecta);

    if (!esCorrecta) {
        if (player && player.lives > 0) player.lives--;
        if (player && player.lives <= 0) {
            showFeedback("GAME OVER", false);
            setTimeout(salirDelJuego, 1200);
            return;
        }
    }

    if (window.tempQuestionDiv) {
        window.tempQuestionDiv.remove();
        window.tempQuestionDiv = null;
    }
    currentQuestion = false;
};

// ==================== INICIO ====================
window.onload = () => {
    crearEstrellas();
    crearNivelesFlotantes();
    crearNubes();
    console.log('%c⭐ STAR LANGUAJES cargado correctamente!', 'color:#1fd4b8; font-size:16px');
};