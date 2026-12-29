import fs from 'node:fs';
import path from 'node:path';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Error: falta el secreto GEMINI_API_KEY.');
  process.exit(1);
}

const blogDir = path.resolve('src/content/blog/es');
const existingFiles = fs.existsSync(blogDir)
  ? fs.readdirSync(blogDir).filter((f) => f.endsWith('.md'))
  : [];

const existingSlugs = existingFiles.map((f) => f.replace(/\.md$/, ''));
const requestedTopic = (process.env.DRAFT_TOPIC || '').trim();

const prompt = `
Eres un analista editorial especializado en inversión inmobiliaria, hotelería, regulación y fiscalidad en Cataluña y la Costa Brava para la firma TAG Invers.
Redacta un borrador de artículo en español de España (es-ES), con tono sobrio, riguroso e informativo (sin lenguaje comercial agresivo ni consejos de inversión vinculantes).

${requestedTopic ? `Tema solicitado: ${requestedTopic}` : 'Elige un tema actual relevante para inversores en hoteles, propiedades singulares o negocios en Cataluña y la Costa Brava (mercado, regulación turística, urbanismo o fiscalidad).'}

Temas ya publicados/existentes que debes evitar repetir: ${existingSlugs.join(', ') || 'ninguno'}.

Devuelve ÚNICAMENTE un JSON válido con esta estructura exacta:
{
  "slug": "slug-en-minusculas-sin-tildes-ni-espacios",
  "title": "Título sobrio y claro",
  "description": "Resumen de 1-2 frases para SEO (máximo 155 caracteres)",
  "category": "Una de: Mercado e inversión | Hoteles y turismo | Residencial de lujo | Regulación y urbanismo | Fiscalidad",
  "readingTimeMinutes": 4,
  "sources": [
    { "title": "Nombre del documento o fuente", "url": "https://...", "publisher": "Organismo o medio" }
  ],
  "bodyMarkdown": "Cuerpo del artículo en Markdown (sin H1, usando ## para secciones)."
}
`.trim();

const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

const response = await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    tools: [{ google_search: {} }],
    generationConfig: {
      responseMimeType: 'application/json',
    },
  }),
});

if (!response.ok) {
  const errText = await response.text();
  console.error('Error de Gemini API:', response.status, errText);
  process.exit(1);
}

const data = await response.json();
const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!rawText) {
  console.error('Respuesta vacía de Gemini API.');
  process.exit(1);
}

const parsed = JSON.parse(rawText);
const safeSlug = String(parsed.slug || `articulo-${Date.now()}`)
  .toLowerCase()
  .replace(/[^a-z0-9-]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (existingSlugs.includes(safeSlug)) {
  console.error(`El slug "${safeSlug}" ya existe.`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const sourcesYaml = (parsed.sources || [])
  .map(
    (s) =>
      `  - title: ${JSON.stringify(s.title)}\n    url: ${JSON.stringify(s.url)}${
        s.publisher ? `\n    publisher: ${JSON.stringify(s.publisher)}` : ''
      }`
  )
  .join('\n');

const markdown = `---
title: ${JSON.stringify(parsed.title)}
description: ${JSON.stringify(parsed.description)}
pubDate: ${today}
category: ${JSON.stringify(parsed.category)}
draft: true
readingTimeMinutes: ${Number(parsed.readingTimeMinutes) || 4}
sources:
${sourcesYaml}
---

${parsed.bodyMarkdown.trim()}
`;

fs.mkdirSync(blogDir, { recursive: true });
fs.writeFileSync(path.join(blogDir, `${safeSlug}.md`), markdown, 'utf8');
fs.writeFileSync('.draft-slug', safeSlug, 'utf8');
console.log(`Borrador generado: src/content/blog/es/${safeSlug}.md`);
