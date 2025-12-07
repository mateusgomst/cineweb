import { z } from 'zod';
import { Genero } from '../types';

export const filmeSchema = z.object({
  titulo: z.string()
    .min(1, 'Título é obrigatório')
    .max(100, 'Título muito longo'),
  sinopse: z.string()
    .min(10, 'A sinopse deve ter no mínimo 10 caracteres')
    .max(500, 'Sinopse muito longa'),
  classificacao: z.string()
    .min(1, 'Classificação é obrigatória'),
  duracao: z.number()
    .positive('Duração deve ser um número positivo')
    .min(1, 'Duração deve ser maior que 0'),
  elenco: z.string()
    .min(1, 'Elenco é obrigatório'),
  genero: z.string()
    .refine((val) => Object.values(Genero).includes(val as any), {
      message: 'Selecione um gênero válido'
    }),
  dataInicialExibicao: z.string()
    .min(1, 'Data inicial é obrigatória'),
  dataFinalExibicao: z.string()
    .min(1, 'Data final é obrigatória')
}).refine(data => {
  const dataInicial = new Date(data.dataInicialExibicao);
  const dataFinal = new Date(data.dataFinalExibicao);
  return dataFinal >= dataInicial;
}, {
  message: 'Data final deve ser posterior à data inicial',
  path: ['dataFinalExibicao']
});

export const salaSchema = z.object({
  numero: z.number()
    .int('Número deve ser inteiro')
    .positive('Número deve ser positivo'),
  capacidade: z.number()
    .int('Capacidade deve ser inteira')
    .positive('Capacidade deve ser positiva')
    .min(1, 'Capacidade mínima é 1')
});

export const sessaoSchema = z.object({
  horarioExibicao: z.string().min(1, 'Horário é obrigatório'),
  filmeId: z.union([z.number(), z.string()]),
  salaId: z.union([z.number(), z.string()])
});

export const ingressoSchema = z.object({
  tipo: z.enum(['inteira', 'meia']),
  valorInteira: z.number().positive(),
  valorMeia: z.number().positive(),
  sessaoId: z.union([z.number(), z.string()])
});

export type FilmeFormData = z.infer<typeof filmeSchema>;
export type SalaFormData = z.infer<typeof salaSchema>;
export type SessaoFormData = z.infer<typeof sessaoSchema>;
export type IngressoFormData = z.infer<typeof ingressoSchema>;
