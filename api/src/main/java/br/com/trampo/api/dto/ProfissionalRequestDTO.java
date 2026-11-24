package br.com.trampo.api.dto;

import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ProfissionalRequestDTO(
                @NotBlank(message = "Nome pessoal é um campo obrigatório.") @Size(max = 100, message = "Nome pessoal deve ter no máximo {max} caracteres.") String nome,

                @NotBlank(message = "Número para contato é um campo obrigatório.") @Pattern(regexp = "^[1-9]{2}(9\\d{8}|[2-5]\\d{7})$", message = "Número para contato inválido. Informe somente os dígitos: DDD + número (celular ou fixo).") String contato,

                @NotBlank(message = "Nome profissional é um campo obrigatório.") @Size(max = 55, message = "Nome profissional deve ter no máximo {max} caracteres.") String nomeExibicao,

                @NotBlank(message = "Resumo profissional é um campo obrigatório.") @Size(max = 254, message = "O resumo deve ter no máximo {max} caracteres.") String resumoProfissional,

                @NotNull(message = "Especialidade é um campo obrigatório") Especialidade especialidade,
                @NotNull(message = "Disponibilidade é um campo obrigatório") Disponibilidade disponibilidade) {

}
