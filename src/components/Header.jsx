// ============================================================
// COMPONENTE: Header
// ------------------------------------------------------------
// Exibe "Tritan 3D" com um feixe de luz colorido que atravessa
// o texto continuamente da esquerda para a direita.
//
// Estrutura:
//   <h1 class="brand-name">
//     ├── <span class="brand-text">   → texto base (cor sólida)
//     └── <span class="brand-light">  → texto colorido que desliza
// ============================================================

import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="app-header">
      <h1 className="brand-name" aria-label="Tritan 3D">
        <span className="brand-text">TRITAN3D</span>
        <span className="brand-light" aria-hidden="true">TRITAN3D</span>
      </h1>
    </header>
  );
}