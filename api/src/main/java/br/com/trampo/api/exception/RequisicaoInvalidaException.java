package br.com.trampo.api.exception;

/**
 * Lançada por regras de entrada que a Bean Validation não cobre (ex.: campo de
 * ordenação inválido).
 * Tratada em {@link GlobalExceptionHandler} e devolvida como HTTP 400.
 */
public class RequisicaoInvalidaException extends RuntimeException {
    public RequisicaoInvalidaException(String mensagem) {
        super(mensagem);
    }

}
