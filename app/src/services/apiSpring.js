/**
 * Cliente da API Spring (porta 8080). Respeita o contrato descrito no Swagger da API.
 */

import { API_URL } from "../config";
import { somenteDigitos } from "../utils/texto";

const FILTROS_PADRAO = { page: 0, size: 9 };

/**
 * Erro padrão da camada de API.
 * @property {number} status código HTTP (0 = sem conexão com o servidor)
 * @property {Object} campos mensagens por campo, vindas da validação da API ({} se não houver)
 */
export class ErroApi extends Error {
  constructor(status, mensagem, campos = {}) {
    super(mensagem);

    // this.name = "ErroApi";
    this.status = status;
    this.campos = campos;
  }
}

/**
 * Função base de todas as chamadas: faz o fetch e converte falhas em ErroApi.
 * Retorna null em respostas 204 (sem corpo).
 */
async function requisitar(caminho, opcoes) {
  let resposta;

  try {
    resposta = await fetch(`${API_URL}${caminho}`, opcoes);
  } catch {
    // catch do fetch = servidor fora do ar ou rede indisponível (status 0)
    throw new ErroApi(0, "Não foi possível conectar à API. Ela está rodando?");
  }

  // Lê o corpo de erro padronizado da API (ErroResponseDTO); se não for JSON, usa mensagem genérica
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

// Monta a query string ignorando parâmetros vazios, para não enviar "?nome=&sort="
function montarQuery(params) {
  const query = new URLSearchParams();

  for (const [chave, valor] of Object.entries(params)) {
    if (valor !== undefined && valor !== null && valor !== "") {
      query.append(chave, String(valor));
    }
  }
  return query.toString();
}

// Aplica os valores padrão de paginação e repassa só os filtros que a API aceita
function montarQueryListagem(filtros) {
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

  return montarQuery({
    nome,
    nomeExibicao,
    especialidade,
    disponibilidade,
    page,
    size,
    sort,
  });
}

// Garante que o contato siga o formato esperado pela API: apenas dígitos
function prepararDados(dados) {
  return { ...dados, contato: somenteDigitos(dados.contato) };
}

// MÉTODOS PÚBLICOS (vitrine)

export function listarProfissionais(filtros = {}) {
  return requisitar(`/profissionais?${montarQueryListagem(filtros)}`);
}

// TODO: verificar se permanece esse método ... qual chance de um usuário final procura pelo id do profissional?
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

// MÉTODOS GESTÃO
export function listarProfissionaisGestao(filtros = {}) {
  return requisitar(`/gestao/profissionais?${montarQueryListagem(filtros)}`);
}

export function buscarProfissionalGestaoPorId(id) {
  return requisitar(`/gestao/profissionais/${id}`);
}

export function atualizarProfissional(id, dados) {
  return requisitar(`/gestao/profissionais/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(prepararDados(dados)),
  });
}

// Os endpoints PATCH usam query params (não corpo JSON), conforme definido no controller
export function alterarDisponibilidade(id, novaDisponibilidade) {
  const query = montarQuery({ novaDisponibilidade });
  return requisitar(`/gestao/profissionais/${id}/disponibilidade?${query}`, {
    method: "PATCH",
  });
}

export function alterarAnuncioAtivo(id, anuncioAtivo) {
  const query = montarQuery({ anuncioAtivo });
  return requisitar(`/gestao/profissionais/${id}/anuncio-ativo?${query}`, {
    method: "PATCH",
  });
}

export function deletarProfissional(id) {
  return requisitar(`/gestao/profissionais/${id}`, { method: "DELETE" });
}
