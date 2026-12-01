/**
 * Guarda no aparelho o ID do anúncio do próprio profissional ("meu perfil"),
 * já que o app não tem login. O valor persiste entre aberturas do app via AsyncStorage.
 * Expõe: meuId (null = ainda não cadastrou), salvarId e limparId.
 */

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";

const CHAVE = "meuProfissionalId"; // Chave de armazenamento local; mudar este texto faz o app "esquecer" o perfil salvo
const MeuPerfilContext = createContext(null);

export function MeuPerfilProvider({ children }) {
  const [meuId, setMeuId] = useState(null); // DEV: para criar um do zero OU alterar valor de useState para usar um id já existente no db
  const [carregandoId, setCarregandoId] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(CHAVE)
      .then((valor) => {
        if (valor) setMeuId(valor);
      })
      .finally(() => setCarregandoId(false));
  }, []);

  // String(id): o json-server pode devolver id numérico, a API Spring devolve número; padroniza como texto
  async function salvarId(id) {
    setMeuId(String(id));
    await AsyncStorage.setItem(CHAVE, String(id));
  }

  // Enquanto lê o AsyncStorage, o provider não renderiza nada. Assim nenhuma tela aparece com meuId nulo por engano antes de o valor salvo ser recuperado.
  async function limparId() {
    setMeuId(null);
    await AsyncStorage.removeItem(CHAVE);
  }

  if (carregandoId) return null;

  return (
    <MeuPerfilContext.Provider value={{ meuId, salvarId, limparId }}>
      {children}
    </MeuPerfilContext.Provider>
  );
}

/** Acesso ao contexto. Só funciona dentro de <MeuPerfilProvider>; fora dele devolve null. */
export function useMeuPerfil() {
  return useContext(MeuPerfilContext);
}
