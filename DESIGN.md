---
name: AJR Compact Gym
description: Treino privado, sem distração. Estúdio de hora marcada em Apucarana – PR.
colors:
  carbon: "#080809"
  graphite: "#111214"
  graphite-raised: "#191B1C"
  bone: "#F4F2EC"
  silver: "#9A9D9B"
  hairline: "rgba(244, 242, 236, 0.12)"
  hairline-strong: "rgba(244, 242, 236, 0.24)"
  carbon-veil: "rgba(8, 8, 9, 0.45)"
typography:
  display-xl:
    fontFamily: "'Oswald Variable', Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(3rem, 5.6vw + 1rem, 7.25rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.005em"
  display-lg:
    fontFamily: "'Oswald Variable', Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.5rem, 4.5vw + 1rem, 5.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0em"
  display-md:
    fontFamily: "'Oswald Variable', Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.75rem, 2vw + 1rem, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.005em"
  display-sm:
    fontFamily: "'Oswald Variable', Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.25rem, 0.9vw + 1rem, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.01em"
  numeral:
    fontFamily: "'Oswald Variable', Oswald, 'Arial Narrow', sans-serif"
    fontSize: "clamp(10rem, 22vw, 22rem)"
    fontWeight: 700
    lineHeight: 0.85
    letterSpacing: "-0.02em"
  monument:
    fontFamily: "'Oswald Variable', Oswald, 'Arial Narrow', sans-serif"
    fontSize: "12.2vw"
    fontWeight: 700
    lineHeight: 0.85
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body:
    fontFamily: "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.04em"
  eyebrow:
    fontFamily: "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.18em"
  mono:
    fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.02em"
rounded:
  none: "0px"
  frame: "8px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
  4xl: "96px"
  5xl: "128px"
components:
  button-primary:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.carbon}"
    typography: "{typography.label}"
    rounded: "{rounded.frame}"
    padding: "0 28px"
    height: "56px"
  button-ghost:
    backgroundColor: "{colors.carbon-veil}"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.frame}"
    padding: "0 28px"
    height: "56px"
  nav-link:
    textColor: "{colors.bone}"
    typography: "{typography.label}"
  media-frame:
    backgroundColor: "{colors.graphite}"
    rounded: "{rounded.frame}"
---

# Design System: AJR Compact Gym

<!-- SEED: established with the user before implementation; re-run /impeccable document once there's code to capture the actual tokens and components. -->

> Autoridade: este arquivo, `PRODUCT.md` e `briefing/hero-ref.jpeg` estão acima de qualquer house-style ou preset de skill (ver `CLAUDE.md`). Os tokens do frontmatter são normativos e devem ser espelhados 1:1 no `@theme` do CSS.

## Overview

**Sensação:** Reservada · Arquitetônica · Precisa.

Um estúdio de treino privado apresentado como um espaço de arquitetura: preto carbono profundo, tipografia condensada alta, linhas finas e fotografia real com a luz quente natural do lugar. A página deve parecer pensada e silenciosa, com confiança suficiente para usar espaço negativo.

**O site NÃO pode parecer:**
- academia low-cost (preço gritado, amarelo/vermelho, "MATRÍCULA GRÁTIS");
- template genérico de SaaS (cards de 3 colunas com ícone colorido, gradientes, badges);
- banner promocional (selos, contagens regressivas, setas piscando);
- visual neon/balada (glow, roxo/ciano de IA, glassmorphism exagerado);
- portfólio com cards idênticos em grade.

**Norte visual absoluto:** `briefing/hero-ref.jpeg`.

## Colors

Paleta fechada. Nenhuma cor fora do frontmatter entra na interface.

### Neutral (toda a interface)
- **carbon `#080809`:** fundo principal da página e base de todas as vinhetas.
- **graphite `#111214`:** superfícies de seção alternadas e o fundo das molduras de mídia enquanto carregam.
- **graphite-raised `#191B1C`:** superfície elevada (menu mobile, `<dialog>` do tour).
- **bone `#F4F2EC`:** texto principal, títulos e CTA primário (fundo do botão).
- **silver `#9A9D9B`:** texto secundário, eyebrows, legendas, itens negados do Anti-Manifesto.
- **hairline:** divisores de 1px e bordas sutis.
- **hairline-strong:** borda do botão ghost e régua dos passos.
- **carbon-veil:** fundo translúcido do botão ghost sobre foto.

