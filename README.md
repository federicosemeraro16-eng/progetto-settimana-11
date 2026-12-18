# Spotify in Redux
 
Week Project W11-D5 – EPICODE. Clone di Spotify in **React**, con lo stato gestito da **Redux Toolkit** e **RTK Query**, e i dati presi dall'API di Deezer.
 
## Panoramica
 
L'app è un riproduttore musicale interattivo. L'utente può:
 
- cercare una canzone a piacere e ordinare i risultati per **rilevanza** (l'ordine di default dell'API), **titolo** (ordine alfabetico) o **durata**;
- aggiungere e togliere i brani dai **preferiti** con il cuore;
- riprodurre un brano da qualsiasi vista dell'app: il player resta sempre visibile in basso e usa come coda la lista da cui è partito il brano;
- ritrovare gli **ascoltati di recente** in Home;
- cliccare sul nome dell'artista per aprire la sua **pagina artista**.
 
Preferiti e ascoltati di recente restano anche dopo il refresh della pagina.
 
## Tecnologie
 
| Tecnologia | A cosa serve |
|---|---|
| **React** | Crea l'applicativo e rende le interfacce dinamiche in base alle azioni dell'utente |
| **Redux Toolkit** | Rende lo stato disponibile a tutti i componenti e lo mantiene al cambio delle viste |
| **RTK Query** | Fa la fetch della pagina artista e gestisce in automatico caricamento, errore e cache |
| **React Router** | Gestisce la navigazione tra le viste dell'applicativo |
| **React Bootstrap** | Gestisce in modo semplice la struttura e il layout (griglia, navbar, bottoni) |
| **react-icons** | Fornisce le icone dell'applicativo come componenti (es. il cuore) |
| **react-h5-audio-player** | Player audio già pronto, con lo stile di default sovrascritto in CSS sulle sue classi |
| **Vitest** | Test dei reducer |
 
## API
 
