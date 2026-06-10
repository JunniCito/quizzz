// ============================================
//  QUIZ ROMÁNTICO — main.js
//  Score · Hints · Progress Bar · Confetti · Audio
// ============================================

let rondaActual    = 0;
let puntos         = 0;
let usoPista       = false;
let intentosFallidos = 0;

// ── Variables Estado Ruleta ───────────────────
let intentosRestantes = 2;
let premiosGanados    = [];
let ruletaAngulo      = 0;
let ruletaGirando     = false;
const premiosListados = typeof PREMIOS_RULETA !== 'undefined' ? PREMIOS_RULETA : [];

// ── DOM refs ──────────────────────────────────
const pantallaInicio  = document.getElementById('pantalla-inicio');
const pantallaJuego   = document.getElementById('pantalla-juego');
const pantallaFinal   = document.getElementById('pantalla-final');
const pantallaRuleta  = document.getElementById('pantalla-ruleta');

const btnIrRuleta      = document.getElementById('btn-ir-ruleta');
const btnGirar         = document.getElementById('btn-girar');
const intentosTexto    = document.getElementById('intentos-texto');
const cajaPremios      = document.getElementById('caja-premios-ganados');
const listaPremios     = document.getElementById('lista-premios-ganados');
const btnFinalReintent = document.getElementById('btn-final-reintentar');

const faseCancion     = document.getElementById('fase-cancion');
const fasePregunta    = document.getElementById('fase-pregunta');

// textoLetra ya no se usa (ahora reproducimos audio de YouTube)
const inputCancion    = document.getElementById('input-cancion');
const btnAdivinar     = document.getElementById('btn-adivinar-cancion');
const errorCancion    = document.getElementById('error-cancion');
const exitoCancion    = document.getElementById('exito-cancion');
const tituloCancionReal = document.getElementById('titulo-cancion-real');
const btnPista        = document.getElementById('btn-pista');
const textoPista      = document.getElementById('texto-pista');

const progresoRonda   = document.getElementById('progreso-ronda');
const barraProgreso   = document.getElementById('barra-progreso');
const scoreDisplay    = document.getElementById('score-display');

const textoPregunta      = document.getElementById('texto-pregunta');
const contenedorOpciones = document.getElementById('contenedor-opciones');
const resultadoPregunta  = document.getElementById('resultado-pregunta');
const tituloResultado    = document.getElementById('titulo-resultado');
const explicacionResultado = document.getElementById('explicacion-resultado');
const btnSiguienteRonda  = document.getElementById('btn-siguiente-ronda');

const puntajeFinal    = document.getElementById('puntaje-final');
const mensajeFinal    = document.getElementById('mensaje-final');
const btnReintentar   = document.getElementById('btn-reintentar');
const btnMute         = document.getElementById('btn-mute');

// ── Botón Mute ────────────────────────────────
btnMute.addEventListener('click', () => {
    audio.init();
    const estaEnMute = audio.toggle();
    btnMute.textContent  = estaEnMute ? '🔇' : '🎵';
    btnMute.title        = estaEnMute ? 'Activar sonido' : 'Silenciar';
    btnMute.classList.toggle('muted', estaEnMute);
});

// ── Arrancar ──────────────────────────────────
document.getElementById('btn-comenzar').addEventListener('click', () => {
    audio.init();
    audio.playClick();

    // Mezclar las rondas aleatoriamente (Shuffle)
    RONDAS.sort(() => Math.random() - 0.5);

    pantallaInicio.classList.remove('activa');
    pantallaJuego.classList.add('activa');
    cargarRonda(0);
});

// ── Normalizar texto ──────────────────────────
function normalizar(texto) {
    return texto
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().trim()
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()'"¿?¡!]/g, "")
        .replace(/\s{2,}/g, " ");
}