### Named Rules
- **Zero cor de acento.** Sem vermelho, laranja, amarelo, neon, roxo ou ciano. A hierarquia vem de escala, peso e contraste bone/silver, nunca de matiz.
- **Paleta default do Tailwind anulada.** O `@theme` começa com `--color-*: initial;` e só redefine os tokens acima, para que `bg-red-500` e afins nem existam.
- **Fotografia em cor natural, sempre.** Proibido `grayscale`, `saturate()` < 1, `sepia`, `mix-blend-mode` de tingimento ou overlays coloridos sobre fotos e vídeo.
- **Vinheta só nas bordas.** Gradientes de `carbon` → transparente nas bordas da mídia, para legibilidade. O centro da foto fica sempre a 0% de cobertura. Nunca aplicar véu uniforme sobre a foto inteira.
- **Sem gradiente decorativo.** Gradientes existem apenas como vinheta funcional de mídia.
- **Contraste:** bone sobre carbon ≈ 18:1; silver sobre carbon ≈ 7:1. Silver é o tom mais baixo permitido para qualquer texto.

## Typography

Três famílias, auto-hospedadas via `@fontsource-variable/*` (sem CDN):

- **Oswald (display):** títulos, numerais e o tipo monumental do rodapé. Sempre em caixa alta.
- **Plus Jakarta Sans (corpo):** parágrafos, navegação, botões e eyebrows.
- **JetBrains Mono (técnico):** horários, endereço, índices `01–04`, legendas de mídia e rótulos curtos.

Inter e fontes de sistema não são usadas como display.

### Hierarchy
| Papel | Token | Uso |
|---|---|---|
| Hero | `display-xl` | "TREINO PRIVADO. / SEM DISTRAÇÃO." |
| Título de seção | `display-lg` | Abertura de cada seção e nome do fundador |
| Subtítulo / planos | `display-md` | MENSAL / TRIMESTRAL, valores, links do menu mobile |
| Contraponto | `display-sm` | Itens "Na AJR" do ledger do Método |
| Numeral | `numeral` | O `07` da seção Método |
| Monumento | `monument` | "AJR COMPACT GYM" no rodapé |
| Corpo de destaque | `body-lg` | Lead de seção (máx. ~52ch) |
| Corpo | `body` | Parágrafos (máx. ~64ch) |
| Rótulo | `label` | Nav e botões, em caixa alta |
| Eyebrow | `eyebrow` | Só no Hero: "APUCARANA · CENTRO", em caixa alta, cor silver |
| Marcador de seção | `mono` | `01 O MÉTODO ———`: índice bone + nome silver apoiados no divisor de 1px que abre a seção |
| Técnico | `mono` | Horários, endereço, índices, legendas |

### Named Rules
- **Acentos em caixa alta nunca cortam.** Os acentos maiúsculos do Oswald são altos: em títulos de várias linhas, `line-height` ≥ 1.1 (1.15–1.2 nos tamanhos menores), para que `Á`/`É` não encostem na linha de cima nem a cauda do `Q` pareça acento. Exceções: `numeral` e `monument`, que só têm dígitos ou letras sem acento. Todo título também leva `padding-block-start: 0.06em`. Nunca usar `overflow: hidden` em elementos de título. `Ã`, `Ç`, `É`, `Ê` e `Ó` devem ter respiro visível acima e abaixo da linha vizinha. Validar sempre com "SEM DISTRAÇÃO." e "O ESPAÇO".
- **`h` minúsculo.** Dentro de qualquer texto em `uppercase`, a unidade de hora fica minúscula: `06:00<span className="normal-case">h</span>`. O componente `TimeRange` encapsula essa regra.
- **Separadores tipográficos:** usar ` · ` (ponto médio com espaços) entre itens curtos e `–` (meia-risca) em intervalos de horário. Barras ` / ` só entre os links da nav desktop.
- **Marcador, não kicker.** Fora do Hero, nenhuma seção empilha um rótulo pequeno em caixa alta logo acima do título. A seção abre com o componente `SectionMarker`: índice e nome em `mono`, na mesma linha do divisor `hairline` que ocupa a largura do container, com 48–64px de respiro antes do conteúdo. A numeração segue a rolagem: 01 O Método · 02 O Espaço · 03 Estrutura · 04 Quem conduz · 05 Como funciona. Planos e o CTA do rodapé não têm marcador, porque o título já diz o que são.
- **Medidas de linha:** corpo entre 45 e 64 caracteres. Títulos quebram por sentido, com `<br>` intencional ou `text-wrap: balance`.
- **Calibração (Etapa 2):** o Oswald é mais largo que a fonte da referência. `display-xl` foi calibrado para manter o título do Hero em 2 linhas com altura de caixa próxima à da referência: ~97px em 1440 e 116px em 1920. Títulos usam `text-wrap: balance` e parágrafos usam `text-wrap: pretty`.

