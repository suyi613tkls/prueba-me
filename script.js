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

    // si ya están todos abiertos, confeti (solo la primera vez)
    if (remediosAbiertos.size === totalRemedios && !confetiLanzado) {
        confetiLanzado = true;
        lanzarConfeti();
    }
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
for (let i = 1; i <= 28; i++) {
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
        <p class="carrusel-ayuda">toca la foto del medio 💚</p>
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
        else lanzarCorazones(10);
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