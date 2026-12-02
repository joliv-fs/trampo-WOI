/**
 * Formulário compartilhado entre cadastro e edição.
 * Valida no aparelho antes de enviar; erros da API aparecem por campo ou como mensagem geral.
 */

import { useState } from "react";
import { StyleSheet } from "react-native";

import { DISPONIBILIDADES, ESPECIALIDADES } from "../constants/opcoes";
import { somenteDigitos } from "../utils/texto";
import Botao from "./Botao";
import CampoGrupo from "./CampoGrupo";
import CampoTexto from "./CampoTexto";
import Secao from "./Secao";
import SeletorOpcoes from "./SeletorOpcoes";

import { ERRO } from "../constants/cores";
import Texto from "./Texto";

const VAZIO = {
  nome: "",
  contato: "",
  nomeExibicao: "",
  resumoProfissional: "",
  especialidade: "",
  disponibilidade: "IMEDIATA", // `disponibilidade` já começa preenchida, então nunca fica sem valor
};

// Mesma regex do ProfissionalRequestDTO da API; manter as duas iguais
const REGEX_CONTATO = /^[1-9]{2}(9\d{8}|[2-5]\d{7})$/;

// Validação prévia só poupa uma ida ao servidor; a API valida de novo e continua sendo a regra final
function validar(v) {
  const erros = {};

  if (!v.nome.trim()) erros.nome = "Informe seu nome completo.";

  if (!REGEX_CONTATO.test(somenteDigitos(v.contato))) {
    erros.contato = "Informe DDD + número (celular ou fixo).";
  }

  if (!v.nomeExibicao.trim())
    erros.nomeExibicao = "Informe o nome utilizado para anunciar seu serviço.";

  if (!v.especialidade)
    erros.especialidade = "Escolha uma das especialidades disponíveis.";

  if (!v.resumoProfissional.trim())
    erros.resumoProfissional =
      "Escreva uma breve apresentação dos serviços prestados.";

  return erros;
}

export default function FormularioProfissional({
  inicial,
  textoBotao,
  aoEnviar,
}) {
  const [valores, setValores] = useState({ ...VAZIO, ...inicial });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState("");
  const [enviando, setEnviando] = useState(false);

  function mudar(campo, valor) {
    // Atualização pela função anterior: evita perder digitação quando dois campos mudam em sequência
    setValores((anterior) => ({ ...anterior, [campo]: valor }));
  }

  async function enviar() {
    const errosEncontrados = validar(valores);
    setErros(errosEncontrados);
    setErroGeral("");

    if (Object.keys(errosEncontrados).length > 0) return;

    setEnviando(true);

    try {
      await aoEnviar({
        nome: valores.nome,
        contato: somenteDigitos(valores.contato),
        nomeExibicao: valores.nomeExibicao,
        resumoProfissional: valores.resumoProfissional,
        especialidade: valores.especialidade,
        disponibilidade: valores.disponibilidade,
      });
    } catch (e) {
      setErros(e.campos || {});
      setErroGeral(e.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <Secao titulo="Dados pessoais" icone="person-outline">
        <CampoTexto
          rotulo="Nome completo"
          placeholder="Preencha aqui seu nome completo."
          valor={valores.nome}
          onChangeText={(texto) => mudar("nome", texto)}
          maxLength={100}
          erro={erros.nome}
        />
        <CampoTexto
          rotulo="WhatsApp"
          placeholder="Preencha aqui seu número para contato. Somente dígitos."
          keyboardType="phone-pad"
          valor={valores.contato}
          onChangeText={(texto) => mudar("contato", texto)}
          maxLength={15}
          erro={erros.contato}
        />
      </Secao>

      <Secao titulo="Perfil profissional" icone="construct-outline">
        <CampoTexto
          rotulo="Nome na vitrine"
          placeholder="Preencha aqui o nome utilizado para anunciar seu serviço."
          valor={valores.nomeExibicao}
          onChangeText={(texto) => mudar("nomeExibicao", texto)}
          maxLength={55}
          erro={erros.nomeExibicao}
        />
        <CampoGrupo rotulo="Especialidade" erro={erros.especialidade}>
          <SeletorOpcoes
            opcoes={ESPECIALIDADES}
            valor={valores.especialidade}
            aoMudar={(valor) => mudar("especialidade", valor)}
          />
        </CampoGrupo>

        <CampoGrupo rotulo="Disponibilidade" erro={erros.disponibilidade}>
          <SeletorOpcoes
            opcoes={DISPONIBILIDADES}
            valor={valores.disponibilidade}
            aoMudar={(valor) => mudar("disponibilidade", valor)}
          />
        </CampoGrupo>

        <CampoTexto
          rotulo="Resumo profissional"
          placeholder="Conte o que você faz, em poucas linhas."
          valor={valores.resumoProfissional}
          onChangeText={(texto) => mudar("resumoProfissional", texto)}
          maxLength={254}
          multilinha
          erro={erros.resumoProfissional}
        />
      </Secao>

      {erroGeral ? <Texto style={styles.erroGeral}>{erroGeral}</Texto> : null}

      <Botao texto={textoBotao} aoPressionar={enviar} carregando={enviando} />
    </>
  );
}

const styles = StyleSheet.create({
  erroGeral: {
    color: ERRO,
    textAlign: "center",
    marginBottom: 12,
  },
});