## Layout

- **Grid:** 12 colunas. Container máximo de 1280px, centralizado, com gutter lateral `clamp(20px, 5vw, 128px)`.
- **Breakpoints:** mobile-first. Base (alvo 390×844), `md` 768, `lg` 1024, `xl` 1280.
- **Ritmo vertical de seção:** `clamp(96px, 12vw, 192px)` entre seções.
- **Composição editorial:** assimetria deliberada (5/7, 7/4, colunas deslocadas verticalmente), divisores de 1px `hairline`, contraste de escala forte e espaço negativo. Nenhuma seção é uma grade de cartões iguais.
- **Altura de tela:** sempre `svh` (`100svh`), nunca `100vh`. Seções de tela cheia levam `min-h` para crescer em telas baixas em vez de cortar conteúdo.

### Navegação
Ordem dos links = ordem vertical real da página:

`MÉTODO` → `#metodo` · `O ESPAÇO` → `#espaco` · `ESTRUTURA` → `#estrutura` · `PLANOS` → `#planos`

### Composição da página

**Header (fixa)**
- *Desktop:* `grid-cols-[1fr_auto_1fr]` com centralização real. À esquerda o logo, ao centro a nav com separadores ` / `, à direita o botão primário `AGENDAR AULA ↗` (`ArrowUpRight`). No topo inicial a header fica aberta sobre a vinheta do Hero, sem barra opaca nem linha dura. O fundo carbon é uma **camada interna separada** que só alterna `opacity`. Ela liga depois de ~1,5× a altura da header de rolagem (sentinela no topo do Hero), antes de o conteúdo do Hero passar por baixo da nav.
- *Mobile:* logo + botão compacto `AGENDAR` + botão de menu (`List`). O menu abre em tela cheia sobre `graphite-raised`, com links em `display-md` e o CTA do WhatsApp.
- Altura: 88px no desktop, 64px no mobile.

**S1 · Hero** (fiel a `briefing/hero-ref.jpeg`)
- Altura `100svh` (`min-h` 640px no desktop), sem nenhum card ou mídia extra sobre a foto.
- *Foto no desktop (≥ lg):* `hero-espaco.webp` é quadrada, então a caixa da foto fica **ancorada à direita** com `width: clamp(60vw, 115svh, 100vw)` e altura total, `object-cover`, `object-position` ≈ `50% 40%` (calibrar para mostrar o mezanino e o banco principal). Vinhetas: esquerda `carbon` 100% → 0% em ~55% da largura da caixa (funde com o fundo carbon), topo `carbon` ~70% → 0% em ~22% (header) e base `carbon` ~90% → 0% em ~30% (faixa inferior).
- *Foto no mobile/tablet (< lg):* full-bleed, `object-cover`, `object-position` ≈ `62% 55%` (banco e borda do mezanino). Vinheta forte na metade inferior, onde fica o conteúdo.
- *Conteúdo, alinhado à esquerda:* eyebrow `APUCARANA · CENTRO` → título `display-xl` em 2 linhas `TREINO PRIVADO.` / `SEM DISTRAÇÃO.` → barra vertical bone de 2px + `HORA MARCADA · MÁXIMO 7 ALUNOS · ZERO FILA` (`label`) → botões `AGENDAR AULA EXPERIMENTAL →` (primário) e `CONHECER A ESTRUTURA` (ghost, leva a `#estrutura`). No mobile o conteúdo fica ancorado na base e os botões empilham em largura total.
- *Faixa inferior aberta:* à esquerda, endereço e horários em `mono` com `MapPin`/`Clock` (light); ao centro `↓ ROLAR`; à direita `Planos mensal e trimestral · Atendimento via WhatsApp`. No mobile a faixa mostra só endereço e horários.
- A imagem do Hero usa `fetchpriority="high"`, `width`/`height` explícitos e preload.

**S2 · O Método** (`#metodo`): o contraste
- *Desktop:* 5/7. À esquerda o `07` em `numeral` + legenda `mono` "ALUNOS POR HORÁRIO · NO MÁXIMO". À direita o ledger *O que você NÃO vai encontrar*: 4 linhas separadas por `hairline`, cada uma com índice `mono` `01–04`, o item negado em silver com traço de 1px e o contraponto AJR em bone (`display-sm`).
- *Mobile:* `07` no topo e ledger empilhado (linha negada, depois o contraponto).
- Altura `min-h-svh`, com estrutura pronta para receber `ScrollTrigger pin` na Etapa 3.

