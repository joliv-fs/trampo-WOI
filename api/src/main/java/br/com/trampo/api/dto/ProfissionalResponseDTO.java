package br.com.trampo.api.dto;

import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;

public record ProfissionalResponseDTO(Long id,
        String nome,
        String contato,
        String nomeExibicao,
        String resumoProfissional,
        Especialidade especialidade,
        String especialidadeDescricao,
        Disponibilidade disponibilidade,
        String disponibilidadeDescricao,
        boolean anuncioAtivo) {

}
