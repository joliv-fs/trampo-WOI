package br.com.trampo.api.dto;

import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * Dados de entrada para cadastro e atualização (PUT) de um profissional.
 * A validação de formato acontece aqui; a regra de unicidade do nomeExibicao
 * fica no service.
 */
public record ProfissionalRequestDTO(
                @Schema(description = "Nome completo. Dado privado: não aparece na vitrine.", example = "Carlos Alberto da Silva") @NotBlank(message = "Nome pessoal é um campo obrigatório.") @Size(max = 100, message = "Nome pessoal deve ter no máximo {max} caracteres.") String nome,

                // Regex: DDD (2 dígitos, sem zero) + celular (9 + 8 dígitos) ou fixo (2 a 5 + 7
                // dígitos)
                @Schema(description = "DDD + número, somente dígitos (celular ou fixo)", example = "24999998888") @NotBlank(message = "Número para contato é um campo obrigatório.") @Pattern(regexp = "^[1-9]{2}(9\\d{8}|[2-5]\\d{7})$", message = "Número para contato inválido. Informe somente os dígitos: DDD + número (celular ou fixo).") String contato,

                @Schema(description = "Nome que aparece na vitrine (único)", example = "Carlos Reparos Rápidos") @NotBlank(message = "Nome profissional é um campo obrigatório.") @Size(max = 55, message = "Nome profissional deve ter no máximo {max} caracteres.") String nomeExibicao,

                @Schema(description = "Resumo do trabalho (até 254 caracteres)", example = "Instalações elétricas, troca de disjuntores e pequenos reparos residenciais.") @NotBlank(message = "Resumo profissional é um campo obrigatório.") @Size(max = 254, message = "O resumo deve ter no máximo {max} caracteres.") String resumoProfissional,

                @NotNull(message = "Especialidade é um campo obrigatório") Especialidade especialidade,
                @NotNull(message = "Disponibilidade é um campo obrigatório") Disponibilidade disponibilidade) {

}