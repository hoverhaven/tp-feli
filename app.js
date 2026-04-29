const valores = [1,2,3,4,5,6,7,10,11,12];
const palos = [
  { nombre: "oros", simbolo: "🪙", color: "rojo" },
  { nombre: "copas", simbolo: "🍷", color: "rojo" },
  { nombre: "espadas", simbolo: "⚔️", color: "negro" },
  { nombre: "bastos", simbolo: "🌿", color: "negro" }
];

let racha = 0;
let multiplicador = 1;
let vidas = 3;

let record = localStorage.getItem("record") || 0;
document.getElementById("record").textContent = record;

let cartaActual = obtenerCarta();
let puntos = 0;

mostrarCarta(cartaActual);

function obtenerCarta() {
  return {
    valor: valores[Math.floor(Math.random() * valores.length)],
    palo: palos[Math.floor(Math.random() * palos.length)]
  };
}

function mostrarCarta(carta) {
  const cartaFront = document.getElementById("carta-front");

  cartaFront.className = `card front ${carta.palo.color}`;

  cartaFront.innerHTML = `
    <div class="corner top">
      <span>${carta.valor}</span>
      <span>${carta.palo.simbolo}</span>
    </div>

    <div class="center">
      ${carta.palo.simbolo}
    </div>

    <div class="corner bottom">
      <span>${carta.valor}</span>
      <span>${carta.palo.simbolo}</span>
    </div>
  `;
}

function jugar(eleccion) {
  if (vidas <= 0) return;

  const card = document.getElementById("card");
  const puntosEl = document.getElementById("puntos");

  const flipSound = document.getElementById("flipSound");
  const winSound = document.getElementById("winSound");
  const loseSound = document.getElementById("loseSound");

  flipSound.currentTime = 0;
  flipSound.play();

  card.classList.add("flip");

  setTimeout(() => {

    let nuevaCarta = obtenerCarta();
    let acierto = false;

    if (eleccion === "mayor" && nuevaCarta.valor > cartaActual.valor) {
      acierto = true;
    } else if (eleccion === "menor" && nuevaCarta.valor < cartaActual.valor) {
      acierto = true;
    }

    cartaActual = nuevaCarta;
    mostrarCarta(cartaActual);

    setTimeout(() => {

      if (acierto) {
        racha++;
        multiplicador = Math.floor(racha / 3) + 1;

        puntos += multiplicador;

        winSound.play();
        flashPantalla("win");

        puntosEl.classList.add("puntos-up");

        // efecto combo
        document.getElementById("multiplicador").classList.add("combo-activo");

      } else {
        vidas--;
        racha = 0;
        multiplicador = 1;

        loseSound.play();
        flashPantalla("lose");

        puntosEl.classList.add("puntos-down");
      }

      card.classList.add("active");
setTimeout(() => card.classList.remove("active"), 300);

      // actualizar UI
      puntosEl.textContent = puntos;
      document.getElementById("racha").textContent = racha;
      document.getElementById("multiplicador").textContent = multiplicador;
      document.getElementById("vidas").textContent = vidas;

      // limpiar efectos
      setTimeout(() => {
        puntosEl.classList.remove("puntos-up", "puntos-down");
        document.getElementById("multiplicador").classList.remove("combo-activo");
      }, 300);

      // 🏆 RECORD
      if (puntos > record) {
        record = puntos;
        localStorage.setItem("record", record);
        document.getElementById("record").textContent = record;
      }

      // 💀 GAME OVER
      if (vidas <= 0) {
        setTimeout(() => {
          alert("💀 Game Over\nPuntaje: " + puntos);
          reiniciarJuego();
        }, 300);
      }

    }, 150);

    card.classList.remove("flip");

  }, 300);
}

function reiniciarJuego() {
  puntos = 0;
  racha = 0;
  multiplicador = 1;
  vidas = 3;

  cartaActual = obtenerCarta();

  mostrarCarta(cartaActual);

  document.getElementById("puntos").textContent = puntos;
  document.getElementById("racha").textContent = racha;
  document.getElementById("multiplicador").textContent = multiplicador;
  document.getElementById("vidas").textContent = vidas;
}

function flashPantalla(tipo) {
  const flash = document.createElement("div");
  flash.className = "flash " + tipo;

  document.body.appendChild(flash);

  setTimeout(() => {
    flash.remove();
  }, 400);
}

flipSound.volume = 0.6;
winSound.volume = 0.8;
loseSound.volume = 0.8;