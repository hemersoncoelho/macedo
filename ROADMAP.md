# ROADMAP.md — Site Macedo Neto

> Legenda: ✅ feito · 🔜 próximo · ⬜ a fazer · ⛔ bloqueado (depende do cliente)

## Fase 0 — Pesquisa e fundação ✅
- ✅ Referências de sites (`docs/briefing-site.md`)
- ✅ Referências de design system (`docs/design-system-referencias.md`)
- ✅ Motion design e mapa de transições (`docs/motion-design.md`)
- ✅ Design system v0.1 no Astro (`dark-disk/DESIGN.md`, tokens, 14 componentes, `/design-system`)

## Fase 1 — Home 🔜
- ✅ **Hero** (`sections/Hero.astro`) — sem foto, painel "parede do escritório" em CSS
- ✅ Remover o starter do Astro
- ✅ "Como podemos ajudar" — `ServiceCard` ×5 + cartão "Não sabe qual é o seu caso?"
- ✅ "Como funciona" — `Steps`, âncora `#como-funciona`
- ✅ "Outras áreas" (`#areas`) — Bancário, Contratos, Trabalho (2026-12-14), Inventários e Regularização de imóveis (2026-12-03) · ⬜ páginas próprias; Notarial/Consumidor/Família ⛔ sem confirmação
- ✅ "O escritório" — chamada na home (foto da sala com `data-reveal-clip` + `.led-frame`, M2) → página `/escritorio`
- ✅ "Advogado" em `/escritorio#equipe` — `LawyerCard` só do Dr. Macedo (⛔ retrato e bio)
- ✅ Prova social — `sections/Depoimentos.astro` (home + `/escritorio`), 3 prints do WhatsApp sem nome em `data/depoimentos.ts` (clientes autorizaram e advogado aprovou, 2026-12-14)
- ✅ FAQ — `Accordion` + `AntiScamNotice`
- ✅ CTA final (LED + marca d'água) · ⬜ mapa (⛔ endereço)
- ✅ Verificação visual (2026-11-16): home, hub e 5 benefícios em 390px, 1366px e "reduzir movimento" — sem rolagem horizontal, todo conteúdo revelado. Corrigidos: breadcrumb desalinhado e links dos painéis do hub < 48px

## Fase 2 — Páginas internas
- ✅ Transição entre páginas "a luz desce" + M8 (atalho → H1)
- ✅ Modelo de página de benefício (`[slug].astro` + `data/beneficios.ts`): **Aposentadoria**, **Pensão por morte**, **Salário-maternidade**, **Auxílio-doença** e **BPC/LOAS** prontos (os 5 atalhos do hero); textos a validar
- ✅ Hub Previdenciário (`/previdenciario`, guia por situação + comparador "precisa contribuir?")
- ⬜ Demais páginas de benefício: aposentadoria por incapacidade, aposentadoria rural, auxílio-reclusão, benefício negado/cortado
  - modelo: Para quem é → Quem tem direito → Documentos → Como ajudamos → FAQ → CTA WhatsApp (mensagem por benefício)
  - H1 com `view-transition-name: servico-{slug}` (M8)
  - avaliar Content Collections do Astro para os textos
- ⬜ Páginas das demais áreas
- ✅ O escritório (`/escritorio`: onde fica, por dentro, equipe, depoimentos) · ⬜ Contato
- ⬜ M3 (deriva do mármore, só desktop) — opcional

## Fase 3 — Publicação
- ⬜ SEO: títulos/descrições por página, `sitemap`, Open Graph, schema.org `LegalService`/`Attorney`
- ✅ Favicon a partir do monograma real (2026-12-14)
- ⬜ Política de privacidade (LGPD)
- ⬜ Performance: auto-hospedar fontes (hoje Google Fonts), checar Lighthouse em mobile
- ⬜ Domínio + hospedagem (⛔ domínio)
- ⬜ Validação final dos textos pelo escritório

## Pendências do cliente ⛔ (bloqueiam partes acima)
- [x] **Logo original** (2026-12-14, PNGs em `assets/logp/`, vetorizados em `dark-disk/src/assets/logo/`)
- [x] E-mail, CNPJ, endereço, cidade/UF, horário (2026-12-03) · [x] WhatsApp (99) 98432-9758 (2026-12-14) · [ ] dias de atendimento
- [ ] Lista final de áreas (Consumidor? Família? Notarial?)
- [ ] Fotos: fachada sem reflexo, sala sem fita azul, recepção, retrato do Dr. Macedo + bio
- [ ] Foto em alta da textura do mármore (substituir o gradiente `.bg-marmore`)
- [x] Decisão sobre depoimentos (prints, 2026-12-14) · [x] autorização dos 3 clientes + aprovação do advogado (2026-12-14); perfil no Google com avaliações?
- [ ] Atua também no Piauí? Atende online/outras cidades?
- [ ] O que pode ser dito sobre honorários / primeira conversa
- [ ] Escolha da variação visual "Noite" vs "Dia"
