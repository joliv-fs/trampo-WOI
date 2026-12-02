package br.com.trampo.api.exception;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import br.com.trampo.api.dto.ErroResponseDTO;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import tools.jackson.databind.exc.InvalidFormatException;

/**
 * Centraliza o tratamento de erros e converte exceções em
 * {@link ErroResponseDTO}.
 * Evita try/catch nos controllers e garante respostas consistentes.
 */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    // ResourceNotFoundException
    /**
     * Lançada quando o recurso não existe (ou está pausado na vitrine). Resulta em
     * HTTP 404.
     */
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErroResponseDTO> tratarNaoEncontrado(ResourceNotFoundException ex,
            HttpServletRequest request) {

        return montar(HttpStatus.NOT_FOUND, ex.getMessage(), Map.of(), request);

    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErroResponseDTO> tratarValidacao(MethodArgumentNotValidException ex,
            HttpServletRequest request) {
        Map<String, String> campos = new LinkedHashMap<>();

        for (FieldError erroCampo : ex.getBindingResult().getFieldErrors()) {
            // Une mensagens quando um mesmo campo falha em mais de uma validação
            campos.merge(erroCampo.getField(), erroCampo.getDefaultMessage(), (a, b) -> a + " " + b);
        }

        return montar(HttpStatus.BAD_REQUEST, "Existem campos inválidos na requisição.", campos, request);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErroResponseDTO> tratarJsonInvalido(HttpMessageNotReadableException ex,
            HttpServletRequest request) {
        // Enum inválido no corpo JSON: informa o campo e lista os valores aceitos
        if (ex.getCause() instanceof InvalidFormatException ife
                && ife.getTargetType() != null
                && ife.getTargetType().isEnum()) {

            String campo = ife.getPath().stream()
                    .map(ref -> ref.getPropertyName())
                    .collect(Collectors.joining("."));

            String aceitos = Arrays.stream(ife.getTargetType().getEnumConstants())
                    .map(Object::toString)
                    .collect(Collectors.joining(", "));

            return montar(HttpStatus.BAD_REQUEST, "Existem campos inválidos na requisição.",
                    Map.of(campo, "Valor '" + ife.getValue() + "' inválido. Valores aceitos: " + aceitos + "."),
                    request);
        }
        return montar(HttpStatus.BAD_REQUEST,
                "O corpo da requisição está ausente ou não é um JSON válido.", Map.of(), request);
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ErroResponseDTO> tratarTipoInvalido(MethodArgumentTypeMismatchException ex,
            HttpServletRequest request) {
        String mensagem = "Valor '" + ex.getValue() + "' inválido para o parâmetro '" + ex.getName() + "'.";
        Class<?> tipo = ex.getRequiredType();
        if (tipo != null && tipo.isEnum()) {
            mensagem += " Valores aceitos: " + Arrays.stream(tipo.getEnumConstants())
                    .map(Object::toString)
                    .collect(Collectors.joining(", ")) + ".";
        }
        return montar(HttpStatus.BAD_REQUEST, mensagem, Map.of(ex.getName(), mensagem), request);
    }

    @ExceptionHandler(MissingServletRequestParameterException.class)
    public ResponseEntity<ErroResponseDTO> tratarParametroAusente(MissingServletRequestParameterException ex,
            HttpServletRequest request) {
        String mensagem = "O parâmetro '" + ex.getParameterName() + "' é obrigatório.";
        return montar(HttpStatus.BAD_REQUEST, mensagem, Map.of(ex.getParameterName(), mensagem), request);
    }

    // RequisicaoInvalidaException
    /**
     * Lançada por regras de entrada que a Bean Validation não cobre (ex.: campo de
     * ordenação inválido). Resulta em HTTP 400.
     */
    @ExceptionHandler(RequisicaoInvalidaException.class)
    public ResponseEntity<ErroResponseDTO> tratarRequisicaoInvalida(RequisicaoInvalidaException ex,
            HttpServletRequest request) {
        return montar(HttpStatus.BAD_REQUEST, ex.getMessage(), Map.of(), request);
    }

    // ConflictException
    /**
     * Lançada em conflito de regra de negócio, como nome profissional duplicado.
     * Resulta em HTTP 409.
     */
    @ExceptionHandler(ConflictException.class)
    public ResponseEntity<ErroResponseDTO> tratarConflito(ConflictException ex, HttpServletRequest request) {
        Map<String, String> campos = ex.getCampo() == null ? Map.of() : Map.of(ex.getCampo(), ex.getMessage());

        return montar(HttpStatus.CONFLICT, ex.getMessage(), campos, request);
    }

    // Rede de segurança para violações de banco (ex.: unique constraint) que
    // escaparam da checagem do service
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErroResponseDTO> tratarIntegridade(DataIntegrityViolationException ex,
            HttpServletRequest request) {
        log.warn("Violação de integridade: {}", ex.getMostSpecificCause().getMessage());
        return montar(HttpStatus.CONFLICT,
                "Os dados enviados violam uma regra de integridade (por exemplo, nome profissional já em uso).",
                Map.of(), request);
    }

    // Fallback: registra o stack trace no log, mas devolve mensagem genérica (sem
    // vazar detalhes internos)
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErroResponseDTO> tratarGenerico(Exception ex, HttpServletRequest request) {
        log.error("Erro inesperado em {}", request.getRequestURI(), ex);
        return montar(HttpStatus.INTERNAL_SERVER_ERROR,
                "Erro interno do servidor. Tente novamente mais tarde.", Map.of(), request);
    }

    private ResponseEntity<ErroResponseDTO> montar(HttpStatus status, String mensagem,
            Map<String, String> campos, HttpServletRequest request) {
        ErroResponseDTO corpo = new ErroResponseDTO(LocalDateTime.now(), status.value(), mensagem,
                request.getRequestURI(), campos);
        return ResponseEntity.status(status).body(corpo);
    }

}
