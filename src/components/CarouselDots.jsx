// ============================================================
// COMPONENTE: CarouselDots
// ------------------------------------------------------------
// Renderiza os pontinhos indicadores na parte inferior.
// Clicar em um ponto leva diretamente ao card correspondente.
// ============================================================

import React from 'react';
import './CarouselDots.css';

export default function CarouselDots({ total, indiceAtual, aoClicar }) {
  return (
    <div className="carousel-dots">
      {Array.from({ length: total }).map((_, idx) => (
        <button
          key={idx}
          className={`dot ${idx === indiceAtual ? 'active' : ''}`}
          onClick={() => aoClicar(idx)}
          aria-label={`Ir para filamento ${idx + 1}`}
        />
      ))}
    </div>
  );
}