package br.com.trampo.api.service;

import java.util.List;
import java.util.Set;
import java.util.TreeSet;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.trampo.api.dto.PageResponse;
import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.exception.ConflictException;
import br.com.trampo.api.exception.RequisicaoInvalidaException;
import br.com.trampo.api.exception.ResourceNotFoundException;
import br.com.trampo.api.mappers.ProfissionalMapper;
import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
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
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException(
                "Não foi possível encontrar o profissional associado ao ID: " + id));
    }

    private String mensagemNaoEncontrada(Long id) {
        return "Profissional com ID " + id + " não encontrado.";
    }

    private static final Set<String> CAMPOS_ORDENAVEIS = Set.of("id", "nomeExibicao", "especialidade",
            "disponibilidade");

    private void validarOrdenacao(Pageable pageable) {
        pageable.getSort().forEach(ordem -> {
            if (!CAMPOS_ORDENAVEIS.contains(ordem.getProperty())) {
                throw new RequisicaoInvalidaException("Campo de ordenação inválido: '" + ordem.getProperty()
                        + "Campos aceitos: " + String.join(", ", new TreeSet<>(CAMPOS_ORDENAVEIS)) + ".");
            }
        });
    }

    private ConflictException conflitoNomeExibicao() {
        return new ConflictException("Nome profissional já está em uso.", "nomeExibicao");
    }

    // CRUD

    @Transactional
    public ProfissionalResponseDTO cadastrarProfissional(ProfissionalRequestDTO dto) {
        if (repository.existsByNomeExibicaoBusca(TextoUtil.paraBusca(dto.nomeExibicao()))) {
            throw conflitoNomeExibicao();
        }

        Profissional novoProfissionalSalvo = repository.save(mapper.toEntity(dto));

        return mapper.toResponse(novoProfissionalSalvo);
    }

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
        repository.delete(buscarEntidade(id));
    }

    @Transactional
    public void alterarDisponibilidade(Long id, Disponibilidade novaDisponibilidade) {
        buscarEntidade(id).setDisponibilidade(novaDisponibilidade);
    }

    @Transactional
    public void alterarAnuncioAtivo(Long id, boolean anuncioAtivo) {
        buscarEntidade(id).setAnuncioAtivo(anuncioAtivo);
    }

    // MÉTODOS PÚBLICOS (usuário final)

    @Transactional(readOnly = true)
    public PageResponse<ProfissionalResponseDTO> listarProfissionais(String nome, String nomeExibicao,
            Especialidade especialidade, Disponibilidade disponibilidade, boolean incluirInativos, Pageable pageable) {

        validarOrdenacao(pageable);

        Page<Profissional> pagina = repository.buscarComFiltros(vazioParaNulo(nome), vazioParaNulo(nomeExibicao),
                especialidade, disponibilidade, incluirInativos, pageable);

        List<ProfissionalResponseDTO> conteudo = pagina.getContent().stream().map(mapper::toResponse).toList();

        return PageResponse.de(pagina, conteudo);

    }

    @Transactional(readOnly = true)
    public ProfissionalResponseDTO buscarPorId(Long id, boolean incluirInativos) {
        Profissional profissional = buscarEntidade(id);

        if (!incluirInativos && !profissional.isAnuncioAtivo()) {
            throw new ResourceNotFoundException(mensagemNaoEncontrada(id));

        }
        return mapper.toResponse(profissional);
    }

}
