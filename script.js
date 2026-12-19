/* =========================================
   todas las refs a los elementos que uso, para q esten una sola vez y no repetir cod
   ========================================= */
const bienvenida = document.querySelector("#bienvenida");
const app = document.querySelector("#app");
const contenedor = document.querySelector("#AbrirContenedor");
const superior = document.querySelector(".superior");
const mensaje = document.querySelector(".mensaje");
const corazon = document.querySelector(".corazon");
const btnAbrir = document.querySelector("#Abrir");
const btnCerrar = document.querySelector("#Cerrar");
const linkEntrar = document.querySelector("#link-entrar");


/* =========================================
   el sobre que se abre y se cierra
   ========================================= */
let cartaAbierta = false;

function abrirCarta() {
    if (cartaAbierta) return;   // esto es si está abierta la carta
    cartaAbierta = true;

    superior.classList.add("abrir-superior");
    bienvenida.classList.add("titulo-arriba");
    corazon.classList.add("quieto");


    setTimeout(() => {
        mensaje.classList.add("abrir-mensaje");
        superior.style.zIndex = -1;
    }, 700);
}

function cerrarCarta() {
    if (!cartaAbierta) return;
    cartaAbierta = false;

    mensaje.classList.remove("abrir-mensaje");


    setTimeout(() => {
        bienvenida.classList.remove("titulo-arriba");
        corazon.classList.remove("quieto");
        superior.style.zIndex = 0;
        superior.classList.remove("abrir-superior");
    }, 700);
}

btnAbrir.addEventListener("click", abrirCarta);
btnCerrar.addEventListener("click", cerrarCarta);
contenedor.addEventListener("click", abrirCarta);


/* =========================================
   lo que se ve al entrar a la app
   ========================================= */
function entrarApp() {
    bienvenida.classList.add("saliendo");

    setTimeout(() => {
        bienvenida.classList.add("oculta");
        app.classList.remove("oculta");
        window.scrollTo(0, 0);
    }, 500);
}

linkEntrar.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    entrarApp();
});


/* =========================================
   navegar entre las vistas de la app
   ========================================= */
const botonesNav = document.querySelectorAll(".nav-boton");
const vistas = document.querySelectorAll(".vista");

function cambiarVista(nombre) {
    vistas.forEach((vista) => {
        vista.classList.toggle("activa", vista.id === "vista-" + nombre);
    });
    botonesNav.forEach((boton) => {
        boton.classList.toggle("activo", boton.dataset.vista === nombre);
    });
}

botonesNav.forEach((boton) => {
    boton.addEventListener("click", () => cambiarVista(boton.dataset.vista));
});


/* =========================================
   gestión del bloque de la batería y como se va cargando
   ========================================= */
const bateriaNivel = document.querySelector("#bateria-nivel");
const bateriaTexto = document.querySelector("#bateria-texto");
const bateriaMensaje = document.querySelector("#bateria-mensaje");

const remediosAbiertos = new Set();   // un Set no repite elementos
let confetiLanzado = false;           // para que el confeti salga una sola vez
let selloPendiente = false;          // true si la batería ya está al 100% pero aún no se ha enseñado el sello
const totalRemedios = document.querySelectorAll(".tarjeta").length;

// mensajito que sale según va abriendo remedios
const mensajesBateria = [
    "abre los remedios para cargar la bateríaaaa",
    "ves como si que recargan",
    "seguro que ya lo vas notando, 50% es un montón",
    "casi casi… queda poco",
    "solo falta un botecito, venga venga",
    "batería al 100%, jssjsjs, ya puedes con todo y más, te quiero",
];

function actualizarBateria() {
    const porcentaje = Math.round((remediosAbiertos.size / totalRemedios) * 100);

    bateriaNivel.style.width = porcentaje + "%";
    bateriaTexto.textContent = porcentaje + "%";
    bateriaMensaje.textContent = mensajesBateria[remediosAbiertos.size];

        // si ya están todos abiertos, sello de batería al 100% (solo la primera vez)
    if (remediosAbiertos.size === totalRemedios && !confetiLanzado) {
        confetiLanzado = true;
        selloPendiente = true;

        // si hay una ventana abierta espero a que se cierre, y si no, lo enseño ya
        if (modal.classList.contains("oculta")) soltarSello();
    }
}

function soltarSello() {
    selloPendiente = false;
    lanzarSello();
}

// el mensaje grande y en diagonal que sale al llegar al 100%
function lanzarSello() {
    const sello = document.createElement("div");
    sello.classList.add("sello");
    sello.textContent = "BATERÍA AL 100%";
    document.body.appendChild(sello);

    // al terminar la animación lo borro
    sello.addEventListener("animationend", () => sello.remove());
}

