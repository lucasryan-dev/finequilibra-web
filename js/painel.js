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

function preencherGrupo(nome, grupo) {
  document.querySelector(`#pct-${nome}`).textContent =
    grupo.percentual.toFixed(0) + "%";
  document.querySelector(`#detalhe-${nome}`).textContent =
    `${formatarMoeda(grupo.valor)}. O recomendado é ${grupo.recomendado}%.`;
  document.querySelector(`#barra-${nome}`).style.width = grupo.percentual + "%";
}

async function carregarPainel() {
  try {
    const resumo = await buscarResumo(token, 2026, 11);
    document.querySelector("#frase-receitas").textContent = formatarMoeda(
      resumo.totalReceitas,
    );
    document.querySelector("#frase-despesas").textContent = formatarMoeda(
      resumo.totalDespesas,
    );
    document.querySelector("#frase-saldo").textContent = formatarMoeda(
      resumo.saldo,
    );

    const dicas = await buscarDicas(token, 2026, 11);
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

carregarPainel();
