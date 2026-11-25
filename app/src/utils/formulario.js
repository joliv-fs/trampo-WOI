import { OPCOES_ESPECIALIDADE } from "../constants/opcoes";

const REGEX_CONTATO = /^[1-9]{2}(9\d{8}|[2-5]\d{7})$/;

export function somenteDigitos(texto) {
  return texto.replace(/\D/g, "");
}

export function descricaoEspecialidade(valor) {
  const opcao = OPCOES_ESPECIALIDADE.find(([v]) => v === valor);

  return opcao ? opcao[1] : "";
}

export function validarProfissional(form) {
  const erros = {};

  if (form.nome.trim()) erros.nome = "Informe seu nome completo.";

  if (!REGEX_CONTATO.test(form.contato)) {
    erros.contato = "Informe DDD + número (celular ou fixo).";
  }

  if (form.nomeExibicao.trim() === "") {
    erros.nomeExibicao = "Informe o nome utilizado para anunciar seu serviço.";
  }

  if (!form.especialidade)
    erros.especialidade = "Escolha uma das especialidades disponíveis.";

  if (form.resumoProfissional.trim() === "") {
    erros.resumoProfissional =
      "Escreva uma breve apresentação dos serviços prestados.";
  }

  return erros;
}

export function montarDados(form) {
  return {
    nome: form.nome,
    contato: form.contato,
    nomeExibicao: form.nomeExibicao,
    resumoProfissional: form.resumoProfissional,
    especialidade: form.especialidade,
    disponibilidade: form.disponibilidade,
  };
}
