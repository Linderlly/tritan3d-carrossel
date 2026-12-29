// ============================================================
// HOOK PERSONALIZADO: useTheme
// ------------------------------------------------------------
// Gerencia o tema claro/escuro da aplicação:
//   - Detecta preferência do sistema operacional
//   - Persiste escolha do usuário no localStorage
//   - Aplica data-theme no <html> para o CSS reagir
// ============================================================

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'tritan-theme';

export function useTheme() {
  // Inicializa com o valor salvo ou preferência do sistema
  const [tema, setTema] = useState(() => {
    // Tenta ler do localStorage primeiro
    if (typeof window !== 'undefined') {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo === 'light' || salvo === 'dark') return salvo;

      // Se não há preferência salva, usa a do sistema
      const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefereEscuro ? 'dark' : 'light';
    }
    return 'dark'; // fallback padrão
  });

  // Aplica o tema no elemento <html> sempre que mudar
  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    localStorage.setItem(STORAGE_KEY, tema);
  }, [tema]);

  // Alterna entre claro e escuro
  const alternarTema = useCallback(() => {
    setTema((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { tema, alternarTema, ehEscuro: tema === 'dark' };
}