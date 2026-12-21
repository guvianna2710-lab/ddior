# D’Dior · Salão de Beleza & Estética (prévia)

Prévia do site da D’Dior (Av. Edgar Pires de Castro, 2069 · Hípica, Porto Alegre) com agendamento online e área do salão.
Feita a partir do site Hair Bellart: mesma estrutura, com as cores e fontes da D’Dior.

- **Stack:** Vite + React + TanStack Router (SPA estática), Supabase (banco compartilhado, tabelas `salao_*`, `salon_id = 'ddior'`)
- **Hospedagem:** Cloudflare Pages — build `npm run build`, saída `dist`
- **Marca, textos, fotos:** `src/config/salon.ts` · **Fotos:** `public/fotos/` (imagens de banco da Pexels, provisórias)
- **Identidade D’Dior:** `src/styles-ddior.css` — preto/porcelana, vermelho da assinatura e azul-pó do monograma; Bodoni Moda (títulos), Jost (texto), Cormorant SC (assinatura)
- **Banco:** ver `supabase/README.md`
- **Cartão de compartilhamento:** `public/og.jpg` + metatags no `index.html`

```bash
npm install
npm run dev
```