/* =========================================
   confeti cuando la batería llega al 100%
   ========================================= */
const coloresConfeti = ["#a6f0c6", "#3fb070", "#ddc4ff", "#eae2b7", "#ff9ecb", "#ffd86b"];

function lanzarConfeti() {
    for (let i = 0; i < 90; i++) {
        const trozo = document.createElement("div");
        trozo.classList.add("confeti");

        // cada trozo sale con valores al azar para que no caigan todos igual
        trozo.style.left = Math.random() * 100 + "vw";
        trozo.style.background = coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)];
        trozo.style.animationDuration = 2.5 + Math.random() * 2 + "s";
        trozo.style.animationDelay = Math.random() * 0.8 + "s";
        trozo.style.setProperty("--vaiven", (Math.random() * 200 - 100) + "px");

        // algunos redondos y de distinto tamaño
        const tam = 6 + Math.random() * 8;
        trozo.style.width = tam + "px";
        trozo.style.height = tam * 1.5 + "px";
        if (Math.random() < 0.3) trozo.style.borderRadius = "50%";

        // cuando termina de caer lo borro para no llenar la página de divs
        trozo.addEventListener("animationend", () => trozo.remove());

        document.body.appendChild(trozo);
    }
}


/* =========================================
   la parte de los remedios y la ventana modal
   ========================================= */
const modal = document.querySelector("#modal");
const modalContenido = document.querySelector("#modal-contenido");
const modalCerrar = document.querySelector("#modal-cerrar");

// las fotos del carrusel, salen en este orden
const fotosCarrusel = [];
for (let i = 1; i <= 27; i++) {
    fotosCarrusel.push("fotos-carrusel/" + i + ".JPEG");
}

// lo que se ve dentro de cada remedio
const contenidos = {
    audio: `
        <h3>Qué gracia me hace este audio</h3>
        <div class="modal-emoji">💚</div>
        <audio controls>
            <source src="audiote_suyi.m4a" type="audio/mp4">
            Tu navegador no soporta audio :(
        </audio>
    `,

    fotos: `
        <h3>SUYIFOTOOTAS</h3>
        <div class="collage">
            <img src="suyisenderismo.jpeg" alt="Foto de Suyi">
            <img src="suyibeso.jpg" alt="Foto de Suyi">
            <img src="suyifeli.jpg" alt="Foto de Suyi">
            <img src="suyimiedo.jpeg" alt="Foto de Suyi">
            <img src="suyitusudadera.jpeg" alt="Foto de Suyi">
            <img src="suyiojopez.jpeg" alt="Foto de Suyi">
            <img src="suyicamuflaje.jpeg" alt="Foto de Suyi">
            <img src="suyifuckingoff.jpeg" alt="Foto de Suyi">
            <img src="suyirisa.jpeg" alt="Foto de Suyi">
            <img src="suyiromeria.jpeg" alt="Foto de Suyi">
        </div>
    `,

    mensaje: `
        <h3>💌</h3>
        <p class="texto-mensaje">
            La vida se vive una vez y me apetece tanto tanto tanto tanto
            vivirla toda todita contigo. Me encantas desde el primer momento
            en el que me fijé en ti. No cambies nunca. Sigue siendo el Gabriel
            que yo siempre quise encontrar.
            <br>Te quiero.
        </p>
        <h3>💌</h3>
    `,

    carrusel: `
        <h3>q lindootess</h3>
        <div class="carrusel">
            <div class="carrusel-ventana">
                <div class="carrusel-pista" id="carrusel-pista">
                    ${fotosCarrusel.map((foto) => `<img src="${foto}" alt="Foto de Suyi">`).join("")}
                </div>
            </div>
            <button class="carrusel-flecha carrusel-prev" id="carrusel-prev" aria-label="Foto anterior">‹</button>
            <button class="carrusel-flecha carrusel-next" id="carrusel-next" aria-label="Foto siguiente">›</button>
        </div>
        <div class="carrusel-contador" id="carrusel-contador"></div>
        <p class="carrusel-ayuda">volumen a tope y pulsa en la foto jees</p>
    `,
};

function abrirModal(nombre) {
    modalContenido.innerHTML = contenidos[nombre];
    modal.classList.remove("oculta");

    // el carrusel hay que arrancarlo cada vez que se abre, porque la ventana se vacía al cerrar
    if (nombre === "carrusel") iniciarCarrusel();
}

function cerrarModal() {
    modal.classList.add("oculta");
    modalContenido.innerHTML = "";

    // si la batería llegó al 100% con la ventana abierta, el sello sale ahora (un momentito después de cerrar)
    if (selloPendiente) setTimeout(soltarSello, 300);
}

