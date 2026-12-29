// ============================================================
// COMPONENTE: FilamentCard
// ------------------------------------------------------------
// Renderiza um único card de filamento.
// Se houver imagem, exibe-a; caso contrário, mostra o ícone
// de carretel como fallback.
// ============================================================

import React, { useState } from 'react';
import './FilamentCard.css';

export default function FilamentCard({ filamento, posicao }) {
  const { nome, tipo, preco, precoPix, cor, imagem, especificacoes } = filamento;
  const [imagemErro, setImagemErro] = useState(false);

  const mostrarImagem = imagem && !imagemErro;

  return (
    <div
      className={`filament-card ${posicao}`}
      style={{ '--accent': cor }}
    >
      <div className="card-color-bar" />

      <div className="card-media">
        {mostrarImagem ? (
          <img
            src={imagem}
            alt={nome}
            className="card-imagem"
            onError={() => setImagemErro(true)}
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div className="spool-icon">
            <div className="inner-hole" />
          </div>
        )}
      </div>

      {/* NOME DO FILAMENTO — sempre visível */}
      <h3 className="card-nome" title={nome}>
        {nome}
      </h3>

      {/* Tipo do material */}
      <span className="card-tipo">{tipo}</span>

      <div className="card-preco">
        {preco} <small>/ 1kg</small>
      </div>
      <div className="card-preco-pix">{precoPix}</div>

      <div className="card-specs">
        <span><strong>Bico</strong> {especificacoes.bico}</span>
        <span><strong>Mesa</strong> {especificacoes.mesa}</span>
        <span><strong>Diâmetro</strong> {especificacoes.diametro}</span>
        <span><strong>Peso</strong> {especificacoes.peso}</span>
      </div>
    </div>
  );
}