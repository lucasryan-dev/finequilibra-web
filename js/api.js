const API_URL = "https://controle-financeiro-api-uq3h.onrender.com";

async function fazerLogin(email, senha) {
  const resposta = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, senha: senha }),
  });

  if (!resposta.ok) {
    throw new Error("E-mail ou senha inválidos. Confira e tente de novo.");
  }

  const dados = await resposta.json();
  return dados.token;
}

async function buscarResumo(token, ano, mes) {
  const resposta = await fetch(
    `${API_URL}/relatorios/resumo?ano=${ano}&mes=${mes}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar o resumo do mês.");
  }

  return await resposta.json();
}

async function buscarDicas(token, ano, mes) {
  const resposta = await fetch(
    `${API_URL}/relatorios/dicas?ano=${ano}&mes=${mes}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar as dicas do mês.");
  }

  return await resposta.json();
}

async function buscarTransacoes(token, inicio, fim) {
  const resposta = await fetch(
    `${API_URL}/transacoes?inicio=${inicio}&fim=${fim}&size=100&sort=data,desc`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );

  if (!resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar os lançamentos.");
  }

  const dados = await resposta.json();
  return dados.content;
}

async function buscarCategorias(token) {
  const resposta = await fetch(`${API_URL}/categorias`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar as categorias.");
  }

  return await resposta.json();
}

async function criarTransacao(token, transacao) {
  const resposta = await fetch(`${API_URL}/transacoes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(transacao),
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível salvar o lançamento. Confira os campos.");
  }

  return await resposta.json();
}

async function excluirTransacao(token, id) {
  const resposta = await fetch(`${API_URL}/transacoes/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível excluir o lançamento.");
  }
}
