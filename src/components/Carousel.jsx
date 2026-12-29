// ============================================================
// COMPONENTE: Carousel
// ------------------------------------------------------------
// Junta tudo:
//   - usa o hook useCarousel para a lógica (autoplay + drag)
//   - renderiza os FilamentCards nas posições corretas
//   - renderiza os dots indicadores
//   - trata eventos de mouse e touch para arrastar
// ============================================================

import React from 'react';
import { FILAMENTOS } from '../data/filaments';
import { useCarousel } from '../hooks/useCarousel';
import FilamentCard from './filamentCard';
import CarouselDots from './CarouselDots';
import './Carousel.css';

export default function Carousel({ tema }) {
  const {
    indiceAtual,
    irPara,
    aoIniciarArraste,
    aoFinalizarArraste,
    posicaoRelativa,
  } = useCarousel(FILAMENTOS.length);

  // ---- Handlers de mouse -----------------------------------
  const handleMouseDown = (e) => {
    e.preventDefault();
    aoIniciarArraste(e.clientX);
  };

  const handleMouseUp = (e) => {
    aoFinalizarArraste(e.clientX);
  };

  const handleMouseLeave = (e) => {
    // Se o usuário soltar o mouse fora do track, finaliza o arraste
    aoFinalizarArraste(e.clientX);
  };

  // ---- Handlers de touch -----------------------------------
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      aoIniciarArraste(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e) => {
    if (e.changedTouches.length === 1) {
      aoFinalizarArraste(e.changedTouches[0].clientX);
    }
  };

  // ---- Clique em um dot ------------------------------------
  const handleDotClick = (idx) => {
    irPara(idx);
  };

  return (
    <div className="carousel-container" data-theme={tema}>
      {/* Área do track (onde o usuário arrasta) */}
      <div
        className="carousel-track"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onDragStart={(e) => e.preventDefault()}
      >
        {FILAMENTOS.map((filamento, idx) => (
          <FilamentCard
            key={filamento.id}
            filamento={filamento}
            posicao={posicaoRelativa(idx)}
          />
        ))}
      </div>

      {/* Indicadores */}
      <CarouselDots
        total={FILAMENTOS.length}
        indiceAtual={indiceAtual}
        aoClicar={handleDotClick}
      />
    </div>
  );
}