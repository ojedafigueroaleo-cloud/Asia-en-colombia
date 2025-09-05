// Mensaje dinámico
const mensaje = document.getElementById("mensaje-bienvenida");
const hora = new Date().getHours();
let saludo = "";
if (hora < 12) {
  saludo = "🌅 ¡Buenos días! Bienvenido a Asia en Colombia.";
} else if (hora < 18) {
  saludo = "☀️ ¡Buenas tardes! Ven a probar nuestros deliciosos platos.";
} else {
  saludo = "🌙 ¡Buenas noches! Perfecto momento para un ramen caliente.";
}
mensaje.textContent = saludo;

// Formulario de Opiniones
const formOpinion = document.getElementById("form-opinion");
const opinionesLista = document.getElementById("opiniones-lista");

formOpinion.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const comentario = document.getElementById("comentario").value;

  const nuevaOpinion = document.createElement("p");
  (nuevaOpinion.innerHTML = <strong>${nombre}</strong>), { comentario };
  opinionesLista.appendChild(nuevaOpinion);

  formOpinion.reset();
});
constaudio = document.getElementById("audio-presentacion");
const btnAudio = document.getElementById("btn-audio");

btnAudio.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    btnAudio.textContent = "⏸ Pausar Presentación";
  } else {
    audio.pause();
    btnAudio.textContent = "▶ Reproducir Presentación";
  }
});
constaudio = document.getElementById("bg-music");
const btn = document.getElementById("toggle-music");

// Guardar tiempo de reproducción en localStorage
window.addEventListener("beforeunload", () => {
  localStorage.setItem("audioTime", audio.currentTime);
  localStorage.setItem("audioPlaying", !audio.paused);
});

// Restaurar música al cargar otra página
window.addEventListener("DOMContentLoaded", () => {
  let time = localStorage.getItem("audioTime");
  let playing = localStorage.getItem("audioPlaying");

  if (time) {
    audio.currentTime = parseFloat(time);
  }
  if (playing === "true") {
    audio.play();
    btn.textContent = "⏸ Pausar Música";
  }
});

// Botón Play/Pause
btn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    btn.textContent = "⏸ Pausar Música";
  } else {
    audio.pause();
    btn.textContent = "🎵 Reproducir Música";
  }
});
