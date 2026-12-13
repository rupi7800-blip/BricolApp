# BricolApp — lavori fai da te

Web app (PWA statica, senza build) installabile su telefono e computer, che funziona anche offline.
Stile e architettura ripresi da Rimedia.

| File | Contenuto |
|---|---|
| `index.html` | interfaccia, viste, ricerca, schede, elenchi, esportazione |
| `data/lavori.js` | settori e schede di base (33 lavori in 7 settori) |
| `data/figure.js` | 36 figure illustrative (SVG originali) e loro associazione ai passaggi di ogni scheda |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | installazione e uso offline |

## Funzioni
- Settori: muratura, idraulica, falegnameria, serramenti, elettricità, auto, varie; se ne possono aggiungere altri.
- Ogni scheda: difficoltà, tempo, attrezzatura, materiale, passaggi, avvertenze.
- Ogni passaggio ha la sua figura. Nelle schede tue si sceglie scrivendo il nome tra parentesi all'inizio del passaggio, es. `[chiave] Svita il dado`.
- Aggiunta e modifica di schede tue (vanno nel settore scelto).
- Attrezzatura e materiali in possesso con spunta e aggiunta; nelle schede compare «Ti mancano N» o «Hai tutto».
- Copia di sicurezza: esporta/importa in JSON (Altro).

## Dati
`localStorage["bricolapp_v1"]`: schede e settori dell'utente, spunte, elementi aggiunti.

## Provare in locale
`python3 -m http.server` nella cartella, poi aprire http://localhost:8000
