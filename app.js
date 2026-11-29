"use strict";

function crearBaraja() {
    const baraja = [];
    for (const palo of ["♠", "♥", "♦", "♣"]) {
        for (const figura of ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]) {
            let valor = Number(figura);
            if (figura === "A") valor = 1;
            if (["J", "Q", "K"].includes(figura)) valor = 11;
            baraja.push({ figura, palo, valor });
        }
    }
    for (let i = baraja.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [baraja[i], baraja[j]] = [baraja[j], baraja[i]];
    }
    return baraja;
}

class Mano {
    constructor(id) {
        this.cartas = document.getElementById("mano-" + id);
        this.contador = document.getElementById("puntos-" + id);
        this.reiniciar();
    }

    reiniciar() {
        this.puntos = 0;
        this.cartas.textContent = "";
        this.contador.textContent = "0";
    }

    recibir(carta) {
        const nodo = document.createElement("li");
        nodo.textContent = carta.figura + " " + carta.palo;
        nodo.classList.toggle("roja", ["♥", "♦"].includes(carta.palo));
        this.cartas.appendChild(nodo);
        this.puntos += carta.valor;
        this.contador.textContent = this.puntos;
    }
}

const banca = new Mano("banca");
const jugador = new Mano("jugador");
const nombre = document.getElementById("nombre");
const estado = document.getElementById("estado");
const pedir = document.getElementById("pedir");
const plantarse = document.getElementById("plantarse");
const reiniciar = document.getElementById("reiniciar");
let baraja;

function habilitarTurno(activo) {
    pedir.disabled = !activo;
    plantarse.disabled = !activo;
}

function terminar(mensaje) {
    estado.textContent = mensaje;
    habilitarTurno(false);
    reiniciar.disabled = false;
}

function juegaBanca() {
    banca.recibir(baraja.pop());
    if (banca.puntos > 21) {
        terminar("La banca se ha pasado. Gana " + nombre.textContent + ".");
    } else if (banca.puntos >= 17) {
        habilitarTurno(true);
        estado.textContent = "Tu turno. Puedes pedir carta o plantarte.";
    } else {
        setTimeout(juegaBanca, 600);
    }
}

function iniciar() {
    const entrada = prompt("¿Cómo te llamas?");
    nombre.textContent = (entrada && entrada.trim()) || "Jugador";
    baraja = crearBaraja();
    banca.reiniciar();
    jugador.reiniciar();
    reiniciar.disabled = true;
    habilitarTurno(false);
    estado.textContent = "Turno de la banca.";
    setTimeout(juegaBanca, 600);
}

pedir.addEventListener("click", () => {
    jugador.recibir(baraja.pop());
    if (jugador.puntos > 21) {
        terminar("Te has pasado de 21. Gana la banca.");
    }
});

plantarse.addEventListener("click", () => {
    if (jugador.puntos === banca.puntos) {
        terminar("Empate a " + jugador.puntos + " puntos.");
    } else if (jugador.puntos > banca.puntos) {
        terminar("Gana " + nombre.textContent + ".");
    } else {
        terminar("Gana la banca.");
    }
});

reiniciar.addEventListener("click", iniciar);
iniciar();
