package br.com.trampo.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
import br.com.trampo.api.model.Profissional;

/**
 * Acesso aos dados de {@link Profissional}.
 */
public interface ProfissionalRepository extends JpaRepository<Profissional, Long> {

        // Usado no cadastro: verifica se o nome (já normalizado) está em uso
        boolean existsByNomeExibicaoBusca(String nomeExibicaoBusca);

        // Usado na atualização: ignora o próprio registro, para permitir salvar sem
        // mudar o nome
        boolean existsByNomeExibicaoBuscaAndIdNot(String nomeExibicaoBusca, Long id);

        /**
         * Busca paginada com filtros opcionais e combináveis (parâmetro null = filtro
         * ignorado).
         * Os textos de nome devem chegar já normalizados (ver TextoUtil.paraBusca).
         *
         * @param incluirInativos true na gestão (traz anúncios pausados); false na
         *                        vitrine
         */
        @Query(value = """
                        SELECT p FROM Profissional p
                        WHERE (:nome IS NULL OR p.nomeBusca LIKE CONCAT('%', :nome, '%'))
                        AND (:nomeExibicao IS NULL OR p.nomeExibicaoBusca LIKE CONCAT('%', :nomeExibicao, '%'))
                        AND (:especialidade IS NULL OR p.especialidade = :especialidade)
                        AND (:incluirInativos = true OR p.anuncioAtivo = true)
                        AND (:disponibilidade IS NULL OR p.disponibilidade  = :disponibilidade)
                        """)
        Page<Profissional> buscarComFiltros(
                        @Param("nome") String nome,
                        @Param("nomeExibicao") String nomeExibicao,
                        @Param("especialidade") Especialidade especialidade,
                        @Param("disponibilidade") Disponibilidade disponibilidade,
                        @Param("incluirInativos") boolean incluirInativos,
                        Pageable pageable);

}
