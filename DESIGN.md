# Design

<!-- impeccable:design-schema 1 -->

Direzione attuale di tutto il sito dall'08/12/2026, pensata con le skill impeccable, design-taste-frontend e awesome-design e con le regole landing di `progetti-personali/design.md` §13. Non c'è più il tema chiaro/scuro: i fondi sono decisi sezione per sezione.

## Concetto

**"The whole stack."** Francesco lavora dal terminale di pagamento al modello linguistico, e la pagina lo mostra con un oggetto: la pila dei cinque livelli nell'hero (Hardware, Backend, Web, Mobile, AI). Il resto è un CV editoriale da leggere scorrendo.

## Scroll

È lo scroll nativo del documento. Non c'è un contenitore né `scroll-snap`, e non c'è JS che blocchi lo scroll. Le sezioni si sovrappongono come fogli: `.h-sec + .h-sec` sale di `--sheet` con gli angoli superiori arrotondati. La sezione attiva nella nav viene da un IntersectionObserver sulla linea centrale del viewport (`hooks/useActiveSection.ts`).

## Palette (`app/globals.css`, token su `:root`)

| Ruolo | Valore |
|---|---|
| `--ink` (fondo scuro) | `#0b0c10` |
| `--paper` (fondo chiaro, caldo) | `#f1eee6` |
| `--blue` (accento) | `#3b5bff` |
| testo su ink / muted | `#eef0f5` / `#a4aaba` |
| testo su paper / muted | `#14151a` / `#575a62` |

Ci sono due basi e un accento. Le sezioni alternano i fondi: Hero ink, About paper, amuseapp ink, Projects paper, Experience ink, Education paper, e Contact usa il blu pieno. Su blu il testo è bianco, perché ink su blu arriva solo a circa 3,8:1. Ogni superficie (`.h-ink`, `.h-paper`, `.h-blue`) definisce `--fg`, `--muted`, `--line` e `--accent-text`.

`globals.css` contiene il sistema condiviso: token, superfici, fogli (`.h-sec`), titoli, segnaletica (`.h-sign`), barra di stato (`.h-bar`), piè di pagina (`.h-foot`), `.back-link`, pill e header. Gli stili di una pagina stanno accanto alla pagina (`home.css`, `cv/cv.css`, `projects/[slug]/project.css`); la chat di Aira ha il suo `components/home/aira.css`.

## Tipografia

- **Space Grotesk** per titoli e nome, a dimensioni esagerate: nome fino a 9rem, titoli fino a 5,75rem.
- **Newsreader corsivo** per la seconda metà di ogni titolo (`<em>`, tinta `--accent-text`) e per la seconda riga del nome. È lo stesso schema in tutta la pagina.
- **Inter** per il corpo.
- **JetBrains Mono** per la segnaletica: indici "01 / 04", "L5", barra di stato, etichette, chip delle fonti. Sempre maiuscolo e piccolo (`.h-sign`).

## Componenti

- **Hero:** nome su due righe con ingresso dal basso (una sola volta), frase, due pill ("See CV" primario, "Email me" ghost). Accanto c'è la **pila** (`components/home/HeroStack.tsx`), l'interazione firma: sale da sola un livello ogni 3,2 s con una barra di avanzamento e si ferma appena il visitatore la tocca col puntatore, col clic o col focus. In fondo c'è la barra di stato mono (luogo, ruolo, disponibilità, scroll).
- **Header:** trasparente sul foglio d'apertura, ink con blur dopo (sulla home dopo la hero, altrove appena si scorre). Il pill "See CV" sulla home compare dopo la hero, sulle pagine progetto e sulla 404 c'è sempre, sulla `/cv` no.
- **About:** foto 4:5 sticky e intro con testo "acceso" parola per parola durante lo scroll (`LitText`, CSS `animation-timeline: view()` dietro `@supports`). Sotto due colonne e le skill come tabella a righe.
- **amuseapp, Experience, Education:** righe editoriali con indice mono, nome, descrizione e stack come testo. Non ci sono card.
- **Projects:** il flagship (Second Brain) ha accanto una chat di esempio con Aira in HTML vero (`AiraChat`): parte quando entra nel viewport, con i puntini di scrittura e i chip delle fonti. Il layout è fisso dall'inizio, quindi non sposta nulla. Gli altri progetti sono righe-link con sottolineatura disegnata e freccia che ruota.
- **Contact:** foglio blu con la mail gigante e un bottone Copia, pill a link (CV, LinkedIn, GitHub, telefono) e un footer mono.
- **Pill:** `pill-primary`, `-ghost`, `-dark`, `-light`, `-outline`, con la freccia ↗ dove porta fuori.

## Movimento

- Ci sono un ingresso nell'hero e due momenti: la pila e la chat.
- Ci sono micro-animazioni all'hover su righe e pill.
- Easing `cubic-bezier(.22,1,.36,1)`.
- Con `prefers-reduced-motion` tutto è statico: la pila non avanza, la chat è già completa e il testo è già acceso.

## Altre pagine

- **Progetto (`/projects/[slug]`):** stessi fogli della home.
  - Apertura su ink: ritorno ai progetti, titolo diviso sul " — " (nome in grottesca + sottotitolo in corsivo), descrizione e pill (demo live primaria, sorgenti). Per Second Brain accanto c'è la chat di Aira. In fondo la barra di stato con numero del progetto, stato e stack.
  - Racconto su paper: l'idea a sinistra (sticky da desktop), il testo lungo a destra, il ruolo in corsivo.
  - Funzionalità su ink: gruppi numerati a righe (nome | descrizione).
  - Progetto successivo sul blu: titolo gigante con freccia, poi il piè di pagina.
- **CV (`/cv`):** un foglio paper su ink con la tipografia della home: nome in grottesca, ruolo in corsivo, contatti e date in mono, etichette di sezione mono a sinistra da 760px in su. In stampa diventa un A4 bianco su una colonna. Il PDF scaricato è generato a parte da `lib/generateCvPdf.ts` e non cambia.
- **404 (`app/not-found.tsx`):** un solo foglio ink con titolo a due voci e un pill per tornare alla home.

## Storia

1. "Datasheet / scheda tecnica", sostituita subito.
2. "Aurora Gradient", con scroll a blocchi `scroll-snap`.
3. Rifinitura del 08/12/2026 sullo stesso mondo.
4. Redesign completo della home del 08/12/2026 (questo documento), con scroll libero e struttura nuova a parità di contenuti.
5. Lo stesso giorno: CV, pagine progetto e 404 allineate; tolti tema chiaro/scuro e sfondo aurora.

Le versioni precedenti di questo file sono nella cronologia git.
