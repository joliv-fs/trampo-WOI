package br.com.trampo.api.util;

import java.text.Normalizer;

/**
 * Utilitários de texto. Classe final com construtor privado: só métodos
 * estáticos, não deve ser instanciada.
 */
public final class TextoUtil {

    private TextoUtil() {
    }

    /**
     * Remove espaços nas pontas e reduz sequências de espaços internos a um só.
     * Aceita null.
     */
    public static String limpar(String valor) {
        if (valor == null)
            return null;
        return valor.trim().replaceAll("\\s+", " ");
    }

    /**
     * Gera a versão de busca do texto: sem acento, sem espaços extras e em
     * minúsculas.
     * Exemplo: " João da Silva " vira "joao da silva". Aceita null.
     */
    public static String paraBusca(String valor) {
        if (valor == null)
            return null;

        // NFD separa a letra do acento (ã vira a + ~); \p{M} remove as marcas de acento
        String semAcento = Normalizer.normalize(valor, Normalizer.Form.NFD).replaceAll("\\p{M}", "");
        return limpar(semAcento).toLowerCase();
    }

}
