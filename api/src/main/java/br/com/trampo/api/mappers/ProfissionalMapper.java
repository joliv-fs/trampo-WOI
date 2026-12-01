package br.com.trampo.api.mappers;

import org.springframework.stereotype.Component;

import br.com.trampo.api.dto.ProfissionalPublicResponseDTO;
import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.model.Profissional;
import br.com.trampo.api.util.TextoUtil;

@Component
public class ProfissionalMapper {

    public Profissional toEntity(ProfissionalRequestDTO dto) {
        Profissional profissional = new Profissional();
        copyToEntity(dto, profissional);
        return profissional;
    }

    public ProfissionalResponseDTO toResponse(Profissional profissional) {
        return new ProfissionalResponseDTO(
                profissional.getId(),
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

    public void copyToEntity(ProfissionalRequestDTO dto, Profissional profissional) {
        profissional.setNome(TextoUtil.limpar(dto.nome()));
        profissional.setContato(dto.contato());
        profissional.setNomeExibicao(TextoUtil.limpar(dto.nomeExibicao()));
        profissional.setResumoProfissional(TextoUtil.limpar(dto.resumoProfissional()));
        profissional.setEspecialidade(dto.especialidade());
        profissional.setDisponibilidade(dto.disponibilidade());
    }

    public ProfissionalPublicResponseDTO toPublicResponse(Profissional profissional) {
        return new ProfissionalPublicResponseDTO(
                profissional.getId(),
                profissional.getContato(),
                profissional.getNomeExibicao(),
                profissional.getResumoProfissional(),
                profissional.getEspecialidade(),
                profissional.getEspecialidade().getDescricao(),
                profissional.getDisponibilidade(),
                profissional.getDisponibilidade().getDescricao());
    }

}
