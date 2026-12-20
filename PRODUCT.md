# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Adultos de Apucarana – PR (e região central da cidade) que querem treinar com acompanhamento real e sem lotação:

- quem já desistiu de academia cheia, com fila para usar aparelho e instrutor ausente;
- quem valoriza privacidade, segurança e um ambiente reservado para treinar;
- famílias: toda a família é bem-vinda, e o ambiente é familiar.

Situação típica: a pessoa chega pelo Instagram, por indicação ou por busca local, e chega desconfiada de academia. O trabalho dela no site é decidir, em poucos minutos, se vale a pena **agendar uma aula experimental pelo WhatsApp**.

## Product Purpose

Site institucional de conversão da **AJR Compact Gym**. Ele apresenta o método, o espaço real e quem conduz o treino, e leva o visitante a uma conversa no WhatsApp para agendar a aula experimental.

Sucesso = número de aulas experimentais agendadas pelo WhatsApp. A segunda métrica é o visitante que sai sabendo o endereço e os horários.

## Positioning

Estúdio/academia privada com **treino exclusivo e personalizado, com hora marcada**, conduzido pelo fundador e por uma equipe dedicada de personal trainers, com **no máximo 7 alunos por horário**.

O limite de 7 alunos é um diferencial concreto e verificável. Ele sustenta a promessa de atenção total, mas **não deve virar a manchete única do Hero**: a mensagem principal é treino privado, sem distração.

## Operating Context

- **Marca:** AJR Compact Gym
- **Razão social:** AJR GYM LTDA
- **Fundador:** Airton Godoy Junior, conhecido como Airton "Juninho", com equipe dedicada de personal trainers
- **Endereço:** Rua Osório Ribas de Paula, 1066 – Sala 02, Centro, Apucarana – PR
- **Horários:** Seg–Sex 06:00h–22:00h · Sáb 10:00h–13:00h · Domingo fechado
- **Espaço:** 2 pavimentos (térreo + mezanino), com equipamentos de musculação, área de halteres, máquinas de cabo e esteiras
- **Canal de conversão:** WhatsApp `https://wa.me/5543996246001`
  - Mensagem pré-preenchida: *"Olá! Gostaria de agendar uma aula experimental na AJR Compact Gym. Qual o melhor horário disponível?"*
- **Canal secundário:** Instagram `@ajrcompactgym` (`https://www.instagram.com/ajrcompactgym/`)

## Capabilities and Constraints

- **Planos:** apenas **Mensal** e **Trimestral**. Não existe plano anual nem "amarra" de longo prazo.
- **Preços não são publicados** no site. Valores são informados apenas no WhatsApp.
- **Fluxo do aluno:** mensagem no WhatsApp → aula experimental com hora marcada → escolha entre mensal ou trimestral → horário fixo reservado.
- O site é uma página única, sem formulário, checkout, login ou área do aluno.
- **Terminologia:** "aula experimental" (não "aula grátis"), "horário" (não "turma"), "personal trainer", "hora marcada".
- **Unidade de hora:** horários usam `h` minúsculo, inclusive em contextos em caixa alta (`06:00h–22:00h`).

## Brand Commitments

- **Valores reais:** Confiança · Respeito · Ética · Profissionalismo.
- **Anti-Manifesto**, *O que você NÃO vai encontrar*:
  1. Revezar aparelho
  2. Implorar atenção do instrutor
  3. Academia lotada
  4. Fichinhas de treino
- **Contrapontos AJR aprovados** (um para cada item do Anti-Manifesto):
  1. Equipamento livre no seu horário
  2. Personal acompanhando cada série
  3. No máximo 7 alunos por horário
  4. Treino planejado para você
- **Voz:** direta, educada e segura, sem exagero promocional, gritaria de oferta ou jargão fitness agressivo. Fala com adulto que decide com calma.
- **Logo oficial:** `public/media/logo-ajr.svg` (monograma + wordmark "AJR compact gym" em um único arquivo).
- A parede interna com a assinatura "AIRTON JUNIOR" e o monograma é um elemento real de identidade do espaço.

## Evidence on Hand

Assets finais e aprovados em `public/media/` (congelados: nunca editar, recortar, recomprimir ou sobrescrever):

| Arquivo | Dimensões | Conteúdo |
|---|---|---|
| `hero-espaco.webp` | 1024×1024 | Térreo com mezanino ao fundo, banco ajustável em primeiro plano e luz natural no piso |
| `estrutura-bancos.webp` | 1440×1800 | Bancos ajustáveis, racks de halteres e espelhos |
| `estrutura-mezanino.webp` | 1440×1800 | Pavimento superior, máquinas e bike |
| `estrutura-piso.webp` | 1440×1512 | Vista aérea do piso emborrachado e equipamentos |
| `detalhe-parede-marca.webp` | 1440×1800 | Parede com "AIRTON JUNIOR" + monograma |
| `detalhe-puxadores.webp` | 1440×1800 | Painel organizado de puxadores e acessórios |
| `fachada-centro.webp` | 1440×1800 | Fachada de vidro com o monograma e "AJR GYM" |
| `fundador-airton.webp` | 1024×1024 | Retrato do fundador no espaço |
| `tour-espaco.mp4` | vertical, sem áudio | Tour pelo espaço |
| `tour-poster.webp` | 480×854 | Poster do tour |
| `logo-ajr.svg` | viewBox 1364×1523 | Logo oficial (`fill="currentColor"`) |

Referência visual interna (não publicar): `briefing/hero-ref.jpeg`.

**Ausentes: não fabricar.** Depoimentos, avaliações, preços, número de alunos ativos, anos de experiência, CREF/certificações, prêmios, nomes ou fotos dos demais personal trainers e antes/depois. Se algum desses itens for necessário, ele deve vir do cliente.

## Product Principles

1. **Atenção é o produto.** Tudo comunica acompanhamento próximo. O espaço é o meio, não o fim.
2. **Privacidade antes de volume.** O site nunca promete "a maior", "a mais completa" ou "para todos ao mesmo tempo".
3. **Conversão por conversa humana.** O caminho é sempre o WhatsApp, com uma mensagem educada e pronta, nunca um checkout.
4. **Mostrar, não prometer.** Fotos e vídeo reais do espaço, em cor natural, substituem adjetivos.

## Engineering Commitments

Objetivo estratégico: este projeto deve funcionar como **matriz premium limpa e reutilizável**.

- **Dados 100% desacoplados** em `src/data/brand.ts`: nome, endereço, horários, contatos, planos, anti-manifesto, valores, passos, navegação e metadados de mídia (src, alt, dimensões, enquadramento). Nenhum dado de negócio fica hard-coded em componentes.
- **Tema 100% desacoplado** via `@theme` no CSS (Tailwind v4), espelhando os tokens de `DESIGN.md`.
- Trocar de cliente deve exigir apenas novo `brand.ts`, novos tokens e novas mídias, sem reescrever seções.

## Accessibility & Inclusion

- Meta: WCAG 2.2 nível AA.
- `lang="pt-BR"`, hierarquia de títulos correta e `alt` descritivo em todas as fotos reais.
- Respeito obrigatório a `prefers-reduced-motion: reduce`: sem autoplay de vídeo e sem coreografia de scroll nesse modo.
- Alvos de toque ≥ 44×44px e foco visível em todos os elementos interativos.
- Links externos (WhatsApp, Instagram, Maps) identificados como tal para leitores de tela.
