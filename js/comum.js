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

function iniciais(nome) {
  const partes = nome.trim().split(" ").filter(Boolean);
  const primeira = partes[0]?.[0] ?? "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

function primeiroNome(nome) {
  const primeiro = nome.trim().split(" ")[0] ?? "";
  return primeiro.charAt(0).toUpperCase() + primeiro.slice(1).toLowerCase();
}

function criarUsuarioNoCabecalho() {
  const link = document.createElement("a");
  link.href = "perfil.html";
  link.className = "cabecalho-usuario";
  link.title = "Ver meu perfil";

  const foto = document.createElement("img");
  foto.className = "cabecalho-foto";
  foto.alt = "";
  foto.hidden = true;

  const siglas = document.createElement("span");
  siglas.className = "cabecalho-foto cabecalho-iniciais";
  siglas.setAttribute("aria-hidden", "true");

  const nome = document.createElement("span");
  nome.className = "cabecalho-nome";

  link.append(foto, siglas, nome);
  botaoSair.before(link);
}

function atualizarCabecalho(perfil) {
  const foto = document.querySelector(".cabecalho-usuario img");
  const siglas = document.querySelector(".cabecalho-iniciais");
  const nome = document.querySelector(".cabecalho-nome");

  nome.textContent = primeiroNome(perfil.nome);

  if (perfil.fotoUrl) {
    foto.src = perfil.fotoUrl;
    foto.hidden = false;
    siglas.hidden = true;
  } else {
    siglas.textContent = iniciais(perfil.nome);
    siglas.hidden = false;
    foto.hidden = true;
  }
}

async function carregarCabecalho() {
  try {
    const perfil = await buscarPerfil(token);
    atualizarCabecalho(perfil);
  } catch (erro) {
    if (erro.message === "SESSAO_EXPIRADA") {
      localStorage.removeItem("token");
      window.location.href = "index.html";
    }
  }
}

function criarBotaoTema() {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao-tema";

  function atualizarIcone() {
    const escuro = document.documentElement.dataset.tema === "escuro";
    botao.textContent = escuro ? "☀️" : "🌙";
    botao.setAttribute(
      "aria-label",
      escuro ? "Usar tema claro" : "Usar tema escuro",
    );
  }

  botao.addEventListener("click", function () {
    alternarTema();
    atualizarIcone();
  });

  atualizarIcone();
  botaoSair.before(botao);
}

if (token) {
  criarUsuarioNoCabecalho();
  criarBotaoTema();
  carregarCabecalho();
}
