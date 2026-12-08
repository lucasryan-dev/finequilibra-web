const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "index.html";
}

const botaoSair = document.querySelector("#botao-sair");

botaoSair.addEventListener("click", function () {
  localStorage.removeItem("token");
  window.location.href = "index.html";
});

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(texto) {
  const partes = texto.split("-");
  return `${partes[2]}/${partes[1]}}`;
}
