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

// GET /profissionais → PageResponse { conteudo, pagina, tamanho, totalElementos, totalPaginas, primeira, ultima }
export function listarProfissionais({
  nome,
  nomeExibicao,
  profissao,
  disponibilidade,
  page = 0,
  size = 9,
  sort

} = {}) {
  const params = new URLSearchParams({ page:String(page), size: String(size)});
  if (nome)
}
}
