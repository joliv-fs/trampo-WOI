package br.com.trampo.api.exception;

/**
 * Lançada quando a operação conflita com uma regra de negócio (ex.: nome
 * profissional já em uso).
 * Tratada em {@link GlobalExceptionHandler} e devolvida como HTTP 409.
 */
public class ConflictException extends RuntimeException {
    // Campo ao qual o erro se refere; opcional (null = erro sem campo específico)
    private final String campo;

    // Atalho para conflitos que não estão ligados a um campo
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
