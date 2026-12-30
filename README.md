# Tritan 3D — Carrossel de Filamentos

Projeto básico de carrossel para demonstrar filamentos de uma empresa, onde os produtos ficam passando como um catálogo.

## Tecnologias

- React 18
- Vite 5
- JavaScript (JSX) e CSS

## Como rodar localmente

```bash
npm install
npm run dev
```

## Build e deploy

O projeto é publicado no GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`), com `base: '/tritan3d-carrossel/'` configurado no `vite.config.ts`.

```bash
npm run build
```

## Estrutura

- `src/components/` — componentes do carrossel (ex.: `FilamentCard`)
- `src/data/` — dados dos filamentos exibidos
- `src/hooks/` — hooks da interface
- `src/assets/` — imagens e recursos visuais

---

Desenvolvido por [Linderlly Santana](https://github.com/Linderlly) — Engenheira de Software.