**S3 · O Espaço & Estrutura** (`#espaco`, `#estrutura`): 2 pavimentos
- *Bloco A, `#espaco`:* texto curto (2 pavimentos, ambiente reservado) + vídeo vertical `tour-espaco.mp4` (9:16, ~4 colunas, `muted loop playsInline autoplay preload="metadata"`, `poster=tour-poster.webp`) + `estrutura-bancos` 4:5 em 5 colunas, deslocada verticalmente, com legenda `mono`. O link "Ver tour ampliado" abre um `<dialog>` nativo com o vídeo e controles.
- *Bloco B, `#estrutura`:* rótulos `mono` TÉRREO / MEZANINO. `estrutura-mezanino` grande (7 colunas) + `estrutura-piso` (vista aérea, 4 colunas, desalinhada). Em seguida, um par de detalhes em tamanhos diferentes: `detalhe-parede-marca` maior e `detalhe-puxadores` menor e deslocado.
- *Mobile:* coluna única. Vídeo em largura total limitado a ~70svh; fotos alternando 100% e 80% (alinhadas à direita); detalhes em par 2-up.
- Com `prefers-reduced-motion`, o vídeo não faz autoplay e mostra o poster com botão de play.

**S4 · Quem Conduz** (Airton "Juninho")
- *Desktop:* `fundador-airton.webp` em 5 colunas (moldura `frame`, `object-position` no rosto, cor natural) + 6 colunas de texto, abertas pelo marcador `04 QUEM CONDUZ` acima da grade: nome em `display-lg`, "Juninho" no corpo, 2 parágrafos curtos (equipe dedicada de personal trainers, ambiente familiar) e os 4 valores como lista tipográfica com divisores `hairline`.
- *Mobile:* retrato 4:5 em largura total e texto abaixo.

**S5 · Como Funciona & Planos** (`#planos`)
- *Passos:* `01 Mensagem no WhatsApp` → `02 Aula experimental com hora marcada` → `03 Escolha mensal ou trimestral` → `04 Seu horário fixo reservado`. No desktop ficam em linha sobre uma régua `hairline-strong`; no mobile, em lista vertical com régua à esquerda.
- *Planos:* duas linhas editoriais, **não cartões de preço**. Cada uma tem `MENSAL` / `TRIMESTRAL` em `display-md`, uma linha de descrição e o link "Consultar valores ↗" para o WhatsApp, com a nota "Sem plano anual".
- *Visita:* `fachada-centro.webp` 4:5 com o endereço em `mono` e "Como chegar ↗" (Google Maps).

**S6 · Rodapé monumental**
- CTA final + botão primário. Colunas: Endereço (+ Maps), Horários, Contato (WhatsApp, Instagram) e AJR GYM LTDA.
- Base: "AJR COMPACT GYM" em `monument`, uma linha só (~90% da largura), cortado na borda inferior (container com `overflow-hidden` + `translateY` ~8%). O corte é pequeno de propósito: com mais corte, o gancho do `J` some e a marca passa a ser lida como "AIR". Atrás, a marca d'água do logo com `opacity` entre 0.05 e 0.07, sem glow.
- *Mobile:* colunas empilhadas; o monumento continua em uma linha.

## Elevation & Depth

Interface plana. A profundidade vem de camadas tonais (carbon → graphite → graphite-raised) e de divisores `hairline`, nunca de sombra.

- Sem `box-shadow` difusa, sem `backdrop-filter` blur decorativo e sem glassmorphism.
- O único elemento translúcido é o botão ghost (`carbon-veil`), que precisa ler sobre a foto.
- A ordem de empilhamento é simples: foto → vinheta → conteúdo → header → menu/dialog.

## Shapes

- **`frame` (8px):** botões e molduras de mídia (fotos, vídeo, dialog).
- **`none` (0):** todo o resto: seções, divisores, réguas, menu em tela cheia.
- Sem pílulas, círculos decorativos ou cantos mistos no mesmo componente.
- Divisores sempre com 1px de espessura; a barra vertical do Hero tem 2px.

## Components

