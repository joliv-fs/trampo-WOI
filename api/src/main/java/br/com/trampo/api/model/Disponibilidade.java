package br.com.trampo.api.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum Disponibilidade {
    IMEDIATA("Atendimento imediato"),
    AGENDAMENTO("Atendimento por agendamento");

    private final String descricao;

}
