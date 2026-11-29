# Let's Club Assessoria — notas do projeto

Landing page da Let's Club (corrida, fortalecimento e nutrição). Projeto próprio (não usa o template APRESENTA).
Plano e análise dos materiais: `../materiais-letsclub/PLANO.md`.

## Rodar

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + build estático em dist/
```

## Onde está cada coisa

| O quê | Arquivo |
| --- | --- |
| Nome, WhatsApp, Instagram, mensagens do WhatsApp, SEO, domínio | `src/config/site.ts` |
| Time, jornada, modalidades, planos, parceiros, eventos | `src/data/content.ts` |
| Cores, fontes, botões, utilitários | `src/styles/global.css` |
| Hero "THE RUN" (scroll + linha de percurso + chegada da equipe) | `src/components/Hero.astro` |
| Seções | `src/components/*.astro` (About, Coaches, Journey, Plans, Events, Partners, FinalCTA) |
| Tratamento das imagens | `scripts/prepare-images.py` (refaz tudo a partir de `../materiais-letsclub`) |
| Logo (transparente, versões leves) | `public/images/` |

## Decisões

- **Cores oficiais medidas na logo:** laranja `#FC652E`, pink `#EA27C1` (prevalecem sobre as do prompt).
- **Tipografia:** Barlow Condensed 800 itálico (títulos) + Manrope (textos), servidas pelo próprio site.
- **Hero "THE RUN" — tipografia + percurso** (escolhida pelo cliente entre 5 propostas; a versão 2.5D com foto
  ficou suave demais com fotos de ~540 px). Título gigante, painel de corrida (distância, pace ilustrativo 5'15"/km,
  tempo) que corre com o scroll, linha de percurso pink/laranja com marcas de 1 a 5 km, os três pilares (Corrida,
  Fortalecimento, Nutrição) como checkpoints e chegada aos 5 km com o trio da equipe. Scroll nativo (seção alta +
  sticky); estática com "reduzir movimento". Evolução futura sugerida: hero em formato "Stories" ou vídeo em loop
  quando houver vídeos originais.
- **Header:** lockup horizontal montado com o ícone + nome da logo oficial (mesmos arquivos, só lado a lado) — aprovar.
- **Planos:** conceituais (pedido do briefing), com aviso visível na seção e asterisco nos preços.
- **Parceiros e cupons:** transcritos dos posts oficiais; logos recortadas dos posts (provisórias).

## Medições (build de produção, Lighthouse mobile)

Desempenho 98 · Acessibilidade 100 · Boas práticas 100 · SEO 100. Sem overflow
horizontal em 375 px; todos os links do WhatsApp com o número e as mensagens certas; cópia de cupom testada com clique real.

## Pendências (materiais e confirmações)

- [ ] **Fotos originais em alta** (Pedro, Maria, Cássia sem texto; Cássia de braços abertos; grupo do Rio; atleta
      com a bandeira; treinos e provas). Hoje todas são prints do Instagram (~540 px).
- [ ] **Vídeo do corredor** para a hero com frames reais (especificação no PLANO.md).
- [ ] **Logo vetorial** (SVG/PDF) e nome das fontes da marca.
- [ ] **CREF do Pedro** e **CRN da Maria** (hoje aparecem como "a confirmar"). Papel da Cássia (atleta/embaixadora?).
- [ ] Instagram de cada profissional (opcional).
- [ ] **Parceiros:** logos originais, links e validade dos cupons.
- [ ] **Eventos:** fotos e dados (nome, data, local) dos que devem aparecer.
- [ ] **Cidade e locais/horários dos treinos** (rodapé e dados estruturados).
- [ ] Validar as 4 etapas da jornada e os planos/valores reais.
- [x] Publicado em https://letsclub.apresenta.workers.dev (repo luks-azevedo/letsclub). Trocar `domain` se houver domínio próprio.
