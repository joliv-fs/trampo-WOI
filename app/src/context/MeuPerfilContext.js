import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE = "meuProfissionalId";
const MeuPerfilContext = createContext(null);

export function MeuPerfilProvider({ children }) {
  // para criar um do zero OU alterar valor de useState para usar um id já existente no db
  const [meuId, setMeuId] = useState(null);
  const [carregandoId, setCarregandoId] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(CHAVE)
      .then((valor) => {
        if (valor) setMeuId(valor);
      })
      .finally(() => setCarregandoId(false));
  }, []);

  async function salvarId(id) {
    setMeuId(String(id));
    await AsyncStorage.setItem(CHAVE, String(id));
  }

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

export function useMeuPerfil() {
  return useContext(MeuPerfilContext);
}