URL base: `https://striveschool-api.herokuapp.com/api/deezer/` (proxy che punta all'API di Deezer).
 
Endpoint usato: `search?q=<testo>`, che restituisce `{ data: [...], total }`. È usato in tre punti:
 
- pagina **Search** (`fetchSearch`), con il testo scritto dall'utente;
- **Home** (`fetchHome`), con le categorie "rock", "pop" e "hip hop";
- pagina **Artista** (`useGetArtistSongsQuery`), con il nome dell'artista.
 
Il testo viene sempre passato con `encodeURIComponent`, che lo trasforma in un formato valido per l'URL (spazi e simboli compresi).
 
## Struttura e rotte
 
| Rotta | Componente | Cosa mostra |
|---|---|---|
| `/` | `Home` | Ascoltati di recente + 3 sezioni per categoria |
| `/search?q=...` | `Search` | Risultati della ricerca con ordinamento |
| `/preferred` | `Preferred` | Preferiti con conteggio, durata totale, "Riproduci tutti" e "Svuota" |
| `/artista/:nome` | `Artist` | Brani dell'artista (RTK Query) |
| `*` | `NotFound` | Pagina 404 |
 
Tutte le rotte sono figlie della rotta del **Layout**. Il Layout contiene le parti comuni (sidebar o TopBar, e il player) e usa `<Outlet />` come "buco" dove React Router mostra la pagina della rotta attiva.
 
Le cartelle sono divise per scopo:
 
- `components/` → i componenti dell'interfaccia;
- `redux/` → store, slice, API di RTK Query e persistenza in `localStorage`;
- `config/` → l'URL base dell'API.
 
Lo store è creato in `redux/store.js` e reso disponibile a tutta l'app con il `<Provider>` in `main.jsx`.
 
## Ricerca
 
1. L'utente scrive nel form: l'input è **controllato**, quindi a ogni lettera il testo viene salvato nello stato `query`.
2. All'invio, `handleSubmit` blocca il ricaricamento della pagina (`preventDefault`) e con `useNavigate` porta l'utente su `/search?q=<testo>`.
3. La pagina `Search` legge `q` dall'URL con `useSearchParams` e lancia il thunk `fetchSearch(q)`.
4. Il thunk fa la fetch e lo slice salva risultati, caricamento ed errore nello store; `Search` li legge con `useSelector` e mostra le card.
 
**Perché la fetch è in `Search` e non nel form:** il form cambia solo l'indirizzo. In questo modo la ricerca funziona anche se l'utente ricarica la pagina o incolla direttamente l'URL.
 
**Annullamento della ricerca precedente:** `dispatch(fetchSearch(q))` restituisce una promise con il metodo `abort()`. Il cleanup di `useEffect` la annulla quando `q` cambia, e il thunk passa il `signal` alla `fetch`, così anche la richiesta di rete si interrompe. Nel `rejected` le ricerche annullate vengono ignorate, per non mostrare un falso errore.
 
**`SearchForm` estratto:** il form è un componente a parte, riutilizzato sia nell'Aside che nella TopBar. Aveva la stessa funzionalità in tutti e due i posti, quindi evito di scriverlo due volte.
 
Nello slice viene salvata anche l'ultima ricerca (`lastQuery`, letta da `action.meta.arg`): la TopBar la usa per il link "Risultati di ricerca".
 
## Home
 
Le 3 sezioni vengono caricate dal thunk `fetchHome`, che fa una fetch per ogni categoria con **`Promise.allSettled`**. Se una o due fetch falliscono per un errore o per il server non raggiungibile, le altre sezioni si vedono comunque: i problemi di UX restano al minimo. Solo se falliscono tutte viene mostrato un errore.
 
Le sezioni stanno nello **store** e non in uno stato locale perché devono **sopravvivere al cambio di vista**: tornando in Home i brani sono già caricati e la fetch non viene rifatta.
 
## Preferiti
 
- **`toggleLike`** riceve il brano: se non è tra i preferiti lo aggiunge, se c'è già lo toglie. Il cuore sulla card è pieno o vuoto in base a questo.
- Viene salvato il **brano intero** (e non solo l'id) perché la pagina Preferiti deve poter mostrare copertina, titolo e artista e riprodurre il brano, senza fare altre fetch.
- **Conteggio** (`liked.length`) e **durata totale** (somma delle `duration` con `reduce`) sono **valori derivati**: si calcolano dalla lista, quindi salvarli nello store sarebbe un doppione da tenere sincronizzato.
- **"Riproduci tutti"** fa partire la lista dei preferiti dal primo brano; **"Svuota"** cancella tutti i preferiti.
- Nella sidebar un **badge** mostra il numero dei preferiti.
 
## Persistenza
 
- **`loadState`** legge `liked` e `recent` dal `localStorage` all'avvio e li passa allo store come `preloadedState`.
- **`saveState`** riscrive `liked` e `recent` nel `localStorage`.
- **`store.subscribe`** chiama `saveState` dopo ogni action: è come un `addEventListener` sullo store, che scatta a ogni cambiamento.
- Il **`try/catch`** evita che l'app vada in errore se il JSON salvato è rovinato o se il `localStorage` è pieno o non disponibile.
 
## Ordinamento, 404 e responsive
 
- **Ordinamento:** uno stato locale `sortBy` (`null`, `"title"` o `"duration"`) e una funzione `sortElement` che restituisce la lista ordinata. Uso **`toSorted`** e non `sort` perché `toSorted` crea un array **nuovo** senza modificare l'originale, che arriva dallo store e non va toccato. `null` corrisponde alla rilevanza, cioè l'ordine dell'API.
- **404:** la rotta `*` cattura ogni indirizzo che non esiste e mostra `NotFound`, con un link per tornare alla Home.
- **Responsive:** due classi CSS si alternano con una media query a 936px. Sopra i 936px è visibile la sidebar; sotto, la sidebar sparisce e compare la TopBar con Home, Preferiti, Risultati di ricerca e il form di ricerca.
 
## Player e coda
 
- Il `playerSlice` contiene **`queue`** (la lista da cui è partito il brano) e **`currentIndex`** (la posizione del brano in riproduzione; `-1` vuol dire nessun brano).
- **`playQueue({ queue, index })`** imposta coda e brano. Ogni `SongCard` riceve come prop la lista in cui si trova e la sua posizione (presi dal terzo e dal secondo argomento del `map`), e al clic sulla copertina lancia `playQueue`.
- **Successivo** e **Precedente** lanciano `nextSong` e `previousSong`, che spostano l'indice senza uscire dalla coda. A fine brano, l'evento `onEnded` lancia `nextSong`: è il passaggio automatico al brano dopo.
- Ho usato **react-h5-audio-player** per risparmiare tempo sulla parte grafica: play/pausa, barra di avanzamento cliccabile, volume e ripeti li fornisce la libreria. La logica della coda è mia, in Redux.
 
## Ascoltati di recente
 
- Il `recentSlice` non ha reducer propri: con **`extraReducers`** ascolta l'action `playQueue` del `playerSlice`. Così **una sola action aggiorna due slice**: `player` (cosa suona) e `recent` (la cronologia).
- **Doppioni:** prima di aggiungere il brano lo tolgo dalla lista con `filter`, poi lo rimetto in cima.
- **Limite:** con `.slice(0, 6)` tengo solo gli ultimi 6 brani.
 
## Pagina Artista
 
- **RTK Query** descrive l'API una volta sola con `createApi` e genera in automatico un hook (`useGetArtistSongsQuery`) che restituisce `data`, `isLoading` ed `error`. A differenza di `createAsyncThunk` non servono slice, `extraReducers`, `useEffect` né `dispatch`, e i risultati vengono messi in **cache**: tornando sullo stesso artista la richiesta non viene rifatta.
- Il nome dell'artista viene letto dall'URL con `useParams`.
- I risultati vengono **filtrati per nome dell'artista** perché la ricerca per nome restituisce anche brani di altri artisti (featuring, nomi simili).
- Se non ci sono brani viene mostrato il messaggio "Nessun brano trovato per questo artista".
 
## Test
 
Tre test sui reducer, scritti con Vitest:
 
1. **`likedSlice`** → `toggleLike` aggiunge un brano e, al secondo clic, lo toglie.
2. **`playerSlice`** → `nextSong` passa al brano successivo della coda.
3. **`recentSlice`** → `playQueue` mette il brano avviato in cima agli ascoltati di recente (dimostra che una sola action aggiorna anche un altro slice).
 
## Avvio
 
```bash
npm install     # installa le dipendenze
npm run dev     # avvia l'app in sviluppo
npm run test    # lancia i test
```
 
## Limiti e miglioramenti
 
- Negli ascoltati di recente entra solo il brano **cliccato**: quelli avviati con Successivo, Precedente o il passaggio automatico non vengono aggiunti.
- La pagina Artista cerca per **nome**: con artisti omonimi o nomi molto generici i risultati possono essere imprecisi. Con l'endpoint `artist/<id>` sarebbe più preciso.
- Deezer fornisce solo **anteprime di 30 secondi**.
- Extra non realizzati: riproduzione casuale, pagina Album, tema chiaro/scuro.