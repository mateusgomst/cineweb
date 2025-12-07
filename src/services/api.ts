import type { Filme, Sala, Sessao, Ingresso, SessaoDetalhada } from '../types';

const API_URL = 'http://localhost:3000';

// Filmes
export const getFilmes = async (): Promise<Filme[]> => {
  const response = await fetch(`${API_URL}/filmes`);
  return response.json();
};

export const getFilme = async (id: number): Promise<Filme> => {
  const response = await fetch(`${API_URL}/filmes/${id}`);
  return response.json();
};

export const createFilme = async (filme: Omit<Filme, 'id'>): Promise<Filme> => {
  const response = await fetch(`${API_URL}/filmes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(filme)
  });
  return response.json();
};

export const deleteFilme = async (id: number | string): Promise<void> => {
  await fetch(`${API_URL}/filmes/${id}`, { method: 'DELETE' });
};

// Salas
export const getSalas = async (): Promise<Sala[]> => {
  const response = await fetch(`${API_URL}/salas`);
  return response.json();
};

export const getSala = async (id: number): Promise<Sala> => {
  const response = await fetch(`${API_URL}/salas/${id}`);
  return response.json();
};

export const createSala = async (sala: Omit<Sala, 'id'>): Promise<Sala> => {
  const response = await fetch(`${API_URL}/salas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sala)
  });
  return response.json();
};

export const deleteSala = async (id: number | string): Promise<void> => {
  await fetch(`${API_URL}/salas/${id}`, { method: 'DELETE' });
};

// Sessões
export const getSessoes = async (): Promise<Sessao[]> => {
  const response = await fetch(`${API_URL}/sessoes`);
  return response.json();
};

export const getSessoesDetalhadas = async (): Promise<SessaoDetalhada[]> => {
  const sessoes = await getSessoes();
  const filmes = await getFilmes();
  const salas = await getSalas();
  
  return sessoes.map(sessao => ({
    ...sessao,
    filme: filmes.find(f => f.id === sessao.filmeId),
    sala: salas.find(s => s.id === sessao.salaId)
  }));
};

export const createSessao = async (sessao: Omit<Sessao, 'id'>): Promise<Sessao> => {
  const response = await fetch(`${API_URL}/sessoes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sessao)
  });
  return response.json();
};

export const deleteSessao = async (id: number | string): Promise<void> => {
  await fetch(`${API_URL}/sessoes/${id}`, { method: 'DELETE' });
};

// Ingressos
export const getIngressos = async (): Promise<Ingresso[]> => {
  const response = await fetch(`${API_URL}/ingressos`);
  return response.json();
};

export const createIngresso = async (ingresso: Omit<Ingresso, 'id'>): Promise<Ingresso> => {
  const response = await fetch(`${API_URL}/ingressos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ingresso)
  });
  return response.json();
};
