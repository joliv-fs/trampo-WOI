package br.com.trampo.api.service;

import br.com.trampo.api.controller.ProfissionalController;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.trampo.api.dto.PageResponse;
import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.exception.ConflictException;
import br.com.trampo.api.exception.RecursoNaoEncontradoException;
import br.com.trampo.api.mappers.ProfissionalMapper;
import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Profissao;
import br.com.trampo.api.model.Profissional;
import br.com.trampo.api.repository.ProfissionalRepository;
import br.com.trampo.api.util.TextoUtil;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProfissionalService {

    private final ProfissionalRepository repository;
    private final ProfissionalMapper mapper;

    // MÉTODOS AUXILIARES
    private String vazioParaNulo(String valor) {
        return (valor == null || valor.isBlank() ? null : TextoUtil.paraBusca(valor));
    }

    private Profissional buscarEntidade(Long id) {
        return repository.findById(id).orElseThrow(() -> new RecursoNaoEncontradoException(
                "Não foi possível encontrar o profissional associado ao ID: " + id));
    }

    // private PageResponse<ProfissionalResponseDTO> listarTodos(String nome, String
    // nomeExibicao, Profissao profissao,
    // Disponibilidade disponibilidade, Pageable pageable, boolean
    // incluirIndisponiveis) {

    // Page<Profissional> pagina = repository.buscarComFiltros(vazioParaNulo(nome),
    // vazioParaNulo(nomeExibicao),
    // profissao, disponibilidade, incluirIndisponiveis, pageable);

    // List<ProfissionalResponseDTO> conteudo =
    // pagina.getContent().stream().map(mapper::toResponse).toList();

    // return PageResponse.de(pagina, conteudo);

    // }

    // CRUD

    @Transactional
    public ProfissionalResponseDTO cadastrarProfissional(ProfissionalRequestDTO dto) {
        if (repository.existsByNomeExibicaoBusca(TextoUtil.paraBusca(dto.nomeExibicao()))) {
            throw new ConflictException("Nome de exibição já está em uso.");
        }

        Profissional novoProfissionalSalvo = repository.save(mapper.toEntity(dto));

        return mapper.toResponse(novoProfissionalSalvo);
    }

    // @Transactional(readOnly = true)
    // public ProfissionalResponseDTO buscarPorId(Long id) {
    // Profissional profissional = buscarEntidade(id);

    // if (profissional.getDisponibilidade() == Disponibilidade.INDISPONIVEL) {
    // throw new RecursoNaoEncontradoException(
    // "Não foi possível encontrar o profissional associado ao ID: " + id);
    // }

    // return mapper.toResponse(profissional);

    // }

    @Transactional
    public ProfissionalResponseDTO atualizarProfissional(Long id, ProfissionalRequestDTO dto) {
        Profissional profissional = buscarEntidade(id);

        if (repository.existsByNomeExibicaoBuscaAndIdNot(TextoUtil.paraBusca(dto.nomeExibicao()), id)) {
            throw new ConflictException("Nome de exibição já está em uso.");
        }

        mapper.copyToEntity(dto, profissional);

        return mapper.toResponse(repository.save(profissional));

    }

    @Transactional
    public void deletarProfissional(Long id) {
        Profissional profissional = buscarEntidade(id);

        repository.delete(profissional);
    }

    @Transactional
    public void alterarDisponibilidade(Long id, Disponibilidade novaDisponibilidade) {
        Profissional profissional = buscarEntidade(id);

        profissional.setDisponibilidade(novaDisponibilidade);
    }

    @Transactional
    public void alterarAnuncioAtivo(Long id, boolean anuncioAtivo) {
        Profissional profissional = buscarEntidade(id);

        profissional.setAnuncioAtivo(anuncioAtivo);
    }

    // MÉTODOS PÚBLICOS (usuário final)

    @Transactional(readOnly = true)
    public PageResponse<ProfissionalResponseDTO> listarProfissionais(String nome, String nomeExibicao,
            Profissao profissao, Disponibilidade disponibilidade, boolean incluirInativos, Pageable pageable) {

        Page<Profissional> pagina = repository.buscarComFiltros(vazioParaNulo(nome), vazioParaNulo(nomeExibicao),
                profissao, disponibilidade, incluirInativos, pageable);

        List<ProfissionalResponseDTO> conteudo = pagina.getContent().stream().map(mapper::toResponse).toList();

        return PageResponse.de(pagina, conteudo);

    }

    @Transactional(readOnly = true)
    public ProfissionalResponseDTO buscarPorId(Long id, boolean incluirInativos) {
        Profissional profissional = buscarEntidade(id);

        if (!incluirInativos && !profissional.isAnuncioAtivo()) {
            throw new RecursoNaoEncontradoException("Não foi possível encontrar o profissional associado ao ID: " + id);

        }
        return mapper.toResponse(profissional);
    }

    // public Page<Profissional> buscarComFiltros(
    // String nome,
    // String nomeExibicao,
    // Profissao profissao,
    // Disponibilidade disponibilidade,
    // Pageable pageable) {
    // return repository.buscarComFiltros(nome, nomeExibicao, profissao,
    // disponibilidade, pageable);
    // }

    // MÉTODOS GESTÃO (painel do profissional e devs)

    // @Transactional(readOnly = true)
    // public PageResponse<ProfissionalResponseDTO> listarParaGestao(String nome,
    // String nomeExibicao, Profissao profissao,
    // Disponibilidade disponibilidade, Pageable pageable) {
    // return listarTodos(nome, nomeExibicao, profissao, disponibilidade, pageable,
    // true);
    // }

    // @Transactional(readOnly = true)
    // public ProfissionalResponseDTO buscarPorIdParaGestao(Long id) {
    // return mapper.toResponse(buscarEntidade(id));
    // }

}
