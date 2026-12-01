package br.com.trampo.api.exception;

/**
 * Lançada quando o recurso não existe ou, na vitrine, está com o anúncio
 * pausado.
 * Tratada em {@link GlobalExceptionHandler} e devolvida como HTTP 404.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String mensagem) {
        super(mensagem);
    }

}
