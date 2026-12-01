package br.com.trampo.api.util;

import java.text.Normalizer;

public final class TextoUtil {

    private TextoUtil() {
    }

    public static String limpar(String valor) {
        if (valor == null)
            return null;
        return valor.trim().replaceAll("\\s+", " ");
    }

    public static String paraBusca(String valor) {
        if (valor == null)
            return null;

        String semAcento = Normalizer.normalize(valor, Normalizer.Form.NFD).replaceAll("\\p{M}", "");
        return limpar(semAcento).toLowerCase();
    }

}
