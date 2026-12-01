package br.com.trampo.api.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * Áreas de atuação disponíveis para o anúncio.
 * O nome da constante é salvo no banco como texto (EnumType.STRING): renomear
 * uma constante
 * exige migrar os dados existentes. {@code descricao} é o texto exibido ao
 * usuário.
 */
@Getter
@AllArgsConstructor
public enum Especialidade {
    AR_CONDICIONADO("Técnico de Ar-Condicionado"),
    AUTOMACAO_RESIDENCIAL("Automação Residencial"),
    CARPINTEIRO("Carpinteiro"),
    DESENTUPIDOR("Desentupidor"),
    DRYWALL("Drywall"),
    ELETRICISTA("Eletricista"),
    ENCANADOR("Encanador"),
    GESSEIRO("Gesseiro"),
    INSTALADOR("Instalador"),
    INSTALADOR_ELETRICO("Instalador Elétrico"),
    INSTALADOR_HIDRAULICO("Instalador Hidráulico"),
    JARDINEIRO("Jardineiro"),
    MANUTENCAO_RESIDENCIAL("Manutenção Residencial"),
    MONTADOR_DE_MOVEIS("Montador de Móveis"),
    PEDREIRO("Pedreiro"),
    PINTOR("Pintor"),
    PISOS_E_REVESTIMENTOS("Pisos e Revestimentos"),
    REFRIGERACAO("Refrigeração"),
    REPAROS_EM_GERAL("Reparos em Geral"),
    SERRALHEIRO("Serralheiro"),
    OUTROS("Outros");

    private final String descricao;

}
