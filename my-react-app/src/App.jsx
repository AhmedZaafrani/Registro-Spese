import React, { useState, useEffect } from 'react';
import PocketBase from 'pocketbase';
import FormSpesa from './components/FormSpesa';
import ListaSpese from './components/ListaSpese';
import GraficoSpese from './components/GraficoSpese';
import './App.css';

// Initialize PocketBase
const pb = new PocketBase('http://127.0.0.1:8090');


function App() {
  const [vistaCorrente, setVistaCorrente] = useState('spese'); // 'spese' o 'grafico'
  const [spese, setSpese] = useState([]);
  const [darkMode, setDarkMode] = useState(true);

  // Toggle dark/light mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Fetch initial 
  useEffect(() => {
    async function fetchSpese() {
      try {
        const records = await pb.collection('Spese').getFullList({
          sort: '-created',
        });
        setSpese(records);
      } catch (error) {
        
        if (error.isAbort) {
          return;
        }
        console.error("Failed to fetch expenses:", error);
        alert("Errore nel caricamento delle spese. Assicurati che la collezione 'Spese' esista e che il server PocketBase sia in esecuzione.");
      }
    }
    fetchSpese();
  }, []);

  // aggiunge una spesa (POST)
  async function aggiungiSpesa(nuovaSpesa) {
    try {
      // 'nuovaSpesa' should be an object like { Descrizione: 'Caffè', Importo: 1.5 }
      console.log("Sending to PocketBase:", nuovaSpesa);
      const record = await pb.collection('Spese').create(nuovaSpesa);
      console.log("Record created:", record);
      // Add the new record to the top of the list
      setSpese((prev) => [record, ...prev]);
    } catch (error) {
      console.error("Failed to add expense:", error);
      console.error("Error details:", error.response);
      alert("Errore nell'aggiunta della spesa: " + (error.message || "Errore sconosciuto"));
    }
  }

  // elimina per id (DELETE)
  async function eliminaSpesa(id) {
    try {
      await pb.collection('Spese').delete(id);
      setSpese((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Failed to delete expense:", error);
      alert("Errore nell'eliminazione della spesa.");
    }
  }

  return (
    <div className="App">
      {/* Theme Toggle Button */}
      <button 
        onClick={() => setDarkMode(!darkMode)}
        style={{
          position: 'fixed',
          top: '1rem',
          right: '1rem',
          padding: '0.75rem 1rem',
          fontSize: '1.2rem',
          borderRadius: '50px',
          background: 'var(--bg-card)',
          color: 'var(--text-primary)',
          cursor: 'pointer',
          boxShadow: '0 4px 6px -1px var(--shadow)',
          border: '1px solid var(--border-color)',
          transition: 'all 0.3s ease',
          zIndex: 1000
        }}
        title={darkMode ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      {/* Navigation */}
      <nav>
        <button onClick={() => setVistaCorrente('spese')}>
          📝 Gestione Spese
        </button>
        <button onClick={() => setVistaCorrente('grafico')}>
          📊 Statistiche
        </button>
      </nav>

      {/* Contenuto Dinamico */}
      {vistaCorrente === 'spese' && (
        <div>
          {/* Passiamo solo la funzione, il form gestirà i dati da inviare */}
          <FormSpesa onAggiungi={aggiungiSpesa} />
          <ListaSpese spese={spese} onElimina={eliminaSpesa} />
        </div>
      )}

      {vistaCorrente === 'grafico' && (
        <div>
          <GraficoSpese spese={spese} />
        </div>
      )}
    </div>
  );
}

export default App;