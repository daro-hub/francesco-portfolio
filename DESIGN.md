# Design

<!-- impeccable:design-schema 1 -->

Direzione attuale della home dall'08/12/2026, pensata con le skill impeccable, design-taste-frontend e awesome-design e con le regole landing di `progetti-personali/design.md` §13. Le pagine `/cv` e `/projects/[slug]` restano nel mondo precedente ("Aurora", vedi in fondo).

## Concetto

**"The whole stack."** Francesco lavora dal terminale di pagamento al modello linguistico, e la pagina lo mostra con un oggetto: la pila dei cinque livelli nell'hero (Hardware, Backend, Web, Mobile, AI). Il resto è un CV editoriale da leggere scorrendo.

## Scroll

È lo scroll nativo del documento. Non c'è un contenitore né `scroll-snap`, e non c'è JS che blocchi lo scroll. Le sezioni si sovrappongono come fogli: `.h-sec + .h-sec` sale di `--sheet` con gli angoli superiori arrotondati. La sezione attiva nella nav viene da un IntersectionObserver sulla linea centrale del viewport (`hooks/useActiveSection.ts`).

## Palette (`app/home.css`, token su `.home`)

| Ruolo | Valore |
|---|---|
| `--ink` (fondo scuro) | `#0b0c10` |
| `--paper` (fondo chiaro, caldo) | `#f1eee6` |
| `--blue` (accento) | `#3b5bff` |
| testo su ink / muted | `#eef0f5` / `#a4aaba` |
| testo su paper / muted | `#14151a` / `#575a62` |

Ci sono due basi e un accento. Le sezioni alternano i fondi: Hero ink, About paper, amuseapp ink, Projects paper, Experience ink, Education paper, e Contact usa il blu pieno. Su blu il testo è bianco, perché ink su blu arriva solo a circa 3,8:1. Ogni superficie (`.h-ink`, `.h-paper`, `.h-blue`) definisce `--fg`, `--muted`, `--line` e `--accent-text`. Sulla home lo sfondo "aurora" è spento.

## Tipografia

- **Space Grotesk** per titoli e nome, a dimensioni esagerate: nome fino a 9rem, titoli fino a 5,75rem.
- **Newsreader corsivo** per la seconda metà di ogni titolo (`<em>`, tinta `--accent-text`) e per la seconda riga del nome. È lo stesso schema in tutta la pagina.
- **Inter** per il corpo.
- **JetBrains Mono** per la segnaletica: indici "01 / 04", "L5", barra di stato, etichette, chip delle fonti. Sempre maiuscolo e piccolo (`.h-sign`).

## Componenti

- **Hero:** nome su due righe con ingresso dal basso (una sola volta), frase, due pill ("See CV" primario, "Email me" ghost). Accanto c'è la **pila** (`components/home/HeroStack.tsx`), l'interazione firma: sale da sola un livello ogni 3,2 s con una barra di avanzamento e si ferma appena il visitatore la tocca col puntatore, col clic o col focus. In fondo c'è la barra di stato mono (luogo, ruolo, disponibilità, scroll).
- **Header:** trasparente sopra l'hero, ink con blur dopo. Fuori dall'hero compare un pill fisso "See CV". Sulla home non c'è il toggle del tema, perché la pagina ha già i suoi fondi.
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

## Pagine secondarie (mondo "Aurora")

`/cv` e `/projects/[slug]` usano ancora `globals.css`: fondo scuro con nuvole sfocate blu/violetto/teal, card in vetro (`.glass-card`) e bottoni `.btn*`, con il toggle chiaro/scuro. La pagina `/cv` è una card bianca fissa per la stampa A4. Allinearle alla home è un passo possibile, non ancora fatto.

## Storia

1. "Datasheet / scheda tecnica", sostituita subito.
2. "Aurora Gradient", con scroll a blocchi `scroll-snap`.
3. Rifinitura del 08/12/2026 sullo stesso mondo.
4. Redesign completo della home del 08/12/2026 (questo documento), con scroll libero e struttura nuova a parità di contenuti.

Le versioni precedenti di questo file sono nella cronologia git.
