/** Remove tudo que não for dígito. Usado para deixar o contato só com DDD + número. */
export const somenteDigitos = (texto) => texto.replace(/\D/g, "");
