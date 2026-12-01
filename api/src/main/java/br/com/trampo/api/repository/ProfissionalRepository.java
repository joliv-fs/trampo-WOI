package br.com.trampo.api.repository;

// import java.util.List;
// import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import br.com.trampo.api.model.Disponibilidade;
// import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
import br.com.trampo.api.model.Profissional;

public interface ProfissionalRepository extends JpaRepository<Profissional, Long> {

        boolean existsByNomeExibicaoBusca(String nomeExibicaoBusca);

        boolean existsByNomeExibicaoBuscaAndIdNot(String nomeExibicaoBusca, Long id);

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

        // VERSÕES ANTIGAS
        // List<Profissional> findByEspecialidade(Especialidade especialidade);
        // Page<Profissional> findByEspecialidade(Especialidade especialidade, Pageable
        // pageable);

        // List<Profissional> findByDisponibilidade(Disponibilidade disponibilidade);
        // Page<Profissional> findByDisponibilidade(Disponibilidade disponibilidade,
        // Pageable pageable);

        // List<Profissional> findByEspecialidadeAndDisponibilidade(Especialidade
        // especialidade,
        // Disponibilidade disponibilidade);
        // Page<Profissional> findByEspecialidadeAndDisponibilidade(Especialidade
        // especialidade,
        // Disponibilidade disponibilidade, Pageable pageable);

        // Optional<Profissional> findByNomeExibicao(String nomeExibicao);

}
