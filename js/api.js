const API_URL = "https://controle-financeiro-api-uq3h.onrender.com";

async function lerMensagemErro(resposta, mensagemPadrao) {
  try {
    const erro = await resposta.json();
    if (erro.campos) {
      return Object.values(erro.campos).join(" ");
    }
    if (erro.mensagem) {
      return erro.mensagem;
    }
  } catch {}
  return mensagemPadrao;
}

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

async function criarConta(nome, email, senha) {
  const resposta = await fetch(`${API_URL}/auth/registro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome: nome, email: email, senha: senha }),
  });

  if (!resposta.ok) {
    throw new Error(
      await lerMensagemErro(
        resposta,
        "Não foi possível criar a conta. Tente de novo.",
      ),
    );
  }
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

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar os lançamentos.");
  }

  const dados = await resposta.json();
  return dados.content;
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

async function criarCategoria(token, categoria) {
  const resposta = await fetch(`${API_URL}/categorias`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(categoria),
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error(
      await lerMensagemErro(resposta, "Não foi possível criar a categoria."),
    );
  }

  return await resposta.json();
}

async function excluirCategoria(token, id) {
  const resposta = await fetch(`${API_URL}/categorias/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error(
      await lerMensagemErro(resposta, "Não foi possível excluir a categoria."),
    );
  }
}

async function buscarPerfil(token) {
  const resposta = await fetch(`${API_URL}/usuarios/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar o seu perfil.");
  }

  return await resposta.json();
}

async function atualizarPerfil(token, dados) {
  const resposta = await fetch(`${API_URL}/usuarios/me`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(dados),
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error(
      await lerMensagemErro(resposta, "Não foi possível salvar os seus dados."),
    );
  }

  return await resposta.json();
}

async function alterarSenha(token, senhaAtual, novaSenha) {
  const resposta = await fetch(`${API_URL}/usuarios/me/senha`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ senhaAtual: senhaAtual, novaSenha: novaSenha }),
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error(
      await lerMensagemErro(resposta, "Não foi possível trocar a senha."),
    );
  }
}

async function excluirConta(token) {
  const resposta = await fetch(`${API_URL}/usuarios/me`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error(
      await lerMensagemErro(resposta, "Não foi possível excluir a conta."),
    );
  }
}

async function enviarFoto(token, arquivo) {
  const formulario = new FormData();
  formulario.append("foto", arquivo);

  const resposta = await fetch(`${API_URL}/usuarios/me/foto`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formulario,
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error(
      await lerMensagemErro(resposta, "Não foi possível enviar a foto."),
    );
  }

  return await resposta.json();
}

async function solicitarRecuperacao(email) {
  const resposta = await fetch(`${API_URL}/auth/esqueci-senha`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!resposta.ok) {
    throw new Error(await lerMensagemErro(resposta));
  }
}

async function redefinirSenha(token, novaSenha) {
  const resposta = await fetch(`${API_URL}/auth/redefinir-senha`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, novaSenha }),
  });

  if (!resposta.ok) {
    throw new Error(await lerMensagemErro(resposta));
  }
}

async function contarLancamentos(token) {
  const resposta = await fetch(`${API_URL}/transacoes?size=1`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (resposta.status === 401) {
    throw new Error("SESSAO_EXPIRADA");
  }

  if (!resposta.ok) {
    throw new Error("Não foi possível contar os lançamentos.");
  }

  const dados = await resposta.json();
  return dados.page.totalElements;
}
