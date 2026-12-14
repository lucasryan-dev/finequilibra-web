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
  return `${partes[2]}/${partes[1]}`;
}

function confirmar(titulo, texto) {
  const dialogo = document.querySelector("#dialogo-confirmar");
  document.querySelector("#dialogo-titulo").textContent = titulo;
  document.querySelector("#dialogo-texto").textContent = texto;

  dialogo.returnValue = "";
  dialogo.showModal();

  return new Promise(function (resolve) {
    dialogo.addEventListener(
      "close",
      function () {
        resolve(dialogo.returnValue === "confirmar");
      },
      { once: true },
    );
  });
}