modalCerrar.addEventListener("click", cerrarModal);

// esto cierra si clicas fuera
modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal();
});

// tecla Escape = cerrar
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModal();
});

// clic en cada tarjeta
document.querySelectorAll(".tarjeta").forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
        const nombre = tarjeta.dataset.remedio;

        if (nombre === "cancion") {
            window.open("https://youtu.be/AS_T47NqNYY", "_blank");
        } else {
            abrirModal(nombre);
        }

        // la tarjeta como abierta y se actualiza lo de la batería
        tarjeta.classList.add("abierta");
        remediosAbiertos.add(nombre);
        actualizarBateria();
    });
});


/* =========================================
   el carrusel de fotos, vive dentro de la ventana modal
   ========================================= */
let carruselPos = 0;   // en qué foto está ahora
// el ruidito que suena al tocar la foto del medio (pon aquí el nombre de tu archivo de sonido)
const sonidoCarrusel = new Audio("audio-hola.m4a");

// mueve el carrusel a la foto número i (si te pasas por un lado, vuelve por el otro)
function carruselIrA(i, conCorazones = true) {
    const pista = document.querySelector("#carrusel-pista");
    if (!pista) return;     // si el carrusel no está abierto no hago nada

    const total = fotosCarrusel.length;
    const anterior = carruselPos;
    carruselPos = (i + total) % total;

    // cada foto se coloca según lo lejos que está de la actual (0 = la del centro)
    pista.querySelectorAll("img").forEach((foto, n) => {
        let d = n - carruselPos;
        if (d > total / 2) d -= total;      // si le queda más cerca dando la vuelta, cuento por el otro lado
        if (d < -total / 2) d += total;

        const lejos = Math.min(Math.abs(d), 3);   // de la 3 en adelante todas se apilan igual
        const lado = Math.sign(d);                // -1 izquierda, 0 centro, 1 derecha

        foto.style.transform = "translate(" + (-50 + lado * lejos * 55) + "%, -50%) rotateY(" + (-lado * lejos * 35) + "deg) scale(" + (1 - lejos * 0.15) + ")";
        foto.style.opacity = lejos > 2 ? 0 : 1 - lejos * 0.25;
        foto.style.zIndex = 10 - lejos;           // la del centro por encima de las demás
    });

    document.querySelector("#carrusel-contador").textContent = (carruselPos + 1) + " / " + total;

    // corazones cada vez que cambia de foto
    if (conCorazones && carruselPos !== anterior) lanzarCorazones(6);
}

// los corazones que salen volando
const emojisCorazones = ["💚", "💜", "🤍", "💖"];

function lanzarCorazones(cantidad) {
    const ventana = document.querySelector(".carrusel-ventana");
    if (!ventana) return;
    const caja = ventana.getBoundingClientRect();   // dónde está la ventana en la pantalla

    for (let i = 0; i < cantidad; i++) {
        const cora = document.createElement("span");
        cora.classList.add("corazon-volando");
        cora.textContent = emojisCorazones[Math.floor(Math.random() * emojisCorazones.length)];

        // salen de la parte de abajo de la foto, repartidos a lo ancho
        cora.style.left = caja.left + caja.width * (0.2 + Math.random() * 0.6) + "px";
        cora.style.top = caja.top + caja.height * 0.75 + "px";
        cora.style.fontSize = 1.2 + Math.random() * 1.2 + "rem";
        cora.style.animationDuration = 1.1 + Math.random() * 0.8 + "s";
        cora.style.animationDelay = Math.random() * 0.25 + "s";
        cora.style.setProperty("--vaiven", (Math.random() * 120 - 60) + "px");
        cora.style.setProperty("--giro", (Math.random() * 60 - 30) + "deg");

        // al terminar lo borro, como con el confeti
        cora.addEventListener("animationend", () => cora.remove());

        document.body.appendChild(cora);
    }
}

