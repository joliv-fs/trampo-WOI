package br.com.trampo.api.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * Forma de atendimento do profissional.
 * O nome da constante é o valor aceito e salvo; {@code descricao} é o texto
 * exibido ao usuário.
 */
@Getter
@AllArgsConstructor
public enum Disponibilidade {
    IMEDIATA("Atendimento imediato"),
    AGENDAMENTO("Atendimento por agendamento");

    private final String descricao;

}
