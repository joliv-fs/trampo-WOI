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

    @Setter
    @Column(nullable = false)
    private boolean anuncioAtivo = true;

    // NOVO
    @Column(length = 100)
    private String nomeBusca;

    @Column(length = 55, unique = true)
    private String nomeExibicaoBusca;

    @PrePersist
    @PreUpdate
    private void atualizarCamposBusca() {
        this.nomeBusca = TextoUtil.paraBusca(this.nome);
        this.nomeExibicaoBusca = TextoUtil.paraBusca(this.nomeExibicao);
    }

}
