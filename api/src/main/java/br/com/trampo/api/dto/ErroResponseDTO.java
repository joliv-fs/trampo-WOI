package br.com.trampo.api.dto;

import java.time.LocalDateTime;
import java.util.Map;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * Formato padrão de todas as respostas de erro da API.
 * O mapa traz mensagens por campo em validações e conflitos; nos demais casos
 * vem vazio.
 */
public record ErroResponseDTO(LocalDateTime timestamp, @Schema(example = "404") int status,
        @Schema(example = "Profissional com ID 99 não encontrado.") String mensagem,
        @Schema(example = "/profissionais/99") String path,
        @Schema(description = "Erros por campo. Preenchido em validações e conflitos; nos demais casos, vazio.") Map<String, String> campos) {

}
