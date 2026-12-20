# AJR Compact Gym — Regras Permanentes do Projeto (`CLAUDE.md`)

Este arquivo define a hierarquia técnica e visual do projeto **AJR Compact Gym** e atua como trava anti-conflito entre todas as skills instaladas (Impeccable, Taste Skill, GSAP, Emil Kowalski e Scrolltide). Em caso de divergência entre qualquer skill e este documento, **este documento vence sempre**.

---

## 1. Hierarquia de Design (Autoridade Máxima)

1. **`PRODUCT.md`**, **`DESIGN.md`** e a imagem de referência do Hero em **`briefing/hero-ref.jpeg`** possuem autoridade máxima sobre arquitetura de informação, direção de arte, tipografia, proporções e composição.
2. **Ignorar `house-style.md` genérico** (ou paletas/layouts padrão) de qualquer skill (incluindo `scrolltide-ai-studio`, `design-taste-frontend` ou presets do `impeccable`). Use as skills apenas para método, rigor visual, performance, coreografia e qualidade de código — nunca para substituir a identidade da AJR Compact Gym.
3. A pasta `briefing/` é material de referência interno e **nunca** deve ser copiada para `public/` nem incluída no build final (`dist/`).

---

## 2. Motor Único de Animação (GSAP + Lenis)

- Utilize **exclusivamente GSAP (`gsap` + `@gsap/react`) + Lenis** para toda animação e rolagem suave.
- **Sobrescreva qualquer recomendação de `motion/react` ou `framer-motion`** vinda da `design-taste-frontend` (Taste Skill) ou de outras skills. Não instale `framer-motion`, `motion` ou motores paralelos.
- **Regras obrigatórias de ciclo de vida e performance:**
  - Todo setup GSAP em React deve usar `useGSAP()` (com escopo adequado) para limpeza automática ao desmontar.
  - Use `gsap.matchMedia()` para adaptar/simplificar animações em mobile e respeitar obrigatoriamente `(prefers-reduced-motion: reduce)`.
  - Anime apenas propriedades compostas na GPU: **`transform`** (`x`, `y`, `scale`, `rotate`) e **`opacity`** (evite animar `width`, `height`, `top`, `left`, `margin`, `padding`, `filter` pesado ou propriedades que causem layout thrashing).

---

## 3. Identidade Visual e Anti-Slop

- **Paleta fiel à marca:**
  - Preto carbono: `#080809`
  - Grafite / carvão arquitetônico (superfícies e bordas sutis)
  - Off-white quente: `#F4F2EC`
  - Prata / cinza metálico neutro para hierarquia secundária
- **Fotografia real em cor natural:** todas as fotos reais da academia devem preservar suas **cores naturais** e iluminação original. **Nunca** aplicar filtro preto e branco lavado (`grayscale`), desaturação artificial ou overlays que matem a luz quente do espaço.
- **Ícones:** usar **exclusivamente `@phosphor-icons/react`**.
- **Proibições absolutas (anti-slop):**
  - Proibido usar emojis na interface.
  - Proibido instalar ou importar `lucide-react` ou bibliotecas de componentes prontos genéricos.
  - Proibido usar gradientes neon, brilhos roxos/ciano de IA, glassmorphism exagerado ou cards genéricos estilo SaaS.

---

## 4. Assets Congelados (`public/media/`)

- Todos os arquivos dentro de **`public/media/`** são **assets finais aprovados**.
- **Nunca** re-edite, recorte destrutivamente, re-comprima ou sobrescreva arquivos de `public/media/` durante o desenvolvimento de páginas e componentes.
- Para ajustar enquadramento responsivo em tela, utilize exclusivamente CSS (`object-cover`, `object-position`, `aspect-*`, containers com `overflow-hidden`).

---

## 5. Qualidade Obrigatória e Disciplina de Escopo

- **Validação obrigatória após cada rodada de código:** execute sempre:
  ```bash
  npx tsc --noEmit
  npm run build
  ```
  Nenhum bloco de trabalho está concluído enquanto houver erros de TypeScript ou de build.
- **Escopo estrito:** não modifique arquivos, dependências, configurações ou assets fora do escopo explicitamente solicitado na tarefa atual.

---

## 6. Fluxo de Git e Commits Organizados

- Sempre que for solicitado subir alterações para o GitHub (`origin`), **não agrupe tudo em um único commit genérico**.
- Analise `git status` e `git diff`, separe os arquivos alterados por responsabilidade/etapa lógica (ex.: configuração, estilos/tokens, componentes, seções, animações, mídia, documentação) e crie **commits atômicos em Conventional Commits** (`feat:`, `fix:`, `chore:`, `style:`, `docs:`, `assets:`) antes de executar o `git push`.
- Verifique sempre que `.claude/`, `.agent/`, `.agents/`, `briefing/`, `node_modules/`, `dist/` e arquivos `.env*` não estejam rastreados.
