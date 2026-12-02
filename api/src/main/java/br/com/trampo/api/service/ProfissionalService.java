package br.com.trampo.api.service;

import java.util.Set;
import java.util.TreeSet;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.trampo.api.dto.PageResponse;
import br.com.trampo.api.dto.ProfissionalPublicResponseDTO;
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

/**
 * Regras de negócio dos profissionais: cadastro, edição, exclusão, pausa e
 * consultas.
 * Dividido em dois grupos de consulta: vitrine (só anúncios ativos, dados
 * públicos)
 * e gestão (todos os anúncios, dados privados).
 */
@Service
@RequiredArgsConstructor
public class ProfissionalService {

    // Lista fechada de campos permitidos em sort. Impede ordenar por atributos que
    // não devem ser expostos ou que não existem (o que geraria erro 500 no banco).
    private static final Set<String> CAMPOS_ORDENAVEIS = Set.of("id", "nomeExibicao", "nomeExibicaoBusca",
            "especialidade",
            "disponibilidade");

    private final ProfissionalRepository repository;
    private final ProfissionalMapper mapper;

    // MÉTODOS AUXILIARES

    // Converte texto vazio em null (filtro ignorado na consulta) e normaliza o
    // restante para busca
    private String vazioParaNulo(String valor) {
        return (valor == null || valor.isBlank() ? null : TextoUtil.paraBusca(valor));
    }

    // Mensagem compartilhada entre buscarEntidade e buscarPorId (vitrine) para que
    // um anúncio pausado seja indistinguível de um ID inexistente
    private String mensagemNaoEncontrada(Long id) {
        return "Profissional com ID " + id + " não encontrado.";
    }

    // Busca a entidade ou lança ResourceNotFoundException (404). Não considera
    // anuncioAtivo.
    private Profissional buscarEntidade(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException(mensagemNaoEncontrada(id)));
    }

    // Fábrica do erro 409, reaproveitada no cadastro e na atualização
    private ConflictException conflitoNomeExibicao() {
        return new ConflictException("Nome profissional já está em uso.", "nomeExibicao");
    }

    // Rejeita campos de ordenação fora da lista permitida, com resposta 400 clara
    private void validarOrdenacao(Pageable pageable) {
        pageable.getSort().forEach(ordem -> {
            if (!CAMPOS_ORDENAVEIS.contains(ordem.getProperty())) {
                throw new RequisicaoInvalidaException("Campo de ordenação inválido: '" + ordem.getProperty()
                        + "'. Campos aceitos: " + String.join(", ", new TreeSet<>(CAMPOS_ORDENAVEIS)) + ".");
            }
        });
    }

    // Ponto único de consulta paginada: valida a ordenação, normaliza os filtros de
    // texto
    // e delega ao repository. incluirInativos diferencia gestão (true) de vitrine
    // (false).
    private Page<Profissional> buscarPagina(String nome, String nomeExibicao, Especialidade especialidade,
            Disponibilidade disponibilidade, boolean incluirInativos, Pageable pageable) {
        validarOrdenacao(pageable);
        return repository.buscarComFiltros(vazioParaNulo(nome), vazioParaNulo(nomeExibicao), especialidade,
                disponibilidade, incluirInativos, pageable);
    }

    // Create Read Update Delete

    // Checagem prévia da unicidade para devolver um 409 amigável. Em caso de duas
    // requisições simultâneas, a constraint unique do banco é a garantia final
    // (tratada em GlobalExceptionHandler.tratarIntegridade).
    @Transactional
    public ProfissionalResponseDTO cadastrarProfissional(ProfissionalRequestDTO dto) {
        if (repository.existsByNomeExibicaoBusca(TextoUtil.paraBusca(dto.nomeExibicao()))) {
            throw conflitoNomeExibicao();
        }

        return mapper.toResponse(repository.save(mapper.toEntity(dto)));
    }

    // Usa ...AndIdNot para permitir salvar o próprio anúncio sem alterar o nome de
    // exibição
    @Transactional
    public ProfissionalResponseDTO atualizarProfissional(Long id, ProfissionalRequestDTO dto) {
        Profissional profissional = buscarEntidade(id);

        if (repository.existsByNomeExibicaoBuscaAndIdNot(TextoUtil.paraBusca(dto.nomeExibicao()), id)) {
            throw conflitoNomeExibicao();
        }

        mapper.copyToEntity(dto, profissional);

        return mapper.toResponse(repository.save(profissional));
    }

    @Transactional
    public void deletarProfissional(Long id) {
        repository.delete(buscarEntidade(id));
    }

    // Sem save(): dentro de @Transactional, a entidade já é monitorada e a
    // alteração
    // é gravada automaticamente ao final do método (dirty checking)
    @Transactional
    public void alterarDisponibilidade(Long id, Disponibilidade novaDisponibilidade) {
        buscarEntidade(id).setDisponibilidade(novaDisponibilidade);
    }

    // Idem: gravado por dirty checking, sem save()
    @Transactional
    public void alterarAnuncioAtivo(Long id, boolean anuncioAtivo) {
        buscarEntidade(id).setAnuncioAtivo(anuncioAtivo);
    }

    // MÉTODOS PÚBLICOS (vitrine)

    // Vitrine: nunca filtra por nome completo (dado privado) e exclui anúncios
    // pausados
    @Transactional(readOnly = true)
    public PageResponse<ProfissionalPublicResponseDTO> listarProfissionais(String nomeExibicao,
            Especialidade especialidade, Disponibilidade disponibilidade, Pageable pageable) {

        Page<Profissional> pagina = buscarPagina(null, nomeExibicao, especialidade, disponibilidade, false, pageable);

        return PageResponse.de(pagina, pagina.getContent().stream().map(mapper::toPublicResponse).toList());
    }

    // Anúncio pausado responde 404, como se não existisse (ver
    // mensagemNaoEncontrada)
    @Transactional(readOnly = true)
    public ProfissionalPublicResponseDTO buscarPorId(Long id) {
        Profissional profissional = buscarEntidade(id);

        if (!profissional.isAnuncioAtivo()) {
            throw new ResourceNotFoundException(mensagemNaoEncontrada(id));

        }
        return mapper.toPublicResponse(profissional);
    }

    // MÉTODOS GESTÃO

    // Gestão: aceita filtro por nome completo e inclui anúncios pausados
    @Transactional(readOnly = true)
    public PageResponse<ProfissionalResponseDTO> listarGestao(String nome, String nomeExibicao,
            Especialidade especialidade, Disponibilidade disponibilidade, Pageable pageable) {

        Page<Profissional> pagina = buscarPagina(nome, nomeExibicao, especialidade, disponibilidade, true, pageable);

        return PageResponse.de(pagina, pagina.getContent().stream().map(mapper::toResponse).toList());
    }

    @Transactional(readOnly = true)
    public ProfissionalResponseDTO buscarPorIdGestao(Long id) {
        return mapper.toResponse(buscarEntidade(id));
    }

}
