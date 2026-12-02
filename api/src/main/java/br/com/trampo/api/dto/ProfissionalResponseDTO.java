package br.com.trampo.api.dto;

import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * Resposta completa, com dados privados (nome e anuncioAtivo).
 * Usada no cadastro e na área de gestão; nunca na vitrine pública.
 */
public record ProfissionalResponseDTO(@Schema(example = "1") Long id,

        @Schema(description = "Nome completo (dado privado)", example = "Carlos Alberto da Silva") String nome,

        @Schema(description = "DDD + número, somente dígitos", example = "24999998888") String contato,

        @Schema(description = "Nome exibido na vitrine", example = "Carlos Reparos Rápidos") String nomeExibicao,

        @Schema(example = "Instalações elétricas, troca de disjuntores e pequenos reparos residenciais.") String resumoProfissional,

        Especialidade especialidade,

        @Schema(example = "Eletricista") String especialidadeDescricao,

        Disponibilidade disponibilidade,

        @Schema(example = "Atendimento imediato") String disponibilidadeDescricao,

        @Schema(description = "false = anúncio pausado (não aparece na vitrine)", example = "true") boolean anuncioAtivo) {

}
