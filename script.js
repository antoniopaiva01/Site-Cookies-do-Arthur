// DARK MODE
const btn = document.getElementById("themeToggle");

if (btn) {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    btn.innerText = "☀️";
  }

  btn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
      localStorage.setItem("theme", "light");
      btn.innerText = "☀️";
    } else {
      localStorage.setItem("theme", "dark");
      btn.innerText = "🌙";
    }
  });
}

// CONTADORES
let brigadeiro = 0;
let nutella = 0;

function changeQty(tipo, delta) {
  if (tipo === "brigadeiro") {
    brigadeiro = Math.max(0, brigadeiro + delta);
    document.getElementById("brigadeiro").innerText = brigadeiro;
  } else {
    nutella = Math.max(0, nutella + delta);
    document.getElementById("nutella").innerText = nutella;
  }
}

// WHATSAPP
function comprar() {
  const total = brigadeiro + nutella;

  if (total === 0) {
    alert("Escolha pelo menos 1 cookie 🍪");
    return;
  }

  let msg = "Olá! Quero pedir:%0A";

  if (brigadeiro > 0)
    msg += `🍫 Brigadeiro: ${brigadeiro}%0A`;

  if (nutella > 0)
    msg += `🥄 Nutella: ${nutella}%0A`;

  const numero = "5519992566385";
  window.open(`https://wa.me/${numero}?text=${msg}`, "_blank");
}
