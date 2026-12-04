import { API_KEY, API_URL, PESQUISAS, FILMES_POR_PESQUISA } from "../configuracoes/api";

const cache = new Map(); // evita repetir requisições (a chave gratuita tem limite diário)

async function requisitar(params) {
  const url = new URL(API_URL);
  url.search = new URLSearchParams({ apikey: API_KEY, ...params }).toString();
  const chave = url.toString();

  if (cache.has(chave)) return cache.get(chave);

  let resposta;
  try {
    resposta = await fetch(url);
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique sua internet.");
  }
  if (!resposta.ok) throw new Error(`A API respondeu com erro (${resposta.status}).`);

  const dados = await resposta.json();

  if (dados.Response === "False") {
    if (/api key/i.test(dados.Error)) {
      throw new Error("Chave da API inválida ou não ativada. Confira o arquivo .env.");
    }
    if (/limit/i.test(dados.Error)) {
      throw new Error("O limite diário de requisições da API foi atingido. Tente amanhã.");
    }
    return dados; // "Movie not found!" e similares são tratados por quem chamou
  }

  cache.set(chave, dados);
  return dados;
}

// Pesquisa por nome (s). Retorna no máximo 10 filmes por página.
export async function buscarFilmes(termo, pagina = 1) {
  const dados = await requisitar({ s: termo, type: "movie", page: pagina });
  if (dados.Response === "False") return { filmes: [], total: 0 };
  return { filmes: dados.Search, total: Number(dados.totalResults) };
}

// Detalhes por IMDb ID (i)
export async function buscarDetalhes(imdbId, plot = "short") {
  const dados = await requisitar({ i: imdbId, plot });
  if (dados.Response === "False") throw new Error("Filme não encontrado.");
  return dados;
}

// Pesquisa + detalhes de cada resultado (para exibir nota e gênero nos cards)
export async function buscarFilmesDetalhados(termo, pagina = 1) {
  const { filmes, total } = await buscarFilmes(termo, pagina);
  const detalhes = await Promise.allSettled(filmes.map((f) => buscarDetalhes(f.imdbID)));
  return {
    total,
    filmes: filmes.map((f, i) => (detalhes[i].status === "fulfilled" ? detalhes[i].value : f)),
  };
}

// Monta o catálogo a partir da lista de pesquisas predefinidas
export async function carregarCatalogo() {
  const buscas = await Promise.allSettled(PESQUISAS.map((termo) => buscarFilmes(termo)));

  const ids = [];
  buscas.forEach((r) => {
    if (r.status !== "fulfilled") return;
    r.value.filmes.slice(0, FILMES_POR_PESQUISA).forEach((f) => {
      if (!ids.includes(f.imdbID)) ids.push(f.imdbID);
    });
  });

  if (ids.length === 0) {
    const falha = buscas.find((r) => r.status === "rejected");
    if (falha) throw falha.reason;
    return [];
  }

  const detalhes = await Promise.allSettled(ids.map((id) => buscarDetalhes(id)));
  return detalhes.filter((r) => r.status === "fulfilled").map((r) => r.value);
}