function iniciarCarrusel() {
    const ventana = document.querySelector(".carrusel-ventana");

    // las flechas
    document.querySelector("#carrusel-prev").addEventListener("click", () => carruselIrA(carruselPos - 1));
    document.querySelector("#carrusel-next").addEventListener("click", () => carruselIrA(carruselPos + 1));

    // deslizar con el dedo (o arrastrando con el ratón), y también los toques
    let inicioX = null;

    ventana.addEventListener("pointerdown", (e) => {
        inicioX = e.clientX;
        ventana.setPointerCapture(e.pointerId);
    });

    ventana.addEventListener("pointerup", (e) => {
        if (inicioX === null) return;

        const diferencia = e.clientX - inicioX;
        inicioX = null;

        // si ha deslizado más de 40px cambia de foto (hacia la izquierda = siguiente)
        if (Math.abs(diferencia) > 40) {
            carruselIrA(carruselPos + (diferencia < 0 ? 1 : -1));
            return;
        }

        // si no, ha sido un toque: a los lados cambia de foto y en el centro salen corazones
        const caja = ventana.getBoundingClientRect();
        const x = (e.clientX - caja.left) / caja.width;    // 0 = borde izquierdo, 1 = borde derecho
        if (x < 0.25) carruselIrA(carruselPos - 1);
        else if (x > 0.75) carruselIrA(carruselPos + 1);
        else {
            sonidoCarrusel.currentTime = 0;   // si ya estaba sonando, empieza otra vez desde el principio
            sonidoCarrusel.play();
        }
    });

    ventana.addEventListener("pointercancel", () => {
        inicioX = null;
    });

    carruselIrA(0, false);   // la primera foto, sin corazones
}

// flechas del teclado
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") carruselIrA(carruselPos + 1);
    if (e.key === "ArrowLeft") carruselIrA(carruselPos - 1);
});


/* =========================================
   minijuegos, de momento solo las parejas
   ========================================= */
const juegosMenu = document.querySelector("#juegos-menu");
const juegoParejas = document.querySelector("#juego-parejas");
const tablero = document.querySelector("#tablero");
const parejasMovs = document.querySelector("#parejas-movs");
const parejasMensaje = document.querySelector("#parejas-mensaje");

// las fotos que salen en las cartas, cada una va dos veces
const fotosParejas = [
    "gato-mine.jpg",
    "grupo.jpg",
    "luffygracia.jpg",
    "narutogracia.jpg",
    "satoru-gojo.jpg",
    "zoro.jpg",
    "todo-aoi.jpg",
    "martillo.JPEG",
];

let primeraCarta = null;      // la carta que está girada esperando pareja
let comparando = false;       // true mientras espera para girar las dos de vuelta
let movimientos = 0;
let parejasEncontradas = 0;

// mezcla una lista al azar (algoritmo de Fisher-Yates)
function barajar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function empezarParejas() {
    tablero.innerHTML = "";
    primeraCarta = null;
    comparando = false;
    movimientos = 0;
    parejasEncontradas = 0;
    parejasMovs.textContent = "0";
    parejasMensaje.textContent = "";

    // cada foto dos veces y todo mezclado
    const cartas = barajar([...fotosParejas, ...fotosParejas]);

    cartas.forEach((foto) => {
        const carta = document.createElement("button");
        carta.classList.add("carta-juego");
        carta.dataset.foto = foto;
        carta.innerHTML = `
            <span class="carta-cara carta-dorso">💚</span>
            <span class="carta-cara carta-frente"><img src="${foto}" alt="Carta"></span>
        `;
        carta.addEventListener("click", () => girarCarta(carta));
        tablero.appendChild(carta);
    });
}

function girarCarta(carta) {
    if (comparando) return;                          // espera a que se giren las dos de vuelta
    if (carta.classList.contains("girada")) return;  // ya está girada o ya es pareja

    carta.classList.add("girada");

    // si es la primera de la jugada, solo la guardo y espero a la segunda
    if (primeraCarta === null) {
        primeraCarta = carta;
        return;
    }

    // es la segunda, así que cuenta un movimiento
    movimientos++;
    parejasMovs.textContent = movimientos;

    if (primeraCarta.dataset.foto === carta.dataset.foto) {
        // pareja, se quedan giradas
        primeraCarta.classList.add("encontrada");
        carta.classList.add("encontrada");
        primeraCarta = null;
        parejasEncontradas++;

        if (parejasEncontradas === fotosParejas.length) {
            ganarParejas();
        }
    } else {
        // no es pareja, las giro de vuelta después de un momento
        comparando = true;
        const anterior = primeraCarta;
        primeraCarta = null;

        setTimeout(() => {
            anterior.classList.remove("girada");
            carta.classList.remove("girada");
            comparando = false;
        }, 900);
    }
}

function ganarParejas() {
    parejasMensaje.textContent = "¡las has encontrado todas en " + movimientos + " movimientos! eres un crack 💚";
    lanzarConfeti();
}

// botones del menú y del juego
document.querySelector('[data-juego="parejas"]').addEventListener("click", () => {
    juegosMenu.classList.add("oculta");
    juegoParejas.classList.remove("oculta");
    empezarParejas();
});

document.querySelector("#volver-menu").addEventListener("click", () => {
    juegoParejas.classList.add("oculta");
    juegosMenu.classList.remove("oculta");
});