// ── Cargar ronda ──────────────────────────────
function cargarRonda(indice) {
    const ronda = RONDAS[indice];
    usoPista         = false;
    intentosFallidos = 0;

    // Progreso
    progresoRonda.textContent = `Ronda ${indice + 1} de ${RONDAS.length}`;
    const pct = (indice / RONDAS.length) * 100;
    barraProgreso.style.width = pct + '%';
    actualizarScore();

    // Reset fases
    mostrarFase(faseCancion, fasePregunta);

    // Canción
    inputCancion.value    = '';
    inputCancion.disabled = false;
    setTimeout(() => inputCancion.focus(), 300);
    btnAdivinar.style.display = 'block';
    errorCancion.classList.add('oculta');
    exitoCancion.classList.add('oculta');

    // Reproducir fragmento local
    stopFragment();
    updatePlayerUI(false, 'Presiona ▶ para escuchar el fragmento');
    // Auto-play después de un pequeño delay
    setTimeout(() => {
        playFragment(
            ronda.cancion.archivo,
            ronda.cancion.startSec,
            ronda.cancion.durSec
        );
    }, 600);

    // Pista
    btnPista.classList.remove('oculta');
    textoPista.classList.add('oculta');
    textoPista.textContent = ronda.cancion.pista;

    // Pregunta personal (pre-renderizar)
    textoPregunta.textContent = ronda.preguntaPersonal.pregunta;
    contenedorOpciones.innerHTML = '';
    resultadoPregunta.classList.add('oculta');

    ronda.preguntaPersonal.opciones.forEach((opcion, i) => {
        const btn = document.createElement('button');
        btn.classList.add('opcion-btn');
        btn.textContent = opcion;
        btn.setAttribute('id', `opcion-${i}`);
        btn.onclick = () => {
            audio.playClick();
            seleccionarOpcion(i, ronda.preguntaPersonal.correcta, btn, ronda.preguntaPersonal.explicacion);
        };
        contenedorOpciones.appendChild(btn);
    });
}

// ── Pista ─────────────────────────────────────
btnPista.addEventListener('click', () => {
    audio.playHint();
    usoPista = true;
    textoPista.classList.remove('oculta');
    btnPista.classList.add('oculta');

    // Reproducir 2 segundos extra de la canción como pista de audio
    const ronda = RONDAS[rondaActual];
    playFragment(
        ronda.cancion.archivo,
        ronda.cancion.startSec,
        ronda.cancion.durSec + 2
    );
});

// ── Validar canción ───────────────────────────
btnAdivinar.addEventListener('click', validarCancion);
inputCancion.addEventListener('keypress', e => {
    if (e.key === 'Enter') validarCancion();
});

function validarCancion() {
    const resp  = normalizar(inputCancion.value);
    const ronda = RONDAS[rondaActual];

    if (!resp) return;

    const acierto = ronda.cancion.respuestasAceptadas.some(r =>
        normalizar(r) === resp || resp.includes(normalizar(r))
    );

    if (acierto) {
        puntos += usoPista ? 1 : 2;
        audio.playSuccess();

        errorCancion.classList.add('oculta');
        inputCancion.disabled     = true;
        btnAdivinar.style.display = 'none';
        btnPista.classList.add('oculta');
        textoPista.classList.add('oculta');

        tituloCancionReal.textContent = ronda.cancion.tituloReal;
        exitoCancion.classList.remove('oculta');
        actualizarScore();

        setTimeout(() => {
            stopFragment();
            audio.playTransition();
            mostrarFase(fasePregunta, faseCancion);
        }, 2200);

    } else {
        intentosFallidos++;
        audio.playError();
        sacudir(inputCancion);

        errorCancion.classList.remove('oculta');
        errorCancion.textContent = intentosFallidos >= 2 && !usoPista
            ? '¡Casi! ¿Quieres una pista? 💡'
            : '¡Casi! Sigue intentándolo 😉';
    }
}

