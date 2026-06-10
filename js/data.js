// ============================================
// RONDAS DEL QUIZ ROMÁNTICO — 11 Preguntas Nuevas
// archivo    → nombre del archivo mp3 en la carpeta assets/audio/
// startSec   → segundo donde empieza el fragmento
// durSec     → duración del fragmento en segundos
// ============================================
const RONDAS = [
    // ── RONDA 1 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "CNCO - Para Enamorarte (Pseudo Video).mp3",
        startSec:  45,
        durSec:    3,
        pista: "Habla sobre los pasos para conquistar a alguien... 💖",
        respuestasAceptadas: ["para enamorarte", "cnco para enamorarte", "cnco"],
        tituloReal: "Para Enamorarte — CNCO"
      },
      preguntaPersonal: {
        pregunta: "¿Qué es lo primero que pensé cuando te vi por primera vez?",
        opciones: [
          "A) Que eras muy tímida",
          "B) Que tenías los ojos más hermosos del mundo",
          "C) Que quería hablarte pero me daba nervios",
          "D) Que íbamos a ser grandes amigos"
        ],
        correcta: 1,
        explicacion: "Esa mirada tuya me atrapó desde el primer segundo. No podía dejar de ver tus ojos. 🥺"
      }
    },

    // ── RONDA 2 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "CNCO - Quisiera (Official Video).mp3",
        startSec:  55,
        durSec:    2,
        pista: "Un clásico de CNCO sobre desear tenerte a cada momento 🕰️",
        respuestasAceptadas: ["quisiera", "cnco quisiera"],
        tituloReal: "Quisiera — CNCO"
      },
      preguntaPersonal: {
        pregunta: "¿Cuál es mi plan ideal absoluto para pasar un domingo perfecto a tu lado?",
        opciones: [
          "A) Maratón de películas en pijama y cama todo el día",
          "B) Cocinar algo juntos en la cocina mientras escuchamos música",
          "C) Ir a desayunar a un lugar bonito y quedarnos platicando por horas",
          "D) Un viaje improvisado en carretera cantando a todo pulmón"
        ],
        correcta: 3,
        explicacion: "Ventanas abajo, música a todo volumen y tú a mi lado. Ese roadtrip improvisado sería el domingo más perfecto de mi vida. 🛣️🎶"
      }
    },

    // ── RONDA 3 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "CNCO - Tan Fácil (Official Video).mp3",
        startSec:  50,
        durSec:    1,
        pista: "Con esta canción nos dicen que el amor puede ser muy sencillo ✨",
        respuestasAceptadas: ["tan facil", "tan fácil", "cnco tan facil"],
        tituloReal: "Tan Fácil — CNCO"
      },
      preguntaPersonal: {
        pregunta: "¿Cuál de estas canciones de Morat define mejor lo que sentí cuando entraste a mi vida?",
        opciones: [
          "A) \"Mi nuevo vicio\"",
          "B) \"Porfa no te vayas\"",
          "C) \"No se va\"",
          "D) \"Aprender a quererte\""
        ],
        correcta: 3,
        explicacion: "\"Aprender a Quererte\" porque contigo descubrí una forma de querer que nunca antes había conocido. Eres mi favorita. 💜"
      }
    },

    // ── RONDA 4 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "Leslie Grace, Becky G, CNCO - Díganle (Official Tainy Remix Video).mp3",
        startSec:  45,
        durSec:    2,
        pista: "Una colaboración genial de Leslie Grace, Becky G y CNCO 🎶",
        respuestasAceptadas: ["diganle", "díganle", "diganle remix"],
        tituloReal: "Díganle — Leslie Grace, Becky G, CNCO"
      },
      preguntaPersonal: {
        pregunta: "¿Cuál es mi mayor motivación para meterle tantas horas al código y a la universidad?",
        opciones: [
          "A) Salir en primer puesto y ganar una beca",
          "B) Terminar rápido para no volver a ver un libro jamás",
          "C) Construir un futuro estable y bonito para los dos",
          "D) Demostrarme a mí mismo que soy el mejor en lo que hago"
        ],
        correcta: 2,
        explicacion: "Cada línea de código que escribo lleva tu nombre. Todo este esfuerzo es para construir algo lindo para los dos. 💻❤️"
      }
    },

    // ── RONDA 5 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "Mon Laferte - Amor Completo.mp3",
        startSec:  60,
        durSec:    5,
        pista: "Una canción muy romántica e intensa de Mon Laferte 🌹",
        respuestasAceptadas: ["amor completo", "mon laferte", "mon laferte amor completo"],
        tituloReal: "Amor Completo — Mon Laferte"
      },
      preguntaPersonal: {
        pregunta: "Si nos da un antojo de madrugada mientras hablamos, ¿qué es lo que más desearía que apareciera en mi mesa?",
        opciones: [
          "A) Una hamburguesa bien grasosa de McDonald's",
          "B) Una pizza gigante para compartir por videollamada",
          "C) Un dulce o chocolate para calmar la ansiedad",
          "D) Un balde de alitas picantes con bastante crema"
        ],
        correcta: 0,
        explicacion: "Una Big Mac a las 2am mientras te cuento cosas. Eso es la felicidad absoluta para mí. 🍔🌙"
      }
    },

    // ── RONDA 6 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "Morat - Cómo Te Atreves (Video Oficial).mp3",
        startSec:  64,
        durSec:    1.5,
        pista: "El clásico de Morat... '¿A volver? A darle vida...' 🎸",
        respuestasAceptadas: ["como te atreves", "cómo te atreves", "morat como te atreves"],
        tituloReal: "Cómo Te Atreves — Morat"
      },
      preguntaPersonal: {
        pregunta: "¿Qué es lo que más me cuesta controlar cuando entramos en una pequeña discusión?",
        opciones: [
          "A) Que me da por darte la razón en todo para acabar rápido",
          "B) Mis ganas de quedarme callado y encerrarme en mi mundo",
          "C) Que me pongo muy intenso y hablo sin parar",
          "D) Que me olvido rápido de por qué estábamos peleando"
        ],
        correcta: 1,
        explicacion: "A veces me encierro en mi mundo cuando no sé cómo expresar lo que siento. Prometo trabajar en eso por nosotros. 🤍"
      }
    },

    // ── RONDA 7 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "Morat - No Hay Más Que Hablar.mp3",
        startSec:  50,
        durSec:    2,
        pista: "Una canción de Morat donde no quedan más palabras 🤐",
        respuestasAceptadas: ["no hay mas que hablar", "no hay más que hablar", "morat no hay mas que hablar"],
        tituloReal: "No Hay Más Que Hablar — Morat"
      },
      preguntaPersonal: {
        pregunta: "¿Qué detalle físico tuyo es el primero que busco con la mirada apenas te veo venir desde lejos?",
        opciones: [
          "A) Tu outfit o cómo te combinaste la ropa ese día",
          "B) Tus ojos y la forma en que me miras al reconocerme",
          "C) Tu tetas",
          "D) Tu cabello y cómo te lo acomodaste para la cita"
        ],
        correcta: 1,
        explicacion: "Son esos ojos y esa mirada cuando me reconoces. Se me acelera el corazón cada vez sin falta. 👀💖"
      }
    },

    // ── RONDA 8 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "Morat - No Se Va.mp3",
        startSec:  62,
        durSec:    2,
        pista: "Habla de un amor que se queda tatuado y... no se va. ♾️",
        respuestasAceptadas: ["no se va", "morat no se va"],
        tituloReal: "No Se Va — Morat"
      },
      preguntaPersonal: {
        pregunta: "¿Cuál es el sueño o meta a largo plazo que más me emociona construir a tu lado en el futuro?",
        opciones: [
          "A) Tener una empresa gigante de tecnología juntos",
          "B) Viajar por el mundo y tener nuestro propio rincón seguro donde pertenecer",
          "C) Comprar una colección gigante de videojuegos y consolas",
          "D) Mudarnos a una ciudad enorme y no parar de salir de fiesta"
        ],
        correcta: 1,
        explicacion: "Quiero conocer el mundo contigo y tener nuestro lugarcito seguro al que siempre regresar. Eso es todo lo que necesito. 🌍🏠"
      }
    },

    // ── RONDA 9 ────────────────────────────────────────────────
    {
      cancion: {
        archivo:   "Morat - Nunca Te Olvidé.mp3",
        startSec:  45,
        durSec:    3,
        pista: "El título lo dice claro, un amor que nunca fue olvidado 🧠",
        respuestasAceptadas: ["nunca te olvide", "nunca te olvidé", "morat nunca te olvide"],
        tituloReal: "Nunca Te Olvidé — Morat"
      },
      preguntaPersonal: {
        pregunta: "¿De qué color son mis ojos?",
        opciones: [
          "A) Negros",
          "B) Marrones oscuros",
          "C) Marrones claros",
          "D) Verdosos"
        ],
        correcta: 1,
        explicacion: "Son marrones oscuros. Y curiosidad: son los primeros que busco cada vez que te veo. 🤎"
      }
    },

    // ── RONDA 10 ───────────────────────────────────────────────
    {
      cancion: {
        archivo:   "Morat, Silvestre Dangond - Lo poco que yo quiero (Video Oficial).mp3",
        startSec:  45,
        durSec:    3,
        pista: "Colaboración entre Morat y un grande del vallenato 🪗",
        respuestasAceptadas: ["lo poco que yo quiero", "lo poco", "morat lo poco que yo quiero"],
        tituloReal: "Lo Poco Que Yo Quiero — Morat & Silvestre Dangond"
      },
      preguntaPersonal: {
        pregunta: "¿Qué bebida caliente prefiero tomar cuando el clima está frío o voy a una cafetería?",
        opciones: [
          "A) Té puro",
          "B) Chocolate caliente",
          "C) Café / Capuccino",
          "D) Manzanilla o infusión"
        ],
        correcta: 2,
        explicacion: "Un buen café o capuccino. Ojalá un día tomarnos uno juntos sin prisa en una cafetería chida. ☕✨"
      }
    },

    // ── RONDA 11 ───────────────────────────────────────────────
    {
      cancion: {
        archivo:   "CNCO - Para Enamorarte (Pseudo Video).mp3",
        startSec:  120,
        durSec:    3,
        pista: "Esta canción te la dedico desde el primer día que te vi 💌",
        respuestasAceptadas: ["para enamorarte", "cnco para enamorarte", "cnco"],
        tituloReal: "Para Enamorarte — CNCO"
      },
      preguntaPersonal: {
        pregunta: "¿Cuál es mi talla de camiseta o polo normalmente?",
        opciones: [
          "A) S",
          "B) M",
          "C) L",
          "D) XL"
        ],
        correcta: 1,
        explicacion: "¡M! Aunque si algún día me prestas una tuya de mi talla yo la acepto sin dudarlo. 😏🤍"
      }
    }
];

// ── PREMIOS DE LA RULETA (Configurables) ──────────────
const PREMIOS_RULETA = [
    { id: 1, texto: "Un mcDonald 🍽️❤️", color: "#ff4b82" },
    { id: 2, texto: "Pestañas 💆‍♂️✨", color: "#a78bfa" },
    { id: 3, texto: " entrada para ver Obsession.  🍿", color: "#ff7675" },
    { id: 4, texto: "unas zapatillas 🎁✨", color: "#fdcb6e" },
    { id: 5, texto: "Carrito de shein  🪄💫", color: "#00cec9" }
];
