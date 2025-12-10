import React, { useState } from 'react';

const TAG_DISPONIBILI = [
  { nome: '🍕 Cibo', colore: '#ef4444' },
  { nome: '🚗 Trasporti', colore: '#3b82f6' },
  { nome: '🏠 Casa', colore: '#8b5cf6' },
  { nome: '🎮 Svago', colore: '#ec4899' },
  { nome: '💊 Salute', colore: '#10b981' },
  { nome: '📚 Istruzione', colore: '#f59e0b' },
  { nome: '👕 Abbigliamento', colore: '#06b6d4' },
  { nome: '💼 Lavoro', colore: '#6366f1' },
  { nome: '🎁 Regali', colore: '#d946ef' },
  { nome: '📱 Tecnologia', colore: '#14b8a6' },
  { nome: '✨ Altro', colore: '#64748b' },
];

export default function FormSpesa({ onAggiungi }) {
  const [descrizione, setDescrizione] = useState('');
  const [importo, setImporto] = useState('');
  const [tagSelezionato, setTagSelezionato] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!descrizione || !importo) return;
    const nuova = {
      descrizione: descrizione.trim(),
      importo: Number(importo),
      tag: tagSelezionato || '✨ Altro',
    };
    onAggiungi && onAggiungi(nuova);
    setDescrizione('');
    setImporto('');
    setTagSelezionato('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{marginBottom:'1.5rem',fontSize:'1.5rem',fontWeight:700}}>➕ Nuova Spesa</h2>
      
      <input
        placeholder="Descrizione (es. Caffè, Pranzo...)"
        value={descrizione}
        onChange={(e) => setDescrizione(e.target.value)}
      />
      
      <input
        placeholder="Importo"
        type="number"
        step="0.01"
        value={importo}
        onChange={(e) => setImporto(e.target.value)}
      />

      {/* Tag Selector */}
      <div style={{marginBottom:'1rem'}}>
        <label style={{
          display:'block',
          marginBottom:'0.75rem',
          fontSize:'0.9rem',
          fontWeight:600,
          color:'var(--text-secondary)'
        }}>
          Categoria
        </label>
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(140px, 1fr))',
          gap:'0.5rem'
        }}>
          {TAG_DISPONIBILI.map((tag) => (
            <button
              key={tag.nome}
              type="button"
              onClick={() => setTagSelezionato(tag.nome)}
              style={{
                padding:'0.75rem 0.5rem',
                fontSize:'0.85rem',
                fontWeight:600,
                border: tagSelezionato === tag.nome ? `2px solid ${tag.colore}` : '2px solid var(--border-color)',
                borderRadius:'10px',
                background: tagSelezionato === tag.nome ? `${tag.colore}20` : 'var(--bg-input)',
                color: tagSelezionato === tag.nome ? tag.colore : 'var(--text-primary)',
                cursor:'pointer',
                transition:'all 0.2s ease',
                whiteSpace:'nowrap',
                overflow:'hidden',
                textOverflow:'ellipsis'
              }}
              onMouseEnter={(e) => {
                if (tagSelezionato !== tag.nome) {
                  e.currentTarget.style.borderColor = tag.colore;
                  e.currentTarget.style.transform = 'scale(1.02)';
                }
              }}
              onMouseLeave={(e) => {
                if (tagSelezionato !== tag.nome) {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.transform = 'scale(1)';
                }
              }}
            >
              {tag.nome}
            </button>
          ))}
        </div>
        {tagSelezionato && (
          <div style={{
            marginTop:'0.5rem',
            fontSize:'0.85rem',
            color:'var(--text-secondary)',
            display:'flex',
            alignItems:'center',
            gap:'0.5rem'
          }}>
            Selezionato: <span style={{fontWeight:600,color:'var(--text-primary)'}}>{tagSelezionato}</span>
            <button
              type="button"
              onClick={() => setTagSelezionato('')}
              style={{
                padding:'0.25rem 0.5rem',
                fontSize:'0.75rem',
                border:'none',
                borderRadius:'6px',
                background:'var(--danger-color)',
                color:'white',
                cursor:'pointer'
              }}
            >
              Rimuovi
            </button>
          </div>
        )}
      </div>
      
      <button type="submit">✓ Aggiungi Spesa</button>
    </form>
  );
}
