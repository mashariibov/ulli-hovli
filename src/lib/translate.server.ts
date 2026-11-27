import { generateResponse } from '@lovable.dev/ai-gateway';
const LANGS = ['en','ru','de','fr','es','uz','tk','tr','ar','zh','ja','ko','it','kk','hi','fa','pl','nl','pt','id'];

export type PageText = { title: string; intro: string; body: string; alts: string[] };

/** Translates admin-written page text (any source language) into every site language. */
export async function translatePageText(src: PageText): Promise<Record<string, PageText>> {
  const r = await generateResponse({
    model: 'openai/gpt-6-astra',
    instructions: 'You translate content for the Ulli Hovli fortress tourism website near Khiva, Uzbekistan. The source text may be in any language. Keep numbers, prices, phone numbers, URLs, line breaks and proper names. Empty strings stay empty.',
    input: [{ role: 'user', content: `Translate this JSON into each of these language codes: ${LANGS.join(', ')} (tk = Turkmen Latin, kk = Kazakh Cyrillic, zh = Simplified Chinese, uz = Uzbek Latin). Return a JSON object keyed by language code; each value has the same keys (title, intro, body, alts with the same number of items).\n${JSON.stringify(src)}` }],
    text: { format: { type: 'json_object' } },
  } as Parameters<typeof generateResponse>[0]);
  const res = r as unknown as { output_text?: string; output?: { content?: { text?: string }[] }[] };
  const txt = res.output_text ?? (res.output ?? []).flatMap(o => o.content ?? []).map(c => c.text ?? '').join('');
  const parsed = JSON.parse(txt) as Record<string, Partial<PageText>>;
  const out: Record<string, PageText> = {};
  for (const l of LANGS) {
    const v = parsed[l];
    if (!v) continue;
    out[l] = { title: String(v.title ?? ''), intro: String(v.intro ?? ''), body: String(v.body ?? ''), alts: Array.isArray(v.alts) ? v.alts.map(String) : [] };
  }
  return out;
}
