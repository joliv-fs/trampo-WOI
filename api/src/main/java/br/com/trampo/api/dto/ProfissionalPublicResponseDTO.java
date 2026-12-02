package br.com.trampo.api.dto;

import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * Visão pública do profissional. Omite o nome completo e o status do anúncio de
 * propósito.
 */
public record ProfissionalPublicResponseDTO(@Schema(example = "1") Long id,
        @Schema(description = "DDD + número, somente dígitos", example = "24999998888") String contato,
        @Schema(description = "Nome exibido na vitrine", example = "Carlos Reparos Rápidos") String nomeExibicao,
        @Schema(example = "Instalações elétricas, troca de disjuntores e pequenos reparos residenciais.") String resumoProfissional,
        Especialidade especialidade,
        @Schema(example = "Eletricista") String especialidadeDescricao,
        Disponibilidade disponibilidade,
        @Schema(example = "Atendimento imediato") String disponibilidadeDescricao) {

}