// ── Seleccionar opción ────────────────────────
function seleccionarOpcion(elegido, correcto, btnElegido, explicacion) {
    const botones = contenedorOpciones.querySelectorAll('button');

    botones.forEach((btn, i) => {
        btn.disabled = true;
        if (i === correcto)                       btn.classList.add('correcta');
        else if (i === elegido && elegido !== correcto) btn.classList.add('incorrecta');
    });

    resultadoPregunta.className = 'resultado-caja';
    resultadoPregunta.classList.remove('oculta');

    if (elegido === correcto) {
        puntos += 3;
        audio.playCorrectAnswer();
        resultadoPregunta.classList.add('acierto');
        tituloResultado.textContent = '¡Totalmente correcto! 🥰';
    } else {
        audio.playWrongAnswer();
        resultadoPregunta.classList.add('fallo');
        tituloResultado.textContent = 'Oops... No exactamente 😅';
    }

    explicacionResultado.textContent = explicacion;
    actualizarScore();
}

// ── Siguiente ronda ───────────────────────────
btnSiguienteRonda.addEventListener('click', () => {
    audio.playClick();
    rondaActual++;
    if (rondaActual < RONDAS.length) {
        audio.playTransition();
        setTimeout(() => cargarRonda(rondaActual), 100);
    } else {
        terminarJuego();
    }
});

// ── Terminar juego ────────────────────────────
function terminarJuego() {
    barraProgreso.style.width = '100%';
    stopFragment();

    setTimeout(() => {
        audio.playVictory();
    }, 400);

    pantallaJuego.classList.remove('activa');
    pantallaFinal.classList.add('activa');

    const max = RONDAS.length * 5;
    puntajeFinal.textContent = `${puntos} / ${max}`;

    const pct = puntos / max;
    if (pct >= 0.85) {
        mensajeFinal.textContent = "¡Perfecto! Me conoces mejor que nadie en este mundo. 💖 Eres literalmente mi persona favorita.";
    } else if (pct >= 0.6) {
        mensajeFinal.textContent = "¡Muy bien! Conoces bastante sobre mí... aunque aún te guardo alguna sorpresa. 😏💙";
    } else {
        mensajeFinal.textContent = "No te preocupes, tenemos toda la vida para conocernos mejor. Y yo quiero exactamente eso. 🌹";
    }

    // Si tiene más de 20 puntos, habilitamos la Ruleta
    if (puntos > 20) {
        btnIrRuleta.classList.remove('oculta');
    } else {
        btnIrRuleta.classList.add('oculta');
    }

    lanzarConfetti();
}

// ── Reiniciar ─────────────────────────────────
btnReintentar.addEventListener('click', () => {
    audio.playClick();
    rondaActual = 0;
    puntos      = 0;
    stopFragment();
    pantallaFinal.classList.remove('activa');
    pantallaJuego.classList.add('activa');
    cargarRonda(0);
});

// ── Helpers UI ────────────────────────────────
function mostrarFase(mostrar, ocultar) {
    ocultar.classList.remove('activa');
    ocultar.classList.add('oculta');
    mostrar.classList.remove('oculta');
    mostrar.classList.add('activa');
}

function sacudir(el) {
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 500);
}

function actualizarScore() {
    scoreDisplay.textContent = `⭐ ${puntos} pts`;
}

// ── Confetti ──────────────────────────────────
function lanzarConfetti() {
    const colores = ['#ff4b82', '#ffb199', '#a78bfa', '#34d399', '#fbbf24', '#60a5fa', '#f9a8d4'];
    const canvas  = document.getElementById('confetti-canvas');
    const ctx     = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';

    const particulas = Array.from({ length: 180 }, () => ({
        x:     Math.random() * canvas.width,
        y:     Math.random() * -canvas.height,
        r:     Math.random() * 9 + 4,
        d:     Math.random() * 3 + 1,
        color: colores[Math.floor(Math.random() * colores.length)],
        tilt:  Math.random() * 10 - 10,
        tiltAngle: 0,
        tiltSpeed: Math.random() * 0.1 + 0.04,
        shape: Math.random() > 0.5 ? 'circle' : 'rect'
    }));

    let elapsed = 0;
    let frame;

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particulas.forEach(p => {
            ctx.save();
            ctx.translate(p.x + p.tilt, p.y);
            ctx.rotate(p.tiltAngle);
            ctx.fillStyle = p.color;

            if (p.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, p.r / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r / 1.5);
            }
            ctx.restore();

            p.tiltAngle += p.tiltSpeed;
            p.y += p.d + 1.5;
            p.tilt = Math.sin(p.tiltAngle) * 14;

            if (p.y > canvas.height) {
                p.x = Math.random() * canvas.width;
                p.y = -10;
            }
        });

        elapsed += 16;
        if (elapsed < 7000) {
            frame = requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            canvas.style.display = 'none';
            cancelAnimationFrame(frame);
        }
    }
    draw();
}

