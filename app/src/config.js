// Chave que alterna o back-end do app. Todo o resto do código lê só API_URL e api.js, então trocar de json-server para Spring exige mudar apenas esta linha.
// true = json-server (porta 3000) | false = API Spring (porta 8080)
export const USAR_JSON_SERVER = true;

// LEMBRETE: "localhost" é dedicado ao navegador (web) ou emulador.
// No Expo Go em celular físico, use o IP da máquina na rede local.
export const API_URL = USAR_JSON_SERVER
  ? "http://localhost:3000"
  : "http://localhost:8080";