document.querySelector("#parejas-reiniciar").addEventListener("click", empezarParejas);

/* =========================================
   el crucigrama, el segundo minijuego
   ========================================= */
// cada palabra lleva: dónde empieza (fila y col, contando desde 0), hacia dónde va (h = horizontal, v = vertical) y su pista
// ojo, van en mayúsculas, sin tildes y sin ñ, y si cambias una palabra hay que recolocar todas para que se sigan cruzando
const palabrasCrucigrama = [
    { palabra: "TODOCONTIGO", fila: 7,  col: 0,  dir: "h", pista: "canción que te dedicaría siempre (ya lo he hecho)" },
    { palabra: "GABRIELITO",  fila: 0,  col: 8,  dir: "v", pista: "mi vida no sería TAN chuli piruli sin... (así cursi)" },
    { palabra: "MELOCOTON",   fila: 2,  col: 10, dir: "v", pista: "mi gatote preferido (no se lo digas a los demás q se enfadan)" },
    { palabra: "VEINTIDOS",   fila: 0,  col: 1,  dir: "v", pista: "nuestro numerito (porque el destino sabía cosas)" },
    { palabra: "PRINCESO",    fila: 3,  col: 4,  dir: "v", pista: "lo que eres tú para mí (mi...?)" },
    { palabra: "ESTRELLAS",   fila: 1,  col: 1,  dir: "h", pista: "algo que quiero hacer contigo y tiene que ver con el cielo y la noche" },
    { palabra: "PLAYA",       fila: 0,  col: 6,  dir: "v", pista: "lugar donde quedamos por primera vez" },
    { palabra: "OJOS",        fila: 10, col: 4,  dir: "h", pista: "estoy obsesionada con tus... (en verdad con todo pero bue)" },
];

const juegoCrucigrama = document.querySelector("#juego-crucigrama");
const cruciTablero = document.querySelector("#cruci-tablero");
const cruciPistaActual = document.querySelector("#cruci-pista-actual");
const cruciPistasH = document.querySelector("#cruci-pistas-h");
const cruciPistasV = document.querySelector("#cruci-pistas-v");
const cruciMensaje = document.querySelector("#cruci-mensaje");

let cruciCeldas = [];       // cruciCeldas[fila][col] = la casilla (o null si ahí no hay nada)
let cruciActiva = null;     // la casilla donde está escribiendo: { fila, col, dir }
let cruciGanado = false;    // para que el confeti salga una sola vez

function empezarCrucigrama() {
    cruciTablero.innerHTML = "";
    cruciPistasH.innerHTML = "";
    cruciPistasV.innerHTML = "";
    cruciMensaje.textContent = "";
    cruciTablero.classList.remove("completo");
    cruciGanado = false;
    cruciActiva = null;

    // cuántas filas y columnas hacen falta para que quepan todas las palabras
    let filas = 0;
    let cols = 0;
    palabrasCrucigrama.forEach((p) => {
        filas = Math.max(filas, p.fila + (p.dir === "v" ? p.palabra.length : 1));
        cols = Math.max(cols, p.col + (p.dir === "h" ? p.palabra.length : 1));
    });
    cruciTablero.style.gridTemplateColumns = "repeat(" + cols + ", 1fr)";

    // tablero vacío, y luego meto cada letra de cada palabra en su casilla
    cruciCeldas = Array.from({ length: filas }, () => Array(cols).fill(null));

    palabrasCrucigrama.forEach((p, i) => {
        for (let k = 0; k < p.palabra.length; k++) {
            const f = p.fila + (p.dir === "v" ? k : 0);
            const c = p.col + (p.dir === "h" ? k : 0);

            if (!cruciCeldas[f][c]) {
                cruciCeldas[f][c] = { letra: p.palabra[k], num: 0, palabras: { h: null, v: null }, caja: null, input: null };
            }
            cruciCeldas[f][c].palabras[p.dir] = i;   // esta casilla es de la palabra i en esa dirección
        }
    });

    // numero las casillas donde empieza alguna palabra (de arriba a abajo y de izquierda a derecha)
    let numero = 0;
    for (let f = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++) {
            const empiezan = palabrasCrucigrama.filter((p) => p.fila === f && p.col === c);
            if (empiezan.length === 0) continue;

            numero++;
            cruciCeldas[f][c].num = numero;
            empiezan.forEach((p) => { p.num = numero; });
        }
    }

    // dibujo el tablero, con un hueco vacío donde no hay letra
    for (let f = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++) {
            const celda = cruciCeldas[f][c];

            if (!celda) {
                const hueco = document.createElement("div");
                hueco.classList.add("cruci-hueco");
                cruciTablero.appendChild(hueco);
                continue;
            }

            const caja = document.createElement("div");
            caja.classList.add("cruci-celda");
            if (celda.num) caja.innerHTML = '<span class="cruci-num">' + celda.num + "</span>";

            const input = document.createElement("input");
            input.type = "text";
            input.autocomplete = "off";
            input.autocapitalize = "characters";
            input.spellcheck = false;
            input.setAttribute("aria-label", "Fila " + (f + 1) + ", columna " + (c + 1));

            input.addEventListener("focus", () => alEnfocar(f, c));
            input.addEventListener("input", () => alEscribir(f, c));
            input.addEventListener("keydown", (e) => alPulsarTecla(e, f, c));

            // si pulsas una casilla que ya estaba activa, cambia entre horizontal y vertical
            let eraActiva = false;
            input.addEventListener("pointerdown", () => {
                eraActiva = document.activeElement === input && cruciActiva && cruciActiva.fila === f && cruciActiva.col === c;
            });
            input.addEventListener("click", () => {
                if (!eraActiva) return;
                const otra = cruciActiva.dir === "h" ? "v" : "h";
                if (celda.palabras[otra] !== null) activarCelda(f, c, otra);
            });

            celda.caja = caja;
            celda.input = input;
            caja.appendChild(input);
            cruciTablero.appendChild(caja);
        }
    }

    // las listas de pistas, ordenadas por número
    palabrasCrucigrama
        .map((p, i) => ({ p, i }))
        .sort((a, b) => a.p.num - b.p.num)
        .forEach(({ p, i }) => {
            const li = document.createElement("li");
            li.dataset.palabra = i;
            li.innerHTML = "<button><strong>" + p.num + "</strong> " + p.pista + "</button>";
            li.querySelector("button").addEventListener("click", () => irAPalabra(i));
            (p.dir === "h" ? cruciPistasH : cruciPistasV).appendChild(li);
        });

    // dejo preparada la primera pista, sin enfocar para que en el móvil no salte el teclado
    const primera = palabrasCrucigrama[0];
    activarCelda(primera.fila, primera.col, primera.dir, false);
}

