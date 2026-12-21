# D’Dior — regras do projeto

- Prévia feita a partir do site Hair Bellart (repositório guvianna2710-lab/hairbellart, que não deve ser alterado). Mesma estrutura; só mudam marca, cores e fontes (`src/styles-ddior.css`).

- Este repositório NÃO é ligado ao Lovable. Edite direto.
- Site estático (SPA) hospedado no Cloudflare Pages; não há servidor. Todo acesso ao banco é feito do navegador
  com a chave publicável, só por funções `salao_*` (security definer) que validam os dados.
- Nunca dê SELECT público em `salao_appointments`, `salao_blocks`, `salao_bridal_requests` ou `salao_salons`.
- Toda consulta/função filtra por `salon_id` (`salon.id` no config). O projeto Supabase é compartilhado com a Rafa Barber e outros salões:
  não mexa nas tabelas `bookings`, `settings`, `admin_config`.
- Marca, textos e fotos ficam em `src/config/salon.ts`; o catálogo de agendamento vive no banco.
- Senhas nunca entram no repositório.
