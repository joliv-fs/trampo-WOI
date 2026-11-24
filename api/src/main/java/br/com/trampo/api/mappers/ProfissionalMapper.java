package br.com.trampo.api.mappers;

import org.springframework.stereotype.Component;

import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.model.Profissional;
import br.com.trampo.api.util.TextoUtil;

@Component
public class ProfissionalMapper {

    private String limparContato(String contato) {
        return contato == null ? null : contato.replaceAll("\\D", "");
    }

    public Profissional toEntity(ProfissionalRequestDTO dto) {
        if (dto == null)
            return null;

        Profissional profissional = new Profissional();

        profissional.setNome(TextoUtil.limpar(dto.nome()));
        profissional.setContato(limparContato(dto.contato()));
        profissional.setNomeExibicao(TextoUtil.limpar(dto.nomeExibicao()));
        profissional.setResumoProfissional(TextoUtil.limpar(dto.resumoProfissional()));
        profissional.setEspecialidade(dto.especialidade());
        profissional.setDisponibilidade(dto.disponibilidade());
        return profissional;
    }

    public ProfissionalResponseDTO toResponse(Profissional profissional) {
        if (profissional == null)
            return null;

        String especialidadeDescricao = profissional.getEspecialidade() != null
                ? profissional.getEspecialidade().getDescricao()
                : null;
        String disponibilidadeDescricao = profissional.getDisponibilidade() != null
                ? profissional.getDisponibilidade().getDescricao()
                : null;

        return new ProfissionalResponseDTO(
                profissional.getId(),
                profissional.getNome(),
                profissional.getContato(),
                profissional.getNomeExibicao(),
                profissional.getResumoProfissional(),
                profissional.getEspecialidade(),
                especialidadeDescricao,
                profissional.getDisponibilidade(),
                disponibilidadeDescricao,
                profissional.isAnuncioAtivo());
    }

    public void copyToEntity(ProfissionalRequestDTO dto, Profissional profissional) {
        if (dto == null || profissional == null)
            return;

        if (dto.nome() != null && !dto.nome().isBlank()) {
            profissional.setNome(TextoUtil.limpar(dto.nome()));
        }
        if (dto.contato() != null && !dto.contato().isBlank()) {
            profissional.setContato(limparContato(dto.contato()));
        }
        if (dto.nomeExibicao() != null && !dto.nomeExibicao().isBlank()) {
            profissional.setNomeExibicao(TextoUtil.limpar(dto.nomeExibicao()));
        }
        if (dto.resumoProfissional() != null && !dto.resumoProfissional().isBlank()) {
            profissional.setResumoProfissional(TextoUtil.limpar(dto.resumoProfissional()));
        }
        if (dto.especialidade() != null) {
            profissional.setEspecialidade(dto.especialidade());
        }
        if (dto.disponibilidade() != null) {
            profissional.setDisponibilidade(dto.disponibilidade());
        }

    }

}
