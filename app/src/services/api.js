const API_URL = "http://localhost:8080";

export class ErroApi extends Error {
  constructor(status, mensagem, campos = {}) {
    super(mensagem);

    this.status = status;
    this.campos = campos;
  }
}

async function requisitar(caminho, opcoes) {
  let resposta;

  try {
    resposta = await fetch(`${API_URL}${caminho}`, opcoes);
  } catch {
    throw new ErroApi(0, "Não foi possível conectar à API. Ela está rodando?");
  }

  if (!resposta.ok) {
    const erro = await resposta.json().catch(() => null);

    throw new ErroApi(
      resposta.status,
      erro?.mensagem ?? `Erro ${resposta.status}`,
      erro?.campos ?? {},
    );
  }

  if (resposta.status === 204) {
    return null;
  }

  return resposta.json();
}

// MÉTODOS AUXILIARES
function montarQuery(params) {
  const query = new URLSearchParams();

  for (const [chave, valor] of Object.entries(params)) {
    if (valor !== undefined && valor !== null && valor !== "") {
      query.append(chave, String(valor));
    }
  }
  return query.toString();
}

function prepararDados(dados) {
  return { ...dados, contato: somenteDigitos(dados.contato) };
}

// alterar tamanho talvez? conferir ordem de exibicao aqui
const FILTROS_PADRAO = { page: 0, size: 9, sort: "nomeExibicao, asc" };

// MÉTODOS PÚBLICOS
export function listarProfissionais(filtros = {}) {
  const {
    nome,
    nomeExibicao,
    especialidade,
    disponibilidade,
    page,
    size,
    sort,
  } = {
    ...FILTROS_PADRAO,
    ...filtros,
  };
  const query = montarQuery({
    nome,
    nomeExibicao,
    especialidade,
    disponibilidade,
    page,
    size,
    sort,
  });
  return requisitar(`/profissionais?${query}`);
}

//verificar se permanece esse método ... qual chance de um usuário final procura pelo id do profissional?
export function buscarProfissionalPorId(id) {
  return requisitar(`/profissionais/${id}`);
}

export function cadastrarProfissional(dados) {
  return requisitar("/profissionais", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(prepararDados(dados)),
  });
}

export function atualizarProfissional(id, dados) {
  return requisitar(`/profissionais/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(prepararDados(dados)),
  });
}

export function alterarDisponibilidade(id, novaDisponibilidade) {
  const query = montarQuery({ novaDisponibilidade });
  return requisitar(`/profissionais/${id}/disponibilidade?${query}`, {
    method: "PATCH",
  });
}

export function alterarAnuncioAtivo(id, anuncioAtivo) {
  const query = montarQuery({ anuncioAtivo });
  return requisitar(`/profissionais/${id}/ativo?${query}`, { method: "PATCH" });
}

// MÉTODOS GESTÃO

export function listarProfissionaisGestao(filtros = {}) {
  const {
    nome,
    nomeExibicao,
    especialidade,
    disponibilidade,
    page,
    size,
    sort,
  } = {
    ...FILTROS_PADRAO,
    ...filtros,
  };
  const query = montarQuery({
    nome,
    nomeExibicao,
    especialidade,
    disponibilidade,
    page,
    size,
    sort,
  });

  return requisitar(`/gestao/profissionais?${query}`);
}

export function buscarProfissionalGestaoPorId(id) {
  return requisitar(`/gestao/profissionais/${id}`);
}

export function deletarProfissional(id) {
  return requisitar(`/profissionais/${id}`, { method: "DELETE" });
}
