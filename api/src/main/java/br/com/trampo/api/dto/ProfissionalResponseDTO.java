package br.com.trampo.api.dto;

import br.com.trampo.api.model.Profissional;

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

    public static ProfissionalResponseDTO from(Profissional profissional) {
        return new ProfissionalResponseDTO(profissional.getId(),
                profissional.getNome(),
                profissional.getContato(),
                profissional.getNomeExibicao(),
                profissional.getResumoProfissional(),
                profissional.getEspecialidade(),
                profissional.getEspecialidade().getDescricao(),
                profissional.getDisponibilidade(),
                profissional.getDisponibilidade().getDescricao(),
                profissional.isAnuncioAtivo());
    }
}
