const btn = document.getElementById("themeToggle");
const currentTheme = localStorage.getItem("theme");

// Lógica de tema baseada em texto em vez de emoji
if (currentTheme === "dark") {
  document.body.classList.add("dark");
  if(btn) btn.innerText = "Light";
}

if (btn) {
  btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    let theme = "light";
    
    if (document.body.classList.contains("dark")) {
      theme = "dark";
      btn.innerText = "Light";
    } else {
      btn.innerText = "Dark";
    }
    
    localStorage.setItem("theme", theme);
  });
}

const pedidos = {
  brigadeiro: 0,
  nutella: 0
};

function changeQty(tipo, delta) {
  pedidos[tipo] = Math.max(0, pedidos[tipo] + delta);
  document.getElementById(tipo).innerText = pedidos[tipo];
}

function comprar() {
  const total = pedidos.brigadeiro + pedidos.nutella;

  if (total === 0) {
    alert("Por favor, selecione ao menos um item para prosseguir com o pedido.");
    return;
  }

  let msg = "Olá. Gostaria de realizar o seguinte pedido:%0A%0A";

  if (pedidos.brigadeiro > 0) msg += `- ${pedidos.brigadeiro}x Brigadeiro%0A`;
  if (pedidos.nutella > 0) msg += `- ${pedidos.nutella}x Nutella%0A`;

  const numero = "5519992566385";
  window.open(`https://wa.me/${numero}?text=${msg}`, "_blank");
}