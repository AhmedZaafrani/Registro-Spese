# 💰 Registro Spese - Gestionale Spese Personali

Un'applicazione moderna e completa per il tracciamento delle spese, costruita con React e PocketBase. Tieni traccia delle tue spese con categorie personalizzate, visualizza i tuoi pattern di spesa con grafici interattivi e scegli tra eleganti temi chiaro e scuro.

![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)
![PocketBase](https://img.shields.io/badge/PocketBase-0.26.4-b8dbe4?logo=pocketbase)
![Chart.js](https://img.shields.io/badge/Chart.js-4.5.1-ff6384?logo=chartdotjs)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## ✨ Caratteristiche

### 🎨 UI/UX Moderna
- **Doppio Tema**: Passa facilmente tra tema scuro ed elegante tema chiaro
- **Design Responsive**: Funziona perfettamente su desktop, tablet e dispositivi mobili
- **Animazioni Fluide**: Transizioni raffinate ed effetti hover per un'esperienza premium
- **Navigazione Intuitiva**: Interfaccia pulita con emoji per una navigazione immediata

### 📊 Gestione Spese
- **Inserimento Rapido**: Aggiungi spese con descrizione, importo e categoria in pochi secondi
- **11 Categorie Predefinite**: Include Cibo 🍕, Trasporti 🚗, Casa 🏠, Svago 🎮, Salute 💊 e altro
- **Tag Visivi**: Badge colorati per le categorie per una facile identificazione
- **Aggiornamenti Istantanei**: Sincronizzazione in tempo reale con il backend PocketBase
- **Eliminazione Semplice**: Rimuovi spese con un singolo click

### 📈 Analisi e Visualizzazione
- **Grafici Interattivi**: Bellissimi grafici a barre e a torta realizzati con Chart.js
- **Dashboard Statistiche**: Monitora totale spese, numero transazioni e media di spesa
- **Suddivisione per Categoria**: Visualizza la distribuzione delle spese tra le varie categorie
- **Attività Recente**: Visualizza le tue ultime 10 spese in un grafico a barre
- **Grafici Adattivi**: I colori dei grafici si adattano automaticamente al tema scelto

## 🚀 Getting Started

### 💾 Backend Robusto
- **PocketBase**: Database SQLite leggero con REST API integrata
- **Nessuna Configurazione Complessa**: Avvia con un singolo file binario
- **Pannello Admin**: Interfaccia web per la gestione del database su `localhost:8090/_/`
- **Persistenza Automatica**: Tutte le spese salvate in modo sicuro nel database

---

## 🚀 Guida Rapida

### Prerequisiti

- **Node.js** (v16 o superiore)
- **npm** o **yarn**
- Binario **PocketBase** (già incluso nel progetto)

### Installazione

1. **Clona il repository**
   ```bash
   git clone https://github.com/AhmedZaafrani/Registro-Spese.git
   cd Registro-Spese
   ```

2. **Installa le dipendenze frontend**
   ```bash
   cd my-react-app
   npm install
   ```

3. **Configura PocketBase**
   
   Il binario PocketBase è già incluso nella root del progetto. Devi configurare il database:

   ```bash
   cd ..
   chmod +x pocketbase
   ./pocketbase serve
   ```

4. **Crea lo schema del database**
   
   - Apri il browser e vai su `http://127.0.0.1:8090/_/`
   - Crea il tuo account admin (solo la prima volta)
   - Vai su **Collections** → **+ New Collection**
   - Crea una collezione chiamata `Spese` con i seguenti campi:
     - `descrizione` (tipo: text, richiesto)
     - `importo` (tipo: number, richiesto)
     - `tag` (tipo: text, opzionale)
   - Nelle **API Rules**, imposta tutti i permessi a vuoto (`""`) per accesso pubblico, oppure configura l'autenticazione secondo necessità

5. **Avvia il server di sviluppo**
   
   Apri una nuova finestra del terminale:
   ```bash
   cd my-react-app
   npm run dev
   ```

6. **Accedi all'applicazione**
   
   Apri il browser e visita `http://localhost:5173`

## 💻 Utilizzo

### Aggiungere una Spesa

1. Clicca sulla scheda **📝 Gestione Spese**
2. Compila i dettagli della spesa:
   - **Descrizione**: es. "Caffè", "Pranzo", "Benzina"
   - **Importo**: Inserisci l'importo in euro
   - **Categoria**: Seleziona tra le 11 categorie predefinite
3. Clicca **✓ Aggiungi Spesa** per salvare

### Visualizzare le Statistiche

1. Clicca sulla scheda **📊 Statistiche**
2. Visualizza le analisi delle tue spese:
   - Numero totale di spese
   - Importo totale speso
   - Importo medio per spesa
   - Grafico a barre delle spese recenti
   - Grafico a torta della distribuzione per categoria

### Cambiare Tema

Clicca il pulsante di cambio tema (☀️/🌙) nell'angolo in alto a destra per passare tra modalità chiara e scura.

### Gestire le Spese

- **Visualizza spese**: Tutte le spese sono elencate con descrizione, tag categoria, timestamp e importo
- **Elimina spesa**: Clicca il pulsante 🗑️ **Elimina** su qualsiasi card di spesa

## 🛠️ Stack Tecnologico

### Frontend
- **React 19.2.0**: React moderno con hooks per la gestione dello stato
- **Vite 7.2.4**: Build tool e dev server ultrarapido
- **Chart.js 4.5.1**: Grafici bellissimi e responsive
- **React-ChartJS-2 5.3.1**: Wrapper React per Chart.js

### Backend
- **PocketBase 0.26.4**: Database embedded con subscriptions real-time e REST API
- Database SQLite per la persistenza dei dati

### Styling
- CSS personalizzato con variabili CSS per il cambio tema
- Sfondi gradient moderni
- Effetti glassmorphism
- Layout grid responsive

## 📁 Struttura del Progetto

```
Registro-Spese/
├── my-react-app/              # Applicazione frontend React
│   ├── src/
│   │   ├── components/
│   │   │   ├── FormSpesa.jsx     # Form di inserimento spese
│   │   │   ├── ListaSpese.jsx    # Componente lista spese
│   │   │   └── GraficoSpese.jsx  # Grafici e analisi
│   │   ├── App.jsx               # Componente principale
│   │   ├── App.css               # Stili dell'applicazione
│   │   ├── main.jsx              # Entry point React
│   │   └── index.css             # Stili globali
│   ├── public/                   # Asset statici
│   ├── package.json              # Dipendenze Node
│   └── vite.config.js            # Configurazione Vite
├── pb_data/                      # File database PocketBase
├── pocketbase                    # Eseguibile PocketBase
├── LICENSE.md                    # Licenza MIT
└── README.md                     # Questo file
```

## 🎨 Personalizzazione

### Aggiungere Nuove Categorie

Modifica `my-react-app/src/components/FormSpesa.jsx` e aggiorna l'array `TAG_DISPONIBILI`:

```javascript
const TAG_DISPONIBILI = [
  { nome: '🎯 Tua Categoria', colore: '#hexcolor' },
  // ... categorie esistenti
];
```

Non dimenticare di aggiornare anche la mappatura dei colori in `ListaSpese.jsx`.

### Cambiare i Colori del Tema

Modifica le variabili CSS in `my-react-app/src/App.css`:

```css
body.dark-mode {
  --primary-color: #tuo-colore;
  --secondary-color: #tuo-colore;
  /* ... altre variabili */
}
```

## 🔧 Sviluppo

### Script Disponibili

- `npm run dev` - Avvia il server di sviluppo
- `npm run build` - Build per produzione
- `npm run preview` - Anteprima build di produzione
- `npm run lint` - Esegui ESLint

### Build per Produzione

```bash
cd my-react-app
npm run build
```

I file ottimizzati saranno nella directory `dist/`.

## 🐛 Risoluzione Problemi

### Problemi di connessione a PocketBase

- Assicurati che PocketBase sia in esecuzione su `http://127.0.0.1:8090`
- Verifica che la collezione `Spese` esista con i campi corretti
- Controlla che le API Rules siano configurate per consentire l'accesso

### I grafici non si visualizzano

- Controlla la console del browser per eventuali errori
- Assicurati di avere spese con valori `tag` validi
- Verifica che Chart.js sia installato correttamente: `npm list chart.js`

### Il cambio tema non funziona

- Svuota la cache del browser e ricarica
- Controlla che le variabili CSS siano definite correttamente in `App.css`
- Verifica che il pulsante di cambio tema sia renderizzato (controlla React DevTools)

## 🤝 Contribuire

I contributi sono benvenuti! Ecco come puoi aiutare:

1. Fai un fork del repository
2. Crea un branch per la feature (`git checkout -b feature/FunzionalitàImpressionante`)
3. Committa le tue modifiche (`git commit -m 'Aggiungi FunzionalitàImpressionante'`)
4. Pusha sul branch (`git push origin feature/FunzionalitàImpressionante`)
5. Apri una Pull Request

### Linee Guida per lo Sviluppo

- Segui lo stile del codice esistente
- Aggiungi commenti per la logica complessa
- Testa sia il tema chiaro che scuro
- Assicurati che il design responsive funzioni su mobile
- Aggiorna la documentazione se necessario

## 📄 Licenza

Questo progetto è rilasciato sotto Licenza MIT - vedi il file [LICENSE.md](LICENSE.md) per i dettagli.

## 🙏 Ringraziamenti

- [PocketBase](https://pocketbase.io/) per l'eccellente soluzione backend
- [Chart.js](https://www.chartjs.org/) per i bellissimi grafici
- [Vite](https://vitejs.dev/) per l'esperienza di sviluppo fulminea
- [React](https://react.dev/) per il fantastico framework UI

## 📞 Supporto

Se riscontri problemi o hai domande:

- **Issues**: [GitHub Issues](https://github.com/AhmedZaafrani/Registro-Spese/issues)
- **Discussioni**: [GitHub Discussions](https://github.com/AhmedZaafrani/Registro-Spese/discussions)

## 🗺️ Roadmap

- [ ] Autenticazione utente e supporto multi-utente
- [ ] Esportazione spese in CSV/PDF
- [ ] Spese ricorrenti
- [ ] Monitoraggio budget e avvisi
- [ ] App mobile (React Native)
- [ ] Report mensili/annuali
- [ ] Supporto conversione valuta
- [ ] Caricamento immagini ricevute

---

**Realizzato con ❤️ da Ahmed Zaafrani**
