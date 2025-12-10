import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';


ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function GraficoSpese({ spese = [] }) {
  const [isDark, setIsDark] = useState(true);


  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.body.classList.contains('dark-mode'));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    
    return () => observer.disconnect();
  }, []);

  const totale = spese.reduce((s, it) => s + Number(it.importo || 0), 0);


  const textColor = isDark ? '#f1f5f9' : '#0f172a';
  const gridColor = isDark ? '#334155' : '#e2e8f0';
  const secondaryTextColor = isDark ? '#94a3b8' : '#475569';

  
  const spesePerTag = spese.reduce((acc, spesa) => {
    const tag = spesa.tag || ' Altro';
    acc[tag] = (acc[tag] || 0) + Number(spesa.importo || 0);
    return acc;
  }, {});

  
  const pieColors = [
    'rgba(99, 102, 241, 0.8)',   // Indigo
    'rgba(139, 92, 246, 0.8)',   // Purple
    'rgba(236, 72, 153, 0.8)',   // Pink
    'rgba(59, 130, 246, 0.8)',   // Blue
    'rgba(16, 185, 129, 0.8)',   // Green
    'rgba(251, 146, 60, 0.8)',   // Orange
    'rgba(245, 158, 11, 0.8)',   // Amber
    'rgba(20, 184, 166, 0.8)',   // Teal
    'rgba(168, 85, 247, 0.8)',   // Violet
    'rgba(14, 165, 233, 0.8)',   // Sky
  ];

  const pieBorderColors = pieColors.map(color => color.replace('0.8', '1'));

  // Dati per il grafico a torta
  const pieData = {
    labels: Object.keys(spesePerTag),
    datasets: [
      {
        label: 'Importo (€)',
        data: Object.values(spesePerTag),
        backgroundColor: pieColors,
        borderColor: pieBorderColors,
        borderWidth: 2,
        hoverOffset: 10,
      },
    ],
  };

  // Prepara dati per il grafico a barre (ultime 10 spese)
  const ultimeSpeseLimit = spese.slice(0, 10).reverse();
  const barData = {
    labels: ultimeSpeseLimit.map((s, i) => s.descrizione || `Spesa ${i + 1}`),
    datasets: [
      {
        label: 'Importo (€)',
        data: ultimeSpeseLimit.map((s) => Number(s.importo || 0)),
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 2,
        borderRadius: 8,
        hoverBackgroundColor: 'rgba(139, 92, 246, 0.8)',
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: textColor,
          font: { size: 13, weight: '600', family: 'Inter, sans-serif' },
          padding: 15,
          usePointStyle: true,
        }
      },
      title: {
        display: true,
        text: 'Ultime 10 Spese',
        color: textColor,
        font: { size: 18, weight: '700', family: 'Inter, sans-serif' },
        padding: { top: 10, bottom: 20 }
      },
      tooltip: {
        backgroundColor: isDark ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        titleColor: textColor,
        bodyColor: textColor,
        borderColor: gridColor,
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: { size: 14, weight: '600' },
        bodyFont: { size: 13 },
        callbacks: {
          label: function(context) {
            return ' ' + context.parsed.y.toFixed(2) + ' €';
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { 
          color: secondaryTextColor,
          font: { size: 12 },
          callback: function(value) {
            return value + ' €';
          }
        },
        grid: { 
          color: gridColor,
          drawBorder: false
        }
      },
      x: {
        ticks: { 
          color: secondaryTextColor,
          font: { size: 12 },
          maxRotation: 45,
          minRotation: 0
        },
        grid: { 
          display: false
        }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: textColor,
          font: { size: 12, weight: '600', family: 'Inter, sans-serif' },
          padding: 12,
          usePointStyle: true,
          pointStyle: 'circle',
        }
      },
      title: {
        display: true,
        text: 'Distribuzione per Categoria',
        color: textColor,
        font: { size: 18, weight: '700', family: 'Inter, sans-serif' },
        padding: { top: 10, bottom: 20 }
      },
      tooltip: {
        backgroundColor: isDark ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        titleColor: textColor,
        bodyColor: textColor,
        borderColor: gridColor,
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: { size: 14, weight: '600' },
        bodyFont: { size: 13 },
        callbacks: {
          label: function(context) {
            const value = context.parsed;
            const percentage = ((value / totale) * 100).toFixed(1);
            return ' ' + context.label + ': ' + value.toFixed(2) + ' € (' + percentage + '%)';
          }
        }
      }
    },
  };

  if (!spese.length) {
    return (
      <div className="empty-state">
        <h3 style={{marginBottom:'1rem',fontSize:'1.8rem',fontWeight:700}}>📊 Statistiche</h3>
        <p style={{fontSize:'1.1rem',marginBottom:'0.5rem'}}>Nessuna spesa da visualizzare.</p>
        <p style={{color:'var(--text-secondary)',fontSize:'0.95rem'}}>Aggiungi delle spese per vedere grafici e statistiche dettagliate!</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h3 style={{marginBottom:'2rem',fontSize:'2.2rem',fontWeight:700}}>📊 Statistiche e Analisi</h3>
      
      {/* Stats Grid */}
      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))',
        gap:'1.5rem',
        marginBottom:'2.5rem'
      }}>
        <div className="stat-card-hover" style={{
          background:'var(--bg-card)',
          padding:'1.8rem',
          borderRadius:'16px',
          border:'1px solid var(--border-color)',
          boxShadow:'0 4px 6px -1px var(--shadow)',
          transition:'all 0.3s ease',
          cursor:'pointer'
        }}>
          <div style={{color:'var(--text-secondary)',fontSize:'0.75rem',textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:'0.75rem',fontWeight:600}}>
            📝 Numero Spese
          </div>
          <div style={{fontSize:'2.8rem',fontWeight:700,color:'var(--primary-color)',lineHeight:1}}>
            {spese.length}
          </div>
          <div style={{color:'var(--text-secondary)',fontSize:'0.85rem',marginTop:'0.5rem'}}>
            spese registrate
          </div>
        </div>
        
        <div className="stat-card-hover" style={{
          background:'var(--bg-card)',
          padding:'1.8rem',
          borderRadius:'16px',
          border:'1px solid var(--border-color)',
          boxShadow:'0 4px 6px -1px var(--shadow)',
          transition:'all 0.3s ease',
          cursor:'pointer'
        }}>
          <div style={{color:'var(--text-secondary)',fontSize:'0.75rem',textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:'0.75rem',fontWeight:600}}>
            💰 Totale
          </div>
          <div style={{fontSize:'2.8rem',fontWeight:700,color:'var(--success-color)',lineHeight:1}}>
            {totale.toFixed(2)} €
          </div>
          <div style={{color:'var(--text-secondary)',fontSize:'0.85rem',marginTop:'0.5rem'}}>
            spesa totale
          </div>
        </div>
        
        <div className="stat-card-hover" style={{
          background:'var(--bg-card)',
          padding:'1.8rem',
          borderRadius:'16px',
          border:'1px solid var(--border-color)',
          boxShadow:'0 4px 6px -1px var(--shadow)',
          transition:'all 0.3s ease',
          cursor:'pointer'
        }}>
          <div style={{color:'var(--text-secondary)',fontSize:'0.75rem',textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:'0.75rem',fontWeight:600}}>
            📊 Media
          </div>
          <div style={{fontSize:'2.8rem',fontWeight:700,color:'var(--secondary-color)',lineHeight:1}}>
            {(totale / spese.length).toFixed(2)} €
          </div>
          <div style={{color:'var(--text-secondary)',fontSize:'0.85rem',marginTop:'0.5rem'}}>
            per spesa
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit, minmax(450px, 1fr))',
        gap:'2rem',
        marginTop:'2rem'
      }}>
        <div className="chart-card-hover" style={{
          background:'var(--bg-card)',
          padding:'2rem',
          borderRadius:'16px',
          border:'1px solid var(--border-color)',
          boxShadow:'0 4px 6px -1px var(--shadow)',
          transition:'all 0.3s ease'
        }}>
          <Bar data={barData} options={barOptions} />
        </div>
        
        <div className="chart-card-hover" style={{
          background:'var(--bg-card)',
          padding:'2rem',
          borderRadius:'16px',
          border:'1px solid var(--border-color)',
          boxShadow:'0 4px 6px -1px var(--shadow)',
          display:'flex',
          justifyContent:'center',
          alignItems:'center',
          transition:'all 0.3s ease'
        }}>
          <div style={{maxWidth:'450px',width:'100%'}}>
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
