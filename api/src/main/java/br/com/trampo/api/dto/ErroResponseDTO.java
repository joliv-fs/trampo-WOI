package br.com.trampo.api.dto;

import java.time.LocalDateTime;
import java.util.Map;

public record ErroResponseDTO(LocalDateTime timestamp, int status, String mensagem, String path,
        Map<String, String> campos) {

}
