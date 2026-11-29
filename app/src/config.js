// true = json-server (porta 3000) | false = API Spring (porta 8080)
export const USAR_JSON_SERVER = true;

export const API_URL = USAR_JSON_SERVER
  ? "http://localhost:3000"
  : "http://localhost:8080";
