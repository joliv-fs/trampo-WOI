import React, { createContext, useContext, useState } from "react";

const MeuPerfilContext = createContext(null);

export function MeuPerfilProvider({ children }) {
  // para criar um do zero OU alterar valor de useState para usar um id já existente no db
  const [meuId, setMeuId] = useState(null);

  function salvarId(id) {
    setMeuId(String(id));
  }

  return (
    <MeuPerfilContext.Provider value={{ meuId, salvarId }}>
      {children}
    </MeuPerfilContext.Provider>
  );
}

export function useMeuPerfil() {
  return useContext(MeuPerfilContext);
}
