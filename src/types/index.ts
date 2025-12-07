export const Genero = {
  ACAO: "Ação",
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  FICCAO: "Ficção Científica",
  ROMANCE: "Romance",
  ANIMACAO: "Animação",
  AVENTURA: "Aventura"
} as const;

export type Genero = typeof Genero[keyof typeof Genero];

export interface Cinema {
  id: number;
  nome: string;
  endereco: string;
}

export interface Filme {
  id: number;
  titulo: string;
  sinopse: string;
  classificacao: string;
  duracao: number;
  elenco: string;
  genero: Genero;
  dataInicialExibicao: string;
  dataFinalExibicao: string;
}

export interface Sala {
  id: number;
  numero: number;
  capacidade: number;
  poltronas: number[][];
}

export interface Sessao {
  id?: number | string;
  horarioExibicao: string;
  filmeId: number | string;
  salaId: number | string;
}

export interface SessaoDetalhada extends Sessao {
  filme?: Filme;
  sala?: Sala;
}

export interface Ingresso {
  id: number;
  valorInteira: number;
  valorMeia: number;
  tipo: 'inteira' | 'meia';
  sessaoId: number;
}

export interface IngressoDetalhado extends Ingresso {
  sessao?: SessaoDetalhada;
}

export interface LancheCombo {
  id: number;
  nome: string;
  descricao: string;
  valorUnitario: number;
  qtUnidade: number;
  subtotal: number;
}

export interface Pedido {
  id: number;
  qtInteira: number;
  qtMeia: number;
  ingressos: number[];
  lanches: number[];
  valorTotal: number;
}
