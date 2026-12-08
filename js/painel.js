const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "index.html";
}

const botaoSair = document.querySelector("#botao-sair");

botaoSair.addEventListener("click", function () {
  localStorage.removeItem("token");
  window.location.href = "index.html";
});

const hoje = new Date();
let dataAtual = new Date(hoje.getFullYear(), hoje.getMonth(), 1);

// ===== Funções de apoio =====
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function preencherGrupo(nome, grupo) {
  document.querySelector(`#pct-${nome}`).textContent =
    grupo.percentual.toFixed(0) + "%";
  document.querySelector(`#detalhe-${nome}`).textContent =
    `${formatarMoeda(grupo.valor)}. O recomendado é ${grupo.recomendado}%.`;
  document.querySelector(`#barra-${nome}`).style.width = grupo.percentual + "%";
}

function atualizarTitulo() {
  const mesAno = dataAtual.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  document.querySelector("#titulo-mes").textContent =
    mesAno[0].toUpperCase() + mesAno.slice(1);

  document.querySelector("#frase-mes").textContent =
    dataAtual.toLocaleDateString("pt-BR", { month: "long" });
}

function mudarMes(quantidade) {
  dataAtual = new Date(
    dataAtual.getFullYear(),
    dataAtual.getMonth() + quantidade,
    1,
  );
  carregarPainel();
}

function mostrarMesVazio(vazio) {
  document.querySelector("#conteudo-mes").hidden = vazio;
  document.querySelector("#mes-vazio").hidden = !vazio;
}

async function carregarPainel() {
  try {
    atualizarTitulo();

    const ano = dataAtual.getFullYear();
    const mes = dataAtual.getMonth() + 1; // getMonth começa em 0

    const resumo = await buscarResumo(token, ano, mes);
    document.querySelector("#frase-receitas").textContent = formatarMoeda(
      resumo.totalReceitas,
    );
    document.querySelector("#frase-despesas").textContent = formatarMoeda(
      resumo.totalDespesas,
    );
    document.querySelector("#frase-saldo").textContent = formatarMoeda(
      resumo.saldo,
    );

    const vazio = resumo.totalReceitas === 0 && resumo.totalDespesas === 0;
    if (vazio) {
      document.querySelector("#vazio-mes").textContent =
        dataAtual.toLocaleDateString("pt-BR", { month: "long" });
      mostrarMesVazio(true);
      return;
    }

    mostrarMesVazio(false);

    const dicas = await buscarDicas(token, ano, mes);
    preencherGrupo("necessidades", dicas.necessidades);
    preencherGrupo("desejos", dicas.desejos);
    preencherGrupo("poupanca", dicas.poupanca);
  } catch (erro) {
    if (erro.message === "SESSAO_EXPIRADA") {
      localStorage.removeItem("token");
      window.location.href = "index.html";
    } else {
      document.querySelector("#mensagem-erro").textContent = erro.message;
    }
  }
}

document.querySelector("#mes-anterior").addEventListener("click", function () {
  mudarMes(-1);
});

document.querySelector("#mes-seguinte").addEventListener("click", function () {
  mudarMes(1);
});

carregarPainel();
