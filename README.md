# BricolApp — lavori fai da te

Web app (PWA statica, senza build) installabile su telefono e computer, che funziona anche offline.
Stile e architettura ripresi da Rimedia.

| File | Contenuto |
|---|---|
| `index.html` | interfaccia, viste, ricerca, schede, elenchi, esportazione |
| `data/lavori.js` | settori e schede di base (33 lavori; 8 settori, compreso Giardino) |
| `data/preparazioni.js` | impasti, diluizioni e miscele (dosi e passaggi) collegati alle schede |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | installazione e uso offline |

## Funzioni
- Settori: muratura, idraulica, falegnameria, serramenti, elettricità, auto, varie; se ne possono aggiungere altri.
- Ogni scheda: difficoltà, tempo, attrezzatura, materiale, passaggi, avvertenze.
- Sezione «Preparazioni»: 29 preparazioni di base in 7 categorie (muratura, pitture e vernici, legno, colle e resine, idraulica e pulizia, auto, giardino e attrezzi), con ricerca. Se ne possono aggiungere, modificare ed eliminare di proprie, anche con una categoria nuova, e collegarle alle schede.
- Guide: schede informative per settore (nozioni, materiali, attrezzi, sicurezza), con sottotitoli, elenchi e avvisi. Si aggiungono, modificano ed eliminano; `data/guide.js` contiene quelle di base (per ora 5 di Muratura).
- Dove un materiale va preparato (malta, stucco, colla, fughe, pittura, gesso, miscele…) la scheda ha la sezione «Preparazioni» con ingredienti, dosi e passaggi.
- Aggiunta e modifica di schede tue (vanno nel settore scelto).
- Attrezzatura e materiali in possesso con spunta e aggiunta; nelle schede compare «Ti mancano N» o «Hai tutto».
- Copia di sicurezza: esporta/importa in JSON (Altro).

## Dati
`localStorage["bricolapp_v1"]`: schede e settori dell'utente, spunte, elementi aggiunti.

## Provare in locale
`python3 -m http.server` nella cartella, poi aprire http://localhost:8000

## Salvataggio, stampa e condivisione
- Tasto **Salva** nelle pagine di Attrezzatura/Materiali e nelle schede; i moduli hanno il loro «Salva».
- **PDF / Stampa** e **Excel** (.xlsx, con foglio «Da procurare») per una scheda, un settore o tutte le schede; dalla pagina «Altro».
- **Esporta JSON o Markdown** delle proprie schede, settori, preparazioni, guide e voci (con, a scelta, ciò che si possiede) e **importa** file JSON o MD di altri utenti: l'importazione aggiunge senza cancellare.
- Copia di sicurezza completa e ripristino (sostituisce i dati).
- **Backup in una cartella** scelta dall'utente (Chrome, Edge e simili su computer): backup ora, backup automatico giornaliero, ultimi 10 file, ripristino da cartella. Dove il browser non lo permette, il backup si scarica come file.