- **Logo:** `public/media/logo-ajr.svg` é um único `<path fill="currentColor">` com monograma + wordmark "AJR compact gym" (viewBox 1364×1523). **Nunca renderizar com `<img>`**, porque ficaria preto e invisível sobre carbon, e **nunca duplicar o wordmark** ao lado. Render: `<span role="img" aria-label="AJR Compact Gym">` com `mask-image` e `-webkit-mask-image: url(/media/logo-ajr.svg)`, `mask-size: contain`, `mask-repeat: no-repeat`, `mask-position: left center`, `background-color: currentColor`, `aspect-ratio: 1364 / 1523` e altura definida pelo contexto. A cor vem de `color` (bone). O mesmo método serve para a marca d'água do rodapé. O arquivo nunca é alterado.
- **Button / primary:** fundo bone, texto carbon, `label` em caixa alta, 56px de altura, ícone Phosphor (`ArrowRight` ou `ArrowUpRight`, regular) à direita. Hover: `opacity` ~0.88.
- **Button / ghost:** fundo `carbon-veil`, borda 1px `hairline-strong`, texto bone. Hover: borda bone.
- **Nav link:** `label` bone. Hover: `opacity` reduzida. Item ativo marcado por sublinhado de 1px.
- **Media frame:** `rounded.frame` + `overflow-hidden` + `aspect-*` + `object-cover`/`object-position` por asset (definidos em `brand.ts`). Fundo graphite enquanto carrega. Legenda `mono` silver opcional abaixo.
- **Ledger row (Anti-Manifesto):** índice `mono` | item negado (silver + traço de 1px) | contraponto (bone), com `hairline` entre linhas.
- **Step:** índice `mono` + título curto, ancorado em uma régua `hairline-strong`.
- **Plan row:** nome em `display-md` + descrição + link para o WhatsApp. Sem preço, sem lista de checks e sem destaque de "mais popular".
- **TimeRange:** renderiza intervalos de horário com `–` e `h` minúsculo.
- **Estados interativos:** `focus-visible` com contorno de 2px bone e offset de 3px em todos os interativos. Hover e focus usam `transition` CSS curta (≤200ms) e **apenas em `color`/`opacity`/`border-color`**. Toda coreografia é GSAP.

## Do's and Don'ts

**Fazer**
- Usar fotos reais em cor natural, com enquadramento só via CSS (`object-cover`, `object-position`, `aspect-*`).
- Usar ícones só de `@phosphor-icons/react`, pesos `light` ou `regular`, sempre acompanhando texto.
- Criar hierarquia por escala, peso, caixa alta e contraste bone/silver.
- Separar com divisores de 1px e espaço negativo.
- Ler todo dado de negócio de `src/data/brand.ts` e toda cor/fonte/raio do `@theme`.

**Não fazer**
- Emojis na interface.
- `lucide-react`, `framer-motion`, `motion` ou bibliotecas de componentes prontos.
- Cards de 3 colunas com íconezinho colorido no topo, tabela de preços estilo SaaS ou grade quadrada de fotos iguais.
- Gradientes neon, brilhos roxo/ciano, glow, glassmorphism exagerado ou sombras difusas.
- `grayscale`, desaturação ou overlay que mate a luz quente das fotos.
- Animar `width`, `height`, `top`, `left`, `margin`, `padding` ou `filter` pesado.
- Copiar `briefing/` para `public/` ou deixá-lo entrar no build.

## Motion (Etapa 3: planejado, não implementar ainda)

Motor único: **GSAP** (`gsap`, `@gsap/react`: `ScrollTrigger`, `SplitText`) + **Lenis**. Todo setup em React usa `useGSAP()` com escopo, e `gsap.matchMedia()` simplifica no mobile e respeita `(prefers-reduced-motion: reduce)` com estado final estático. Só se anima `transform` e `opacity`. Tokens de easing e duração ficarão em `src/motion/tokens.ts`.

No máximo **5 efeitos assinatura**:
1. **Hero:** revelação por máscara das linhas do título (`SplitText` por linha), seguida de eyebrow, tagline e botões.
2. **Método:** seção travada (`ScrollTrigger pin`) em que o `07` permanece e o ledger troca o item negado pelo contraponto AJR, linha a linha.
3. **Espaço:** revelação por `clip-path` das molduras + parallax leve (`y`) nas fotos da galeria.
4. **Fundador:** entrada suave do retrato e do texto (`opacity` + `y` curtos).
5. **CTA:** botão magnético apenas no desktop (`pointer: fine`).

A header também tem uma transição: o fundo carbon é uma camada interna que anima só `opacity` quando o Hero sai da altura da header.
