/* BricolApp — preparazioni (impasti, diluizioni, miscele).
   Le dosi sono indicative: la confezione del prodotto ha sempre la precedenza.
   BRICOL_PREP:     chiave → scheda di preparazione
   BRICOL_JOBPREP:  id lavoro → chiavi delle preparazioni da mostrare */
window.BRICOL_PREP = {
  malta: {
    nome: "Malta premiscelata (intonaco, riempimenti)",
    quanto: "Per un piccolo ripristino: circa 5 kg di polvere",
    ingredienti: ["5 kg di malta premiscelata in polvere", "0,8–1 L di acqua pulita (circa il 16–20 % del peso)", "Secchio pulito e cazzuola, o frusta su trapano a bassa velocità"],
    passi: ["Versa nel secchio circa i tre quarti dell'acqua.", "Aggiungi la polvere poco alla volta, mescolando sempre.", "Mescola 2–3 minuti, poi lascia riposare 3–5 minuti.", "Rimescola e aggiungi l'acqua rimasta solo se serve, a cucchiaiate.", "Deve avere la consistenza di uno yogurt denso: rimane sulla cazzuola anche se la inclini, senza colare."],
    nota: "Prepara solo quello che usi in circa un'ora. Non aggiungere acqua a un impasto che ha già iniziato a far presa."
  },
  stucco: {
    nome: "Stucco in polvere per muro",
    quanto: "Un po' alla volta: 0,5 kg per volta",
    ingredienti: ["0,5 kg di stucco in polvere", "circa 0,2–0,25 L di acqua (0,4–0,5 L per kg)"],
    passi: ["Metti l'acqua in un contenitore pulito.", "Spargi la polvere sulla superficie dell'acqua, senza mescolare, fino a vederla «a isolette».", "Lascia riposare 1 minuto, poi mescola con la spatola fino a eliminare i grumi.", "La consistenza giusta è quella di una panna montata o di un dentifricio: si stende senza colare."],
    nota: "Fa presa in 30–60 minuti: prepara piccole quantità e non rimescolare quando è indurito."
  },
  colla: {
    nome: "Colla cementizia per piastrelle",
    quanto: "Ad esempio 5 kg di polvere",
    ingredienti: ["5 kg di colla in polvere", "circa 1,3–1,4 L di acqua (circa una parte di acqua ogni 4 di polvere in peso)"],
    passi: ["Versa l'acqua nel secchio, poi la polvere poco alla volta.", "Mescola con frusta su trapano a bassa velocità fino a impasto omogeneo, senza grumi.", "Lascia riposare 5 minuti e rimescola.", "Deve restare in piedi sulla spatola dentata, con i solchi ben definiti."],
    nota: "Stendi la colla su superfici piccole alla volta: dopo 20–30 minuti forma una pellicola e non attacca più. In caso, toglila e rifai lo strato."
  },
  fuga: {
    nome: "Stucco per fughe cementizio",
    quanto: "Ad esempio 2 kg di polvere",
    ingredienti: ["2 kg di stucco per fughe", "circa 0,5–0,6 L di acqua (0,25–0,3 L per kg)"],
    passi: ["Versa l'acqua e aggiungi la polvere mescolando.", "Mescola 2–3 minuti, lascia riposare 5 minuti e rimescola.", "Deve avere la consistenza di un dentifricio denso.", "Stendilo con la spatola di gomma in diagonale rispetto alle fughe.", "Dopo 10–20 minuti pulisci con una spugna appena umida, in cerchio."],
    nota: "Usa acqua pulita e la stessa quantità per ogni impasto: dosi diverse danno colori diversi sulla fuga."
  },
  pittura: {
    nome: "Diluizione della pittura murale all'acqua",
    quanto: "Esempio: 2,5 L di pittura",
    ingredienti: ["Pittura murale all'acqua", "Acqua pulita: 20–30 % nella prima mano, 10–20 % nella seconda"],
    passi: ["Mescola bene la pittura nel barattolo prima di usarla.", "Versa la quantità che userai in una vaschetta.", "Per la prima mano aggiungi circa 1 parte di acqua ogni 4 di pittura (25 %). Per la seconda mano, circa 1 ogni 8–10.", "Mescola e prova su un tratto di parete nascosto."],
    nota: "Diluisci sempre secondo la scheda del prodotto: troppa acqua riduce la copertura e lascia colature."
  },
  maltanp: {
    nome: "Malta non premiscelata (cemento, calce e sabbia)",
    quanto: "Si misura a volume, con lo stesso secchio per ogni componente",
    tabella: {
      intestazione: ["Lavoro", "Cemento", "Calce", "Sabbia", "Aspetto"],
      righe: [
        ["Allettamento di mattoni e blocchi (interni)", "1 parte · 12,5 %", "1 parte · 12,5 %", "6 parti · 75 %", "Sabbia media, impasto plastico"],
        ["Muretti esterni, basi e zoccoli", "1 parte · 20 %", "—", "4 parti · 80 %", "Sabbia media, impasto plastico"],
        ["Arriccio (primo strato di intonaco)", "1 parte · 8,3 %", "2 parti · 16,7 %", "9 parti · 75 %", "Sabbia grossa, impasto cremoso"],
        ["Intonaco civile o finitura", "—", "1 parte · 25 %", "3 parti · 75 %", "Sabbia fine setacciata, cremoso e liscio"],
        ["Massetto per sottofondo di pavimento", "1 parte · 16,7 %", "—", "5 parti · 83,3 %", "Terra umida: se stretta in mano tiene la forma"],
        ["Riempire fori e riparazioni piccole", "1 parte · 33,3 %", "—", "2 parti · 66,7 %", "Sabbia fine, impasto denso"]
      ]
    },
    ingredienti: ["Cemento (tipo 32,5 o 42,5 in sacco)", "Calce idrata in sacco (dove prevista)", "Sabbia pulita e asciutta, setacciata se serve fine (senza terra o foglie)", "Acqua pulita: circa 0,5–0,6 L per ogni kg di cemento, meno se la sabbia è umida", "Secchio per misurare, mastello o carriola, cazzuola o zappetta"],
    passi: ["Scegli la riga della tabella e usa lo stesso secchio per tutte le parti (per esempio 1 secchio di cemento e 4 di sabbia).", "Mescola a secco sabbia, cemento e calce finché il colore è uniforme.", "Forma un cratere al centro e versa circa metà dell'acqua.", "Porta pian piano l'asciutto verso il centro mescolando, e aggiungi l'acqua a poco a poco.", "Smetti quando l'impasto ha la consistenza indicata nell'ultima colonna: non deve colare dalla cazzuola.", "Lascia riposare 5 minuti e rimescola. Per piccoli getti puoi usare un secchio e una frusta su trapano."],
    nota: "Più cemento significa più resistenza, ma anche più ritiro e crepe: non esagerare. Usa l'impasto entro circa un'ora e non rimetterci acqua quando inizia a far presa. Cemento e calce sono caustici: guanti, occhiali e mascherina. Per costruire o rinforzare strutture chiedi a un tecnico."
  },
  gesso: {
    nome: "Gesso da stuccatore",
    quanto: "Un piccolo impasto: 0,5 kg di gesso",
    ingredienti: ["0,5 kg di gesso in polvere", "circa 0,35 L di acqua pulita (circa 7 parti ogni 10 di gesso in peso)"],
    passi: ["Versa l'acqua in un contenitore di gomma o plastica.", "Spargi il gesso sull'acqua fino a vedere piccole isole asciutte, senza mescolare.", "Lascia riposare 1 minuto, poi mescola piano per evitare bolle.", "Usalo subito: l'impasto cremoso si lavora per circa 10–15 minuti."],
    nota: "Il gesso fa presa in fretta. Non lavare gli attrezzi nel lavandino: lo ostruiscono. Lasciali seccare e togli la crosta."
  },
  stuccolegno: {
    nome: "Stucco per legno fai da te",
    quanto: "Piccola quantità per graffi e buchi",
    ingredienti: ["2–3 cucchiai di segatura finissima dello stesso legno", "1 cucchiaio di colla vinilica"],
    passi: ["Setaccia la segatura per eliminare i pezzi grossi.", "Mescola con la colla fino a una pasta densa e malleabile.", "Se è troppo secca aggiungi una goccia di colla, se è troppo molle un po' di segatura.", "Riempi in eccesso, lascia indurire 12–24 ore e carteggia a filo."],
    nota: "È adatto a piccoli difetti: per riparazioni strutturali usa colla e rinforzi."
  },
  bicarbonato: {
    nome: "Miscela di bicarbonato e aceto per scarichi",
    quanto: "Per uno scarico",
    ingredienti: ["3 cucchiai di bicarbonato", "1 tazza (circa 250 ml) di aceto bianco caldo", "1 L di acqua molto calda (non bollente se i tubi sono in plastica)"],
    passi: ["Svuota l'acqua stagnante dal lavandino.", "Versa il bicarbonato nello scarico.", "Aggiungi l'aceto caldo e tappa subito lo scarico: la schiuma lavora per 15 minuti.", "Risciacqua con l'acqua molto calda."],
    nota: "Non mescolare con altri prodotti per scarichi: potresti produrre gas irritanti."
  },
  calcare: {
    nome: "Soluzione anticalcare",
    quanto: "Per rubinetti e soffioni",
    ingredienti: ["Aceto bianco tiepido puro, oppure", "2–3 cucchiai (circa 30–50 g) di acido citrico per ogni litro di acqua tiepida"],
    passi: ["Scalda l'acqua fino a renderla tiepida, non bollente.", "Sciogli l'acido citrico mescolando, o usa l'aceto puro.", "Versa nel sacchetto o in una vaschetta e immergi la parte da pulire.", "Lascia agire 1–2 ore, poi sfrega e sciacqua."],
    nota: "Non usare su marmo, pietre naturali, guarnizioni di gomma delicate o superfici cromate rovinate."
  },
  refrigerante: {
    nome: "Liquido refrigerante concentrato (se non è già pronto)",
    quanto: "Esempio: 1 L di miscela",
    ingredienti: ["0,5 L di antigelo concentrato", "0,5 L di acqua demineralizzata (mai acqua del rubinetto)"],
    passi: ["Leggi l'etichetta: molti prodotti sono già pronti e non vanno diluiti.", "In un contenitore pulito mescola metà antigelo e metà acqua demineralizzata.", "Versa nella vaschetta di espansione, a motore freddo, fino al livello tra min e max."],
    nota: "L'antigelo è velenoso: non lasciarlo a portata di bambini e animali e portalo al centro raccolta, non nello scarico."
  }
};
window.BRICOL_JOBPREP = {
  "mu-1": ["stucco"],
  "mu-2": ["malta", "maltanp"],
  "mu-3": ["colla", "fuga"],
  "mu-4": ["pittura"],
  "mu-5": ["gesso", "stucco", "maltanp"],
  "id-3": ["bicarbonato"],
  "id-6": ["calcare"],
  "fa-1": ["stuccolegno"],
  "fa-4": ["stuccolegno"],
  "se-4": ["stuccolegno"],
  "au-1": ["refrigerante"]
};
