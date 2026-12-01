/**
 * Opções dos seletores, no formato ["valor enviado à API", "texto exibido"].
 * Os valores são constantes dos enums Disponibilidade e Especialidade da API;
 */

// Rótulos curtos para os botões de seleção; a descrição completa ("Atendimento imediato") vem da API em disponibilidadeDescricao
export const DISPONIBILIDADES = [
  ["IMEDIATA", "Imediata"],
  ["AGENDAMENTO", "Agendamento"],
];

export const ESPECIALIDADES = [
  ["AR_CONDICIONADO", "Técnico de Ar-Condicionado"],
  ["AUTOMACAO_RESIDENCIAL", "Automação Residencial"],
  ["CARPINTEIRO", "Carpinteiro"],
  ["DESENTUPIDOR", "Desentupidor"],
  ["DRYWALL", "Drywall"],
  ["ELETRICISTA", "Eletricista"],
  ["ENCANADOR", "Encanador"],
  ["GESSEIRO", "Gesseiro"],
  ["INSTALADOR", "Instalador"],
  ["INSTALADOR_ELETRICO", "Instalador Elétrico"],
  ["INSTALADOR_HIDRAULICO", "Instalador Hidráulico"],
  ["JARDINEIRO", "Jardineiro"],
  ["MANUTENCAO_RESIDENCIAL", "Manutenção Residencial"],
  ["MONTADOR_DE_MOVEIS", "Montador de Móveis"],
  ["PEDREIRO", "Pedreiro"],
  ["PINTOR", "Pintor"],
  ["PISOS_E_REVESTIMENTOS", "Pisos e Revestimentos"],
  ["REFRIGERACAO", "Refrigeração"],
  ["REPAROS_EM_GERAL", "Reparos em Geral"],
  ["SERRALHEIRO", "Serralheiro"],
  ["OUTROS", "Outros"],
];
