package br.com.trampo.api.mappers;

import org.springframework.stereotype.Component;

import br.com.trampo.api.dto.ProfissionalPublicResponseDTO;
import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.model.Profissional;
import br.com.trampo.api.util.TextoUtil;

/**
 * Converte entre a entidade {@link Profissional} e os DTOs.
 * Concentra a conversão num só lugar para que controllers e service não
 * conheçam os detalhes.
 */
@Component
public class ProfissionalMapper {

    /**
     * Cria uma nova entidade a partir do cadastro. O anúncio já nasce ativo (valor
     * padrão da entidade).
     */
    public Profissional toEntity(ProfissionalRequestDTO dto) {
        Profissional profissional = new Profissional();
        copyToEntity(dto, profissional);
        return profissional;
    }

    /** Visão completa, com dados privados. Usada no cadastro e na gestão. */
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

    /**
     * Aplica os dados do DTO a uma entidade existente (usado no cadastro e no PUT).
     * Textos passam por {@link TextoUtil#limpar}; os campos de busca não são
     * tocados aqui,
     * pois a própria entidade os recalcula ao salvar.
     */
    public void copyToEntity(ProfissionalRequestDTO dto, Profissional profissional) {
        profissional.setNome(TextoUtil.limpar(dto.nome()));
        profissional.setContato(dto.contato());
        profissional.setNomeExibicao(TextoUtil.limpar(dto.nomeExibicao()));
        profissional.setResumoProfissional(TextoUtil.limpar(dto.resumoProfissional()));
        profissional.setEspecialidade(dto.especialidade());
        profissional.setDisponibilidade(dto.disponibilidade());
    }

    /**
     * Visão pública, sem nome completo e sem status do anúncio. Usada na vitrine.
     */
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
