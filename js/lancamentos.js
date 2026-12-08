const hoje = new Date();
let dataAtual = new Date(hoje.getFullYear(), hoje.getMonth(), 1);

function atualizarTitulo() {
  const mesAno = dataAtual.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
  document.querySelector("#titulo-mes").textContent =
    mesAno[0].toUpperCase() + mesAno.slice(1);
}

function mudarMes(quantidade) {
  dataAtual = new Date(
    dataAtual.getFullYear(),
    dataAtual.getMonth() + quantidade,
    1,
  );
  carregarLancamentos();
}

// ===== Tabela =====
function mostrarLancamentos(lista) {
  const corpo = document.querySelector("#lista-lancamentos");
  corpo.innerHTML = "";

  document.querySelector("#lista-vazia").hidden = lista.length !== 0;

  lista.forEach(function (transacao) {
    const linha = document.createElement("tr");
    linha.innerHTML =
      "<td></td><td></td><td></td><td class='coluna-valor'></td>";
    const celulas = linha.querySelectorAll("td");

    celulas[0].textContent = formatarData(transacao.data);
    celulas[1].textContent = transacao.descricao;
    celulas[2].textContent = transacao.categoria.nome;

    const sinal = transacao.tipo === "RECEITA" ? "+ " : "− ";
    celulas[3].textContent = sinal + formatarMoeda(transacao.valor);
    if (transacao.tipo === "RECEITA") {
      celulas[3].classList.add("valor-receita");
    }

    corpo.appendChild(linha);
  });
}

async function carregarLancamentos() {
  try {
    atualizarTitulo();

    const ano = dataAtual.getFullYear();
    const mes = dataAtual.getMonth() + 1; // 1 a 12
    const mesTexto = String(mes).padStart(2, "0");
    const ultimoDia = new Date(ano, mes, 0).getDate();

    const inicio = `${ano}-${mesTexto}-01`;
    const fim = `${ano}-${mesTexto}-${ultimoDia}`;

    const lista = await buscarTransacoes(token, inicio, fim);
    mostrarLancamentos(lista);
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

carregarLancamentos();
