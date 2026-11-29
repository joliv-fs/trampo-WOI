import { USAR_JSON_SERVER } from "../config";
import * as spring from "./apiSpring";
import * as json from "./apiJson";

const api = USAR_JSON_SERVER ? json : spring;

export { ErroApi } from "./apiSpring";

export const listarProfissionais = api.listarProfissionais;
export const buscarProfissionalPorId = api.buscarProfissionalPorId;
export const cadastrarProfissional = api.cadastrarProfissional;

export const listarProfissionaisGestao = api.listarProfissionaisGestao;
export const buscarProfissionalGestaoPorId = api.buscarProfissionalGestaoPorId;
export const atualizarProfissional = api.atualizarProfissional;
export const alterarDisponibilidade = api.alterarDisponibilidade;
export const alterarAnuncioAtivo = api.alterarAnuncioAtivo;
export const deletarProfissional = api.deletarProfissional;
