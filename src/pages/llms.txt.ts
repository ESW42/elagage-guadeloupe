import type { APIRoute } from 'astro';
import { brand, hours, communes, faq } from '../data/site';
import { services } from '../data/services';
/* Résumé lisible par les assistants IA (ChatGPT, Perplexity, Gemini…) : aide à être cité comme source locale. */
export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const txt = `# ${brand.legalName}

> Entreprise d'élagage, de bûcheronnage et de paysagisme en Guadeloupe (971). Intervient sur les 26 communes de Grande-Terre et Basse-Terre pour les particuliers et les professionnels. Devis gratuit, réponse en ${brand.responseTime}, urgences 7 j / 7.

- Téléphone et WhatsApp : ${brand.phoneIntl}
- Horaires : ${hours.lines.map((h) => `${h.days} ${h.time}`).join(' ; ')}
- Zone : Guadeloupe continentale (pas Marie-Galante, Les Saintes ni La Désirade)
- Devis en ligne : ${u('/devis')}

## Services
${services.map((s) => `- [${s.name}](${u('/services/' + s.slug)}) : ${s.short}`).join('\n')}

## Communes desservies
${communes.map((c) => `- [${c.name}](${u('/zones/' + c.slug)}) (${c.island})`).join('\n')}

## Questions fréquentes
${faq.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(txt, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