// las casillas (fila y col) de la palabra número i
function casillasDe(i) {
    const p = palabrasCrucigrama[i];
    const lista = [];
    for (let k = 0; k < p.palabra.length; k++) {
        lista.push({ f: p.fila + (p.dir === "v" ? k : 0), c: p.col + (p.dir === "h" ? k : 0) });
    }
    return lista;
}

// marca la casilla activa, su palabra entera y su pista
function pintarActiva() {
    cruciCeldas.forEach((fila) => fila.forEach((celda) => {
        if (celda) celda.caja.classList.remove("en-palabra", "activa");
    }));
    document.querySelectorAll(".cruci-pistas li").forEach((li) => li.classList.remove("activa"));
    if (!cruciActiva) return;

    const celda = cruciCeldas[cruciActiva.fila][cruciActiva.col];
    const i = celda.palabras[cruciActiva.dir];
    const p = palabrasCrucigrama[i];

    casillasDe(i).forEach(({ f, c }) => cruciCeldas[f][c].caja.classList.add("en-palabra"));
    celda.caja.classList.add("activa");
    document.querySelector('.cruci-pistas li[data-palabra="' + i + '"]').classList.add("activa");
    cruciPistaActual.textContent = p.num + (p.dir === "h" ? " ➡️ " : " ⬇️ ") + p.pista;
}

// pone la casilla (f, c) como activa y, si quiero, el cursor dentro
function activarCelda(f, c, dir, enfocar = true) {
    const celda = cruciCeldas[f][c];

    // si no me dicen la dirección, intento seguir con la que llevaba (y si ahí no hay palabra, la otra)
    if (!dir) {
        const preferida = cruciActiva ? cruciActiva.dir : "h";
        dir = celda.palabras[preferida] !== null ? preferida : (preferida === "h" ? "v" : "h");
    }

    cruciActiva = { fila: f, col: c, dir: dir };
    pintarActiva();
    if (enfocar && document.activeElement !== celda.input) celda.input.focus();
}

// avanza (paso = 1) o retrocede (paso = -1) una casilla dentro de la palabra, devuelve si se ha podido
function moverEnPalabra(paso) {
    const { fila, col, dir } = cruciActiva;
    const f = fila + (dir === "v" ? paso : 0);
    const c = col + (dir === "h" ? paso : 0);

    const actual = cruciCeldas[fila][col];
    const siguiente = cruciCeldas[f] && cruciCeldas[f][c];

    // solo me muevo si la casilla de al lado es de la misma palabra
    if (siguiente && siguiente.palabras[dir] === actual.palabras[dir]) {
        activarCelda(f, c, dir);
        return true;
    }
    return false;
}

