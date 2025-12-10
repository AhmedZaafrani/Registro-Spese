import React from 'react';

const TAG_COLORI = {
  '🍕 Cibo': '#ef4444',
  '🚗 Trasporti': '#3b82f6',
  '🏠 Casa': '#8b5cf6',
  '🎮 Svago': '#ec4899',
  '💊 Salute': '#10b981',
  '📚 Istruzione': '#f59e0b',
  '👕 Abbigliamento': '#06b6d4',
  '💼 Lavoro': '#6366f1',
  '🎁 Regali': '#d946ef',
  '📱 Tecnologia': '#14b8a6',
  '✨ Altro': '#64748b',
};

export default function ListaSpese({ spese = [], onElimina }) {
  if (!spese.length) return <div className="empty-state">Nessuna spesa registrata. Inizia aggiungendone una!</div>;

  return (
    <ul>
      {spese.map((s) => {
        const tagColor = TAG_COLORI[s.tag] || '#64748b';
        return (
          <li key={s.id}>
            <div style={{flex:1}}>
              <div style={{display:'flex',alignItems:'center',gap:'0.75rem',marginBottom:'0.5rem'}}>
                <strong style={{fontSize:'1.1rem'}}>
                  {s.descrizione}
                </strong>
                {s.tag && (
                  <span style={{
                    padding:'0.25rem 0.75rem',
                    fontSize:'0.75rem',
                    fontWeight:600,
                    borderRadius:'20px',
                    background:`${tagColor}20`,
                    color:tagColor,
                    border:`1px solid ${tagColor}40`,
                    whiteSpace:'nowrap'
                  }}>
                    {s.tag}
                  </span>
                )}
              </div>
              <div style={{fontSize:'0.85em',color:'var(--text-secondary)'}}>
                {new Date(s.created).toLocaleString('it-IT', {
                  day: '2-digit',
                  month: '2-digit', 
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
            <div style={{fontWeight:'bold',fontSize:'1.3rem',color:'var(--success-color)'}}>
              {s.importo.toFixed(2)} €
            </div>
            <button onClick={() => onElimina && onElimina(s.id)}>🗑️ Elimina</button>
          </li>
        );
      })}
    </ul>
  );
}
