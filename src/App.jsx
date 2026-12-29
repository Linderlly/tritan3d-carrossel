// ============================================================
// COMPONENTE: App
// ------------------------------------------------------------
// Estrutura geral:
//   - Cabeçalho com nome "Tritan 3D" e efeito de luz
//   - Botão de alternância de tema
//   - Carrossel de filamentos
//   - Botão para o site oficial
// ============================================================

import React from 'react';
import Header from './components/Header';
import Carousel from './components/Carousel';
import { SITE_OFICIAL } from './data/filaments';
import { useTheme } from './hooks/useTheme';
import './App.css';

export default function App() {
  const { tema, alternarTema, ehEscuro } = useTheme();

  return (
    <main className="app">
      <button
        className="theme-toggle"
        onClick={alternarTema}
        aria-label={ehEscuro ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
        title={ehEscuro ? 'Modo claro' : 'Modo escuro'}
      >
        {ehEscuro ? '☀️' : '🌙'}
      </button>

      <Header />

      <Carousel tema={tema} />

      <div className="cta-section">
        <a
          href={SITE_OFICIAL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-official"
        >
          <svg viewBox="0 0 24 24">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          Acessar Site Oficial
        </a>
      </div>
    </main>
  );
}