// al pulsar una casilla (o llegar con el tabulador)
function alEnfocar(f, c) {
    const celda = cruciCeldas[f][c];
    const yaActiva = cruciActiva && cruciActiva.fila === f && cruciActiva.col === c;

    if (!yaActiva) activarCelda(f, c);
    celda.input.select();    // así lo que escribas sustituye a lo que había
}

function alEscribir(f, c) {
    const celda = cruciCeldas[f][c];

    // me quedo solo con la última letra escrita, en mayúscula y sin tilde
    const letra = celda.input.value
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toUpperCase().replace(/[^A-Z]/g, "")
        .slice(-1);

    celda.input.value = letra;
    celda.caja.classList.remove("mal", "bien");

    // si ya estaba completado y cambias una letra, se vuelve a poder comprobar
    if (cruciGanado) {
        cruciGanado = false;
        cruciTablero.classList.remove("completo");
        cruciMensaje.textContent = "";
    }

    if (letra) moverEnPalabra(1);
}

function alPulsarTecla(e, f, c) {
    const celda = cruciCeldas[f][c];

    if (e.key === "Backspace" && celda.input.value === "") {
        // si ya está vacía, retrocede y borra la anterior
        e.preventDefault();
        if (moverEnPalabra(-1)) {
            const anterior = cruciCeldas[cruciActiva.fila][cruciActiva.col];
            anterior.input.value = "";
            anterior.caja.classList.remove("mal", "bien");
        }
    } else if (e.key.startsWith("Arrow")) {
        // con las flechas del teclado te mueves de casilla en casilla
        e.preventDefault();
        const df = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
        const dc = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        const vecina = cruciCeldas[f + df] && cruciCeldas[f + df][c + dc];
        if (vecina) activarCelda(f + df, c + dc, df !== 0 ? "v" : "h");
    }
}

// al pulsar una pista de la lista, va a la primera casilla vacía de esa palabra
function irAPalabra(i) {
    const casillas = casillasDe(i);
    const vacia = casillas.find(({ f, c }) => cruciCeldas[f][c].input.value === "") || casillas[0];
    activarCelda(vacia.f, vacia.c, palabrasCrucigrama[i].dir);
}

// si pulsas la pista de arriba, cambia entre horizontal y vertical (cuando la casilla tiene las dos)
cruciPistaActual.addEventListener("click", () => {
    if (!cruciActiva) return;

    const { fila, col, dir } = cruciActiva;
    const otra = dir === "h" ? "v" : "h";
    if (cruciCeldas[fila][col].palabras[otra] !== null) activarCelda(fila, col, otra);
});

document.querySelector("#cruci-comprobar").addEventListener("click", () => {
    let bien = 0;
    let mal = 0;
    let vacias = 0;

    cruciCeldas.forEach((fila) => fila.forEach((celda) => {
        if (!celda) return;

        // primero quito lo de antes, y luego marco cada casilla: verde si está bien, rojo si está mal
        celda.caja.classList.remove("bien", "mal");

        if (celda.input.value === "") {
            vacias++;
        } else if (celda.input.value === celda.letra) {
            bien++;
            celda.caja.classList.add("bien");
        } else {
            mal++;
            celda.caja.classList.add("mal");
        }
    }));

    if (bien + mal === 0) {
        cruciMensaje.textContent = "no hay nada escrito todavía 😅";
    } else if (mal > 0) {
        cruciMensaje.textContent = "hay " + mal + (mal === 1 ? " letra mal" : " letras mal") + " (en rojo), las buenas están en verde";
    } else if (vacias > 0) {
        cruciMensaje.textContent = "todo lo que has puesto está bien, sigue 💪";
    } else if (!cruciGanado) {
        // todo lleno y todo bien: ganas (el confeti sale una sola vez)
        cruciGanado = true;
        cruciTablero.classList.add("completo");
        cruciMensaje.textContent = "¡crucigrama completado! eres un crack 💚";
        lanzarConfeti();
    }
});

document.querySelector("#cruci-reiniciar").addEventListener("click", empezarCrucigrama);

// botones del menú y del juego
document.querySelector('[data-juego="crucigrama"]').addEventListener("click", () => {
    juegosMenu.classList.add("oculta");
    juegoCrucigrama.classList.remove("oculta");

    // el tablero se monta solo la primera vez, así no pierdes lo que llevas si sales al menú
    if (cruciCeldas.length === 0) empezarCrucigrama();
});

document.querySelector("#volver-menu-cruci").addEventListener("click", () => {
    juegoCrucigrama.classList.add("oculta");
    juegosMenu.classList.remove("oculta");
});

