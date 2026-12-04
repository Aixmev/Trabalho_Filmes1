import { GENEROS_PT } from "../configuracoes/api";

// A OMDb devolve "N/A" quando uma informação não existe
export const temValor = (valor) => Boolean(valor) && valor !== "N/A";

// Transforma "Action, Drama" em ["Action", "Drama"]
export function paraLista(texto) {
  return temValor(texto) ? texto.split(",").map((item) => item.trim()) : [];
}

export const traduzirGenero = (genero) => GENEROS_PT[genero] || genero;

// Pede ao servidor de imagens uma versão maior do pôster
export function posterGrande(url, largura = 700) {
  return temValor(url) ? url.replace(/SX\d+/, `SX${largura}`) : null;
}
