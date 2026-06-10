/* ====================================================
   QUIZ ROMÁNTICO — audio.js
   HTML5 Audio (Archivos locales) + efectos Web Audio API
   ==================================================== */

// ── Estado del Reproductor Local ───────────────────
let localPlayer    = new Audio();
let audioStopTimer = null;

// ── AudioEngine para efectos ───────────────────────
class AudioEngine {
    constructor() {
        this.ctx        = null;
        this.masterGain = null;
        this.muted      = false;
    }

    init() {
        if (this.ctx) {
            if (this.ctx.state === 'suspended') this.ctx.resume();
            return;
        }
        this.ctx        = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.55;
        this.masterGain.connect(this.ctx.destination);
    }

    toggle() {
        if (!this.ctx) return;
        this.muted = !this.muted;
        this.masterGain.gain.setTargetAtTime(
            this.muted ? 0 : 0.55,
            this.ctx.currentTime, 0.15
        );
        // También silenciar la música local
        localPlayer.muted = this.muted;
        return this.muted;
    }

    // ── Primitiva: tono ──────────────────────────────
    _tone(freq, duration, { type='sine', vol=0.3, delay=0, attack=0.01, release=0.05 }={}) {
        if (!this.ctx) return;
        const osc  = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.type            = type;
        osc.frequency.value = freq;
        const t = this.ctx.currentTime + delay;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(vol, t + attack);
        gain.gain.setValueAtTime(vol, t + duration - release);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
        osc.start(t);
        osc.stop(t + duration + 0.05);
    }

    // ── Efectos de sonido ────────────────────────────
    playClick() {
        this._tone(900, 0.06, { vol: 0.1, attack: 0.005, release: 0.04 });
    }

    playSuccess() {
        [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, i) => {
            this._tone(f, 0.35, { vol: 0.2, delay: i * 0.09, release: 0.12 });
        });
        [523.25, 659.25, 783.99].forEach(f => {
            this._tone(f, 0.7, { vol: 0.08, delay: 0.5, attack: 0.05, release: 0.3 });
        });
    }

    playError() {
        this._tone(220, 0.12, { type: 'sawtooth', vol: 0.15 });
        this._tone(180, 0.25, { type: 'sawtooth', vol: 0.12, delay: 0.1 });
    }

    playCorrectAnswer() {
        [659.25, 783.99, 1046.50].forEach((f, i) => {
            this._tone(f, 0.4, { vol: 0.18, delay: i * 0.12 });
        });
    }

    playWrongAnswer() {
        this._tone(311, 0.18, { type: 'triangle', vol: 0.18 });
        this._tone(277, 0.3,  { type: 'triangle', vol: 0.14, delay: 0.1 });
    }

    playTransition() {
        if (!this.ctx) return;
        const osc  = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain); gain.connect(this.masterGain);
        osc.type = 'sine';
        const t = this.ctx.currentTime;
        osc.frequency.setValueAtTime(300, t);
        osc.frequency.exponentialRampToValueAtTime(700, t + 0.25);
        gain.gain.setValueAtTime(0.16, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        osc.start(t); osc.stop(t + 0.35);
    }

    playHint() {
        this._tone(440, 0.1,  { vol: 0.14, delay: 0    });
        this._tone(554, 0.15, { vol: 0.14, delay: 0.1  });
        this._tone(659, 0.25, { vol: 0.16, delay: 0.22 });
    }

    playRouletteTick() {
        this._tone(1200, 0.03, { type: 'sine', vol: 0.08, attack: 0.002, release: 0.015 });
    }

    playVictory() {
        const melody = [
            [523.25,0.15],[523.25,0.15],[523.25,0.15],[659.25,0.45],
            [622.25,0.15],[587.33,0.15],[523.25,0.15],[659.25,0.45],
            [622.25,0.15],[587.33,0.15],[523.25,0.6]
        ];
        let t = 0;
        melody.forEach(([f, d]) => {
            this._tone(f, d + 0.1, { vol: 0.25, delay: t, attack: 0.01, release: 0.06 });
            t += d;
        });
        [[261.63,329.63,392],[261.63,329.63,392],[246.94,311.13,369.99],[261.63,329.63,392]]
            .forEach(([...freqs], ci) => {
                freqs.forEach(f => {
                    this._tone(f, ci < 3 ? 0.6 : 1.0, { vol: 0.05, delay: ci * 0.6, attack: 0.05, release: 0.2 });
                });
            });
    }
}

const audio = new AudioEngine();

// ════════════════════════════════════════════════════
//  REPRODUCTOR LOCAL
// ════════════════════════════════════════════════════

// Eventos del Audio local
localPlayer.addEventListener('play', () => {
    updatePlayerUI(true, 'Reproduciendo... 🎶');
});

localPlayer.addEventListener('pause', () => {
    updatePlayerUI(false, null);
});

localPlayer.addEventListener('ended', () => {
    updatePlayerUI(false, '⏹ Fragmento terminado — ¡Adivina!');
});

localPlayer.addEventListener('error', () => {
    console.error("Error al cargar el archivo de audio local.");
    updatePlayerUI(false, '⚠️ Archivo no encontrado. Asegúrate de haberlo descargado.');
});

/** Reproduce un fragmento de la canción de la ronda actual */
function playFragment(archivo, startSec, durSec) {
    stopFragment();

    localPlayer.volume = 0.8;
    localPlayer.muted = audio.muted;

    updatePlayerUI(true, '⏳ Cargando canción...');

    const iniciarReproduccion = () => {
        localPlayer.currentTime = startSec;
        localPlayer.play().then(() => {
            // Detener automáticamente al terminar el fragmento
            clearTimeout(audioStopTimer);
            audioStopTimer = setTimeout(() => {
                localPlayer.pause();
                updatePlayerUI(false, '⏹ Fragmento terminado — ¡Adivina!');
            }, durSec * 1000);
        }).catch(err => {
            console.warn('Playback falló o fue bloqueado por el navegador:', err);
            updatePlayerUI(false, '▶ Presiona play para escuchar');
        });
    };

    // Verificar si ya es la misma canción (ej. al pedir pista)
    if (localPlayer.src.includes(encodeURIComponent(archivo)) || localPlayer.src.includes(archivo.replace(/\s/g, '%20'))) {
        if (localPlayer.readyState >= 1) { // HAVE_METADATA
            iniciarReproduccion();
            return;
        }
    }

    localPlayer.src = `assets/audio/${archivo}`;
    
    // Esperar a que cargue la metadata para poder modificar el currentTime de forma segura
    localPlayer.onloadedmetadata = () => {
        iniciarReproduccion();
    };
}

/** Pausa/resume desde el botón */
function togglePlayback() {
    if (localPlayer.paused) {
        localPlayer.play().catch(e => console.warn(e));
    } else {
        localPlayer.pause();
    }
}

/** Detiene y limpia el fragmento */
function stopFragment() {
    clearTimeout(audioStopTimer);
    if (!localPlayer.paused) {
        localPlayer.pause();
    }
    localPlayer.currentTime = 0;
    updatePlayerUI(false, null);
}

function updatePlayerUI(playing, msg) {
    const btn  = document.getElementById('btn-play-pause');
    const hint = document.getElementById('player-hint');
    const onda = document.getElementById('onda-anim');
    if (!btn) return;

    btn.textContent = playing ? '⏸ Pausar' : '▶ Escuchar';
    btn.classList.toggle('playing', playing);

    if (onda) onda.classList.toggle('activa', playing);

    if (hint && msg) hint.textContent = msg;
}
