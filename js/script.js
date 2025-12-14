window.onload = function () {
  document.getElementById("calculadora").style.display = "none";
};

document.getElementById("btn").addEventListener("click", function () {
  document.querySelector(".bienvenida").style.display = "none";
  document.getElementById("calculadora").style.display = "block";
});

const botones = document.querySelectorAll(".botones button[data-valor]");
const pantalla = document.getElementById("pantalla");

botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    pantalla.value += boton.dataset.valor;
  });
});

document.getElementById("igual").addEventListener("click", () => {
  try {
    pantalla.value = eval(pantalla.value);
  } catch {
    pantalla.value = "Error";
  }
});

document.getElementById("borrar").addEventListener("click", () => {
  pantalla.value = "";
});
