/**
 * Ponto de entrada único da comunicação com o back-end.
 * Escolhe a implementação (json-server ou Spring) conforme USAR_JSON_SERVER;
 */

import { USAR_JSON_SERVER } from "../config";
import * as spring from "./apiSpring";
import * as json from "./apiJson";

const api = USAR_JSON_SERVER ? json : spring;

// ErroApi vem do apiSpring e é reaproveitada pelo apiJson, para que as telas tratem erros do mesmo jeito nos dois back-ends
export { ErroApi } from "./apiSpring";

/**
 * As telas importam só deste arquivo e não sabem qual back-end está ativo.
 * Ambas as implementações precisam expor as mesmas funções e o mesmo formato de resposta.
 */

// Vitrine (pública)
export const listarProfissionais = api.listarProfissionais;
export const buscarProfissionalPorId = api.buscarProfissionalPorId;
export const cadastrarProfissional = api.cadastrarProfissional;

// Gestão (administrativo)
export const listarProfissionaisGestao = api.listarProfissionaisGestao;
export const buscarProfissionalGestaoPorId = api.buscarProfissionalGestaoPorId;
export const atualizarProfissional = api.atualizarProfissional;
export const alterarDisponibilidade = api.alterarDisponibilidade;
export const alterarAnuncioAtivo = api.alterarAnuncioAtivo;
export const deletarProfissional = api.deletarProfissional;