/* =========================================
   el puzzle, el tercer minijuego
   ========================================= */
// la foto del puzzle (cuadrada mejor) y cuántas piezas por lado (3 = 3x3 = 9 piezas, 4 = 16 piezas)
const fotoPuzzle = "puzzle.jpeg";
const ladoPuzzle = 4;

const juegoPuzzle = document.querySelector("#juego-puzzle");
const puzzleTablero = document.querySelector("#puzzle-tablero");
const puzzleInfo = document.querySelector("#puzzle-info");
const puzzleMensaje = document.querySelector("#puzzle-mensaje");

let puzzleOrden = [];        // puzzleOrden[sitio] = qué pieza hay en ese sitio (0 es la de arriba a la izquierda)
let puzzleElegida = null;    // el sitio de la pieza que has tocado primero
let puzzleMovimientos = 0;
let puzzleGanado = false;

function empezarPuzzle() {
    const total = ladoPuzzle * ladoPuzzle;
    const ordenado = Array.from({ length: total }, (_, i) => i);

    // mezclo, y repito si por casualidad sale ya resuelto
    do {
        puzzleOrden = barajar(ordenado);
    } while (puzzleOrden.every((pieza, sitio) => pieza === sitio));

    puzzleElegida = null;
    puzzleMovimientos = 0;
    puzzleGanado = false;
    puzzleTablero.classList.remove("completo");
    puzzleTablero.style.gridTemplateColumns = "repeat(" + ladoPuzzle + ", 1fr)";
    puzzleMensaje.textContent = "";
    puzzleInfo.textContent = "toca una pieza y luego otra para cambiarlas de sitio";
    dibujarPuzzle();
}

// dibuja todas las piezas según el orden actual
function dibujarPuzzle() {
    puzzleTablero.innerHTML = "";

    puzzleOrden.forEach((pieza, sitio) => {
        // de la pieza saco en qué fila y columna de la foto estaba, y de ahí qué trocito de la foto enseño
        const fila = Math.floor(pieza / ladoPuzzle);
        const col = pieza % ladoPuzzle;

        const boton = document.createElement("button");
        boton.classList.add("puzzle-pieza");
        if (sitio === puzzleElegida) boton.classList.add("elegida");
        boton.style.backgroundImage = "url('" + fotoPuzzle + "')";
        boton.style.backgroundSize = ladoPuzzle * 100 + "% " + ladoPuzzle * 100 + "%";
        boton.style.backgroundPosition = (col / (ladoPuzzle - 1)) * 100 + "% " + (fila / (ladoPuzzle - 1)) * 100 + "%";
        boton.setAttribute("aria-label", "Pieza en el sitio " + (sitio + 1));

        boton.addEventListener("click", () => tocarPieza(sitio));
        puzzleTablero.appendChild(boton);
    });
}

function tocarPieza(sitio) {
    if (puzzleGanado) return;

    // primera pieza: la marco. Si vuelvo a tocar la misma, la desmarco
    if (puzzleElegida === null) {
        puzzleElegida = sitio;
    } else if (puzzleElegida === sitio) {
        puzzleElegida = null;
    } else {
        // segunda pieza: intercambio las dos
        [puzzleOrden[puzzleElegida], puzzleOrden[sitio]] = [puzzleOrden[sitio], puzzleOrden[puzzleElegida]];
        puzzleElegida = null;
        puzzleMovimientos++;
        puzzleInfo.textContent = "movimientos: " + puzzleMovimientos;
    }

    dibujarPuzzle();
    comprobarPuzzle();
}

function comprobarPuzzle() {
    // está resuelto cuando cada pieza está en su sitio
    if (!puzzleOrden.every((pieza, sitio) => pieza === sitio)) return;

    puzzleGanado = true;
    puzzleTablero.classList.add("completo");
    puzzleMensaje.textContent = "¡puzzle resuelto en " + puzzleMovimientos + " movimientos! 💚";
    lanzarConfeti();
}

document.querySelector("#puzzle-mezclar").addEventListener("click", empezarPuzzle);

// botones del menú y del juego
document.querySelector('[data-juego="puzzle"]').addEventListener("click", () => {
    juegosMenu.classList.add("oculta");
    juegoPuzzle.classList.remove("oculta");

    // se mezcla solo la primera vez, así no pierdes lo que llevas si sales al menú
    if (puzzleOrden.length === 0) empezarPuzzle();
});

document.querySelector("#volver-menu-puzzle").addEventListener("click", () => {
    juegoPuzzle.classList.add("oculta");
    juegosMenu.classList.remove("oculta");
});