// ════════════════════════════════════════════════════
//  LÓGICA Y DIBUJADO DE LA RULETA
// ════════════════════════════════════════════════════

btnIrRuleta.addEventListener('click', () => {
    audio.playClick();
    pantallaFinal.classList.remove('activa');
    pantallaRuleta.classList.add('activa');
    iniciarRuleta();
});

btnGirar.addEventListener('click', () => {
    girarRuleta();
});

btnFinalReintent.addEventListener('click', () => {
    audio.playClick();
    pantallaRuleta.classList.remove('activa');
    pantallaJuego.classList.add('activa');
    
    // Resetear juego completo
    rondaActual = 0;
    puntos      = 0;
    stopFragment();
    cargarRonda(0);
});

function iniciarRuleta() {
    intentosRestantes = 2;
    premiosGanados = [];
    ruletaAngulo = 0;
    ruletaGirando = false;

    // Resetear DOM de la ruleta
    btnGirar.style.display = 'inline-block';
    btnGirar.disabled = false;
    btnGirar.style.opacity = '1';
    intentosTexto.style.display = 'block';
    intentosTexto.textContent = `Intentos restantes: ⭐ 2 / 2`;
    cajaPremios.classList.add('oculta');

    dibujarRuleta(0);
}

function dibujarRuleta(anguloActual) {
    const canvas = document.getElementById('canvas-ruleta');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cw = canvas.width;
    const ch = canvas.height;
    const cx = cw / 2;
    const cy = ch / 2;
    const radio = cx - 12;

    ctx.clearRect(0, 0, cw, ch);

    const numSg = premiosListados.length;
    if (numSg === 0) return;
    const arc = (2 * Math.PI) / numSg;

    for (let i = 0; i < numSg; i++) {
        const anguloInicio = anguloActual + i * arc;
        const anguloFin = anguloInicio + arc;

        // Dibujar arco
        ctx.beginPath();
        ctx.arc(cx, cy, radio, anguloInicio, anguloFin);
        ctx.lineTo(cx, cy);
        ctx.fillStyle = premiosListados[i].color;
        ctx.fill();

        // Borde del segmento
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    // Dibujar textos
    for (let i = 0; i < numSg; i++) {
        const anguloInicio = anguloActual + i * arc;
        const anguloFin = anguloInicio + arc;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(anguloInicio + arc / 2);
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 4;
        
        const fontSize = cw < 300 ? '11px' : '13px';
        ctx.font = `bold ${fontSize} Outfit, sans-serif`;
        
        const text = premiosListados[i].texto;
        // Text is drawn near the edge, pointing towards the center.
        // We limit its maximum width so it doesn't overlap the center circle.
        ctx.fillText(text, radio - 25, 0, radio - 65);
        ctx.restore();
    }

    // Círculo exterior (borde decorativo estilo casino)
    ctx.beginPath();
    ctx.arc(cx, cy, radio, 0, 2 * Math.PI);
    ctx.strokeStyle = '#2a1b38';
    ctx.lineWidth = 14;
    ctx.stroke();

    // Borde brillante exterior
    ctx.beginPath();
    ctx.arc(cx, cy, radio + 7, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dibujar "focos" o puntos en el borde
    const numDots = 24;
    for (let j = 0; j < numDots; j++) {
        const dotAngle = anguloActual + j * (2 * Math.PI / numDots);
        const dotX = cx + radio * Math.cos(dotAngle);
        const dotY = cy + radio * Math.sin(dotAngle);
        
        ctx.beginPath();
        ctx.arc(dotX, dotY, 3.5, 0, 2 * Math.PI);
        // Alternar colores de las luces
        ctx.fillStyle = j % 2 === 0 ? '#ffb3cc' : '#ffffff';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 8;
        ctx.fill();
    }
    ctx.shadowBlur = 0; // Resetear sombra

    // Centro de la ruleta
    ctx.beginPath();
    ctx.arc(cx, cy, 32, 0, 2 * Math.PI);
    ctx.fillStyle = '#110d26';
    ctx.strokeStyle = '#ff4b82';
    ctx.lineWidth = 4;
    ctx.fill();
    ctx.stroke();

    // Emoji de corazón centrado
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('💖', cx, cy + 2);
}

function girarRuleta() {
    if (ruletaGirando || intentosRestantes <= 0) return;

    ruletaGirando = true;
    btnGirar.disabled = true;
    btnGirar.style.opacity = '0.5';

    const numSg = premiosListados.length;
    const arc = (2 * Math.PI) / numSg;
    
    // Elegimos un premio aleatorio
    const targetIndex = Math.floor(Math.random() * numSg);

    // Calcular ángulo final
    const startAngle = ruletaAngulo;
    const vueltas = (6 + Math.floor(Math.random() * 4)) * 2 * Math.PI;
    // Queremos que el centro del targetIndex apunte hacia arriba (1.5 * Math.PI)
    const targetAngle = startAngle + vueltas + (1.5 * Math.PI - (targetIndex * arc + arc / 2) - (startAngle % (2 * Math.PI)));

    const duration = 4000;
    const startTime = Date.now();
    let lastSegment = -1;

    function animar() {
        const now = Date.now();
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        
        const ease = 1 - Math.pow(1 - t, 3); // easeOutCubic
        ruletaAngulo = startAngle + (targetAngle - startAngle) * ease;

        dibujarRuleta(ruletaAngulo);

        // Controlar el sonido "tick" al cambiar de segmento
        let localAngle = (1.5 * Math.PI - ruletaAngulo) % (2 * Math.PI);
        if (localAngle < 0) localAngle += 2 * Math.PI;
        const currentSegment = Math.floor(localAngle / arc) % numSg;

        if (currentSegment !== lastSegment && t < 0.95) {
            audio.playRouletteTick();
            lastSegment = currentSegment;
            
            // Animación de 'flick' para el puntero
            const pointer = document.querySelector('.ruleta-pointer');
            if (pointer) {
                pointer.classList.remove('flick');
                // Forzar reflow para reiniciar la animación
                void pointer.offsetWidth;
                pointer.classList.add('flick');
            }
        }

        if (t < 1) {
            requestAnimationFrame(animar);
        } else {
            ruletaGirando = false;
            ruletaAngulo = ruletaAngulo % (2 * Math.PI);
            btnGirar.disabled = false;
            btnGirar.style.opacity = '1';

            const premioGanado = premiosListados[targetIndex];
            premiosGanados.push(premioGanado.texto);
            intentosRestantes--;

            intentosTexto.textContent = `Intentos restantes: ⭐ ${intentosRestantes} / 2`;
            
            // Sonido e indicadores de éxito
            audio.playSuccess();
            lanzarConfetti();

            setTimeout(() => {
                alert(`¡Felicidades! 🎉 Has ganado: ${premioGanado.texto} 🎁`);

                if (intentosRestantes === 0) {
                    btnGirar.style.display = 'none';
                    intentosTexto.style.display = 'none';
                    mostrarCuponesFinales();
                }
            }, 600);
        }
    }

    requestAnimationFrame(animar);
}

function mostrarCuponesFinales() {
    listaPremios.innerHTML = '';
    premiosGanados.forEach(premio => {
        const li = document.createElement('li');
        li.textContent = premio;
        listaPremios.appendChild(li);
    });
    cajaPremios.classList.remove('oculta');
}
