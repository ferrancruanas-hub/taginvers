import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/portfolio' }),
  schema: z
    .object({
      referenceCode: z.string().min(3).max(32),
      assetType: z.enum([
        'Hotel / Activo turístico',
        'Propiedad singular / Lujo',
        'Negocio único',
      ]),
      area: z.enum(['Costa Brava', 'Cataluña', 'Barcelona y entorno']),
      priceRange: z.enum([
        '1 M€ – 3 M€',
        '3 M€ – 6 M€',
        '6 M€ – 12 M€',
        '> 12 M€',
        'Consultar',
      ]),
      status: z.enum(['Disponible', 'En proceso', 'Reservado']),
      order: z.number().int().default(100),
    })
    .strict(),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog/es' }),
  schema: z.object({
    title: z.string().min(5),
    description: z.string().min(10),
    pubDate: z.coerce.date(),
    category: z.enum([
      'Mercado e inversión',
      'Hoteles y turismo',
      'Residencial de lujo',
      'Regulación y urbanismo',
      'Fiscalidad',
    ]),
    draft: z.boolean().default(true),
    readingTimeMinutes: z.number().int().positive().default(4),
    sources: z
      .array(
        z.object({
          title: z.string().min(2),
          url: z.string().url(),
          publisher: z.string().optional(),
        })
      )
      .min(1),
  }),
});

export const collections = { portfolio, blog };
