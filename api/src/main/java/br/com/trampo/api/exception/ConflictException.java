package br.com.trampo.api.exception;

public class ConflictException extends RuntimeException {
    private final String campo;

    public ConflictException(String mensagem) {
        this(mensagem, null);
    }

    public ConflictException(String mensagem, String campo) {
        super(mensagem);
        this.campo = campo;
    }

    public String getCampo() {
        return campo;
    }

}
