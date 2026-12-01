package br.com.trampo.api.model;

import br.com.trampo.api.util.TextoUtil;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Anúncio de um profissional autônomo, exibido na vitrine.
 * Guarda dados privados (nome completo) e públicos (nome de exibição, contato,
 * resumo).
 */
@Entity
@Table(name = "profissionais")
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class Profissional {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Setter
    @Column(nullable = false, length = 100)
    private String nome;

    @Setter
    @Column(nullable = false, length = 15)
    private String contato;

    // Nome de exibição único: a unicidade é garantida pela versão normalizada,
    // nomeExibicaoBusca
    @Setter
    @Column(nullable = false, length = 55)
    private String nomeExibicao;

    @Setter
    @Column(nullable = false, length = 254)
    private String resumoProfissional;

    @Setter
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Especialidade especialidade;

    @Setter
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Disponibilidade disponibilidade;

    // true = visível na vitrine; false = pausado. Novos anúncios começam ativos.
    @Setter
    @Column(nullable = false)
    private boolean anuncioAtivo = true;

    // Campos de busca: versões sem acento e em minúsculas, usadas em filtros e
    // ordenação.
    // Sem @Setter de propósito: são recalculados automaticamente por
    // atualizarCamposBusca().
    @Column(length = 100)
    private String nomeBusca;

    // unique = true: impede dois anúncios com o mesmo nome, mesmo que difiram só em
    // acento ou maiúscula
    @Column(length = 55, unique = true)
    private String nomeExibicaoBusca;

    // Executa antes de inserir e antes de atualizar, mantendo os campos de busca
    // sempre sincronizados
    @PrePersist
    @PreUpdate
    private void atualizarCamposBusca() {
        this.nomeBusca = TextoUtil.paraBusca(this.nome);
        this.nomeExibicaoBusca = TextoUtil.paraBusca(this.nomeExibicao);
    }

}
