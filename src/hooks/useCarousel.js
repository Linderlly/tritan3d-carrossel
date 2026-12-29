// ============================================================
// HOOK PERSONALIZADO: useCarousel
// ------------------------------------------------------------
// Lógica central do carrossel:
//   - índice atual, navegação (próximo/anterior/irPara)
//   - autoplay que roda sempre, mas pausa durante arraste
//   - posição relativa de cada card com escala progressiva
//     até 3 posições de cada lado (ativo, ±1, ±2, ±3)
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react';

const AUTOPLAY_INTERVALO = 4500;
const LIMIAR_ARRASTE = 50;

export function useCarousel(totalItens) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [estaArrastando, setEstaArrastando] = useState(false);

  const inicioX = useRef(0);
  const autoplayRef = useRef(null);
  const estaArrastandoRef = useRef(false);
  const indiceRef = useRef(0);

  useEffect(() => {
    indiceRef.current = indiceAtual;
  }, [indiceAtual]);

  // ---- Navegação básica ------------------------------------
  const irPara = useCallback(
    (indice) => {
      const total = totalItens;
      setIndiceAtual(((indice % total) + total) % total);
    },
    [totalItens]
  );

  const proximo = useCallback(() => {
    irPara(indiceRef.current + 1);
  }, [irPara]);

  const anterior = useCallback(() => {
    irPara(indiceRef.current - 1);
  }, [irPara]);

  // ---- Autoplay --------------------------------------------
  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      if (!estaArrastandoRef.current) {
        setIndiceAtual((prev) => (prev + 1) % totalItens);
      }
    }, AUTOPLAY_INTERVALO);

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
        autoplayRef.current = null;
      }
    };
  }, [totalItens]);

  // ---- Drag (mouse + touch) --------------------------------
  const aoIniciarArraste = useCallback((clientX) => {
    estaArrastandoRef.current = true;
    setEstaArrastando(true);
    inicioX.current = clientX;
  }, []);

  const aoFinalizarArraste = useCallback(
    (clientX) => {
      if (!estaArrastandoRef.current) return;

      estaArrastandoRef.current = false;
      setEstaArrastando(false);

      const delta = clientX - inicioX.current;
      if (Math.abs(delta) > LIMIAR_ARRASTE) {
        if (delta < 0) {
          setIndiceAtual((prev) => (prev + 1) % totalItens);
        } else {
          setIndiceAtual((prev) => (prev - 1 + totalItens) % totalItens);
        }
      }
    },
    [totalItens]
  );

  // ---- Posição relativa com escala progressiva -------------
  // Retorna: 'ativo' | 'anterior' | 'proximo' |
  //          'anterior2' | 'proximo2' |
  //          'anterior3' | 'proximo3' | 'oculto'
  const posicaoRelativa = useCallback(
    (indice) => {
      const total = totalItens;
      let diff = (indice - indiceAtual + total) % total;
      if (diff > total / 2) diff -= total;

      if (diff === 0) return 'ativo';
      if (diff === -1) return 'anterior';
      if (diff === 1) return 'proximo';
      if (diff === -2) return 'anterior2';
      if (diff === 2) return 'proximo2';
      if (diff === -3) return 'anterior3';
      if (diff === 3) return 'proximo3';
      return 'oculto';
    },
    [indiceAtual, totalItens]
  );

  return {
    indiceAtual,
    irPara,
    proximo,
    anterior,
    estaArrastando,
    aoIniciarArraste,
    aoFinalizarArraste,
    posicaoRelativa,
  };
}