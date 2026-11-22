package br.com.trampo.api.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum Disponibilidade {
    IMEDIATA("Imediata"),
    AGENDAMENTO("Agendamento");

    private final String descricao;

}
