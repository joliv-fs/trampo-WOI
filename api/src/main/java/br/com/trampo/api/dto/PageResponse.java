package br.com.trampo.api.dto;

import java.util.List;

import org.springframework.data.domain.Page;

/**
 * Envelope de paginação com nomes em português, desacoplando a API do formato
 * interno do Spring Data.
 * Página começa em 0.
 */
public record PageResponse<T>(
        List<T> conteudo,
        int pagina,
        int tamanho,
        long totalElementos,
        int totalPaginas,
        boolean primeira,
        boolean ultima) {

    /** Converte um Page do Spring já com os itens mapeados para DTO. */
    public static <E, T> PageResponse<T> de(Page<E> pagina, List<T> conteudo) {
        return new PageResponse<>(
                conteudo,
                pagina.getNumber(),
                pagina.getSize(),
                pagina.getTotalElements(),
                pagina.getTotalPages(),
                pagina.isFirst(),
                pagina.isLast());
    }
}
