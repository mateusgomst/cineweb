import { z } from 'zod';

export const filmeSchema = z.object({
  title: z.string()
    .min(1, 'Titulo e obrigatorio')
    .max(160, 'Titulo muito longo'),
  genreId: z.number()
    .int('Genero invalido')
    .positive('Genero invalido'),
  ageRating: z.string()
    .min(1, 'Classificacao e obrigatoria'),
  duration: z.number()
    .positive('Duração deve ser um número positivo')
    .min(1, 'Duracao deve ser maior que 0'),
});

export const salaSchema = z.object({
  identifier: z.string().min(1, 'Identificador e obrigatorio'),
  capacidade: z.number()
    .int('Capacidade deve ser inteira')
    .positive('Capacidade deve ser positiva')
    .min(1, 'Capacidade mínima é 1')
});

export const sessaoSchema = z.object({
  dateTime: z.string().min(1, 'Data/hora e obrigatoria'),
  filmeId: z.union([z.number(), z.string()]),
  salaId: z.union([z.number(), z.string()]),
  ticketPrice: z.number().positive(),
});

export const ingressoSchema = z.object({
  type: z.enum(['FULL', 'HALF']),
  sessaoId: z.union([z.number(), z.string()])
});

export type FilmeFormData = z.infer<typeof filmeSchema>;
export type SalaFormData = z.infer<typeof salaSchema>;
export type SessaoFormData = z.infer<typeof sessaoSchema>;
export type IngressoFormData = z.infer<typeof ingressoSchema>;
