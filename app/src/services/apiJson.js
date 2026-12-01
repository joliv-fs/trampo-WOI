import { API_URL } from "../config";
import { ESPECIALIDADES } from "../constants/opcoes";
import { somenteDigitos } from "../utils/texto";
import { ErroApi } from "./apiSpring";

const FILTROS_PADRAO = { page: 0, size: 9 };

const DESCRICAO_ESPECIALIDADE = Object.fromEntries(ESPECIALIDADES);
const DESCRICAO_DISPONIBILIDADE = {
  IMEDIATA: "Atendimento imediato",
  AGENDAMENTO: "Atendimento por agendamento",
};

async function requisitar(caminho, opcoes) {
  let resposta;

  try {
    resposta = await fetch(`${API_URL}${caminho}`, opcoes);
  } catch {
    throw new ErroApi(
      0,
      "Não foi possível conectar ao json-server. Ele está rodando?",
    );
  }

  if (!resposta.ok) {
    throw new ErroApi(
      resposta.status,
      resposta.status === 404
        ? "Profissional não encontrado."
        : `Erro ${resposta.status}`,
    );
  }

  if (resposta.status === 204) return null;

  return resposta.json();
}

// MÉTODOS AUXILIARES

function paraBusca(texto) {
  return (texto ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function normalizar(p) {
  return {
    ...p,
    especialidadeDescricao:
      DESCRICAO_ESPECIALIDADE[p.especialidade] ?? p.especialidade,
    disponibilidadeDescricao:
      DESCRICAO_DISPONIBILIDADE[p.disponibilidade] ?? p.disponibilidade,
    anuncioAtivo: p.anuncioAtivo ?? true, // registro sem o campo = ativo
  };
}

async function buscarTodos() {
  const lista = await requisitar("/profissionais");
  return lista.map(normalizar);
}

function dadosParaGravar(dados) {
  const nome = dados.nome.trim();
  const nomeExibicao = dados.nomeExibicao.trim();

  return {
    nome,
    contato: somenteDigitos(dados.contato),
    nomeExibicao,
    resumoProfissional: dados.resumoProfissional.trim(),
    especialidade: dados.especialidade,
    disponibilidade: dados.disponibilidade,
    nomeBusca: paraBusca(nome),
    nomeExibicaoBusca: paraBusca(nomeExibicao),
  };
}

async function garantirNomeLivre(nomeExibicao, idIgnorado) {
  const todos = await buscarTodos();
  const repetido = todos.some(
    (p) =>
      String(p.id) !== String(idIgnorado) &&
      paraBusca(p.nomeExibicao) === paraBusca(nomeExibicao),
  );

  if (repetido) {
    const mensagem = "Nome profissional já está em uso.";
    throw new ErroApi(409, mensagem, { nomeExibicao: mensagem });
  }
}

async function listar(filtros, somenteAtivos) {
  const { nome, nomeExibicao, especialidade, disponibilidade, page, size } = {
    ...FILTROS_PADRAO,
    ...filtros,
  };

  const buscaExibicao = paraBusca(nomeExibicao);
  const buscaNome = paraBusca(nome);

  const filtrados = (await buscarTodos())
    .filter((p) => !somenteAtivos || p.anuncioAtivo)
    .filter((p) => !especialidade || p.especialidade === especialidade)
    .filter((p) => !disponibilidade || p.disponibilidade === disponibilidade)
    .filter(
      (p) =>
        !buscaExibicao || paraBusca(p.nomeExibicao).includes(buscaExibicao),
    )
    .filter((p) => !buscaNome || paraBusca(p.nome).includes(buscaNome))
    .sort((a, b) =>
      paraBusca(a.nomeExibicao).localeCompare(paraBusca(b.nomeExibicao)),
    );

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / size));

  return {
    conteudo: filtrados.slice(page * size, (page + 1) * size),
    pagina: page,
    tamanho: size,
    totalElementos: filtrados.length,
    totalPaginas,
    primeira: page === 0,
    ultima: page >= totalPaginas - 1,
  };
}

// MÉTODOS PÚBLICOS
export function listarProfissionais(filtros = {}) {
  return listar({ ...filtros, nome: undefined }, true);
}

export async function buscarProfissionalPorId(id) {
  const profissional = normalizar(await requisitar(`/profissionais/${id}`));

  if (!profissional.anuncioAtivo) {
    throw new ErroApi(404, "Profissional não encontrado.");
  }
  return profissional;
}

export async function cadastrarProfissional(dados) {
  await garantirNomeLivre(dados.nomeExibicao);

  const criado = await requisitar("/profissionais", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...dadosParaGravar(dados), anuncioAtivo: true }),
  });
  return normalizar(criado);
}

// MÉTODOS GESTÃO
export function listarProfissionaisGestao(filtros = {}) {
  return listar(filtros, false);
}

export async function buscarProfissionalGestaoPorId(id) {
  return normalizar(await requisitar(`/profissionais/${id}`));
}

export async function atualizarProfissional(id, dados) {
  await garantirNomeLivre(dados.nomeExibicao, id);

  const atualizado = await requisitar(`/profissionais/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dadosParaGravar(dados)),
  });
  return normalizar(atualizado);
}

export async function alterarDisponibilidade(id, novaDisponibilidade) {
  await requisitar(`/profissionais/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ disponibilidade: novaDisponibilidade }),
  });
  return null;
}

export async function alterarAnuncioAtivo(id, anuncioAtivo) {
  await requisitar(`/profissionais/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      anuncioAtivo: anuncioAtivo === true || anuncioAtivo === "true",
    }),
  });
  return null;
}

export async function deletarProfissional(id) {
  await requisitar(`/profissionais/${id}`, { method: "DELETE" });
  return null;
}
