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

/* ---------- altre preparazioni ---------- */
Object.assign(window.BRICOL_PREP, {
  boiacca: {
    nome: "Boiacca di cemento (aggancio e sigillature)",
    quanto: "Esempio: 2 kg di cemento",
    ingredienti: ["2 kg di cemento", "circa 1 L di acqua pulita (rapporto acqua/cemento 0,5)", "Per sigillature fini: aggiungi sabbia finissima, 1 parte ogni 1 di cemento"],
    passi: ["Versa l'acqua nel secchio e aggiungi il cemento poco alla volta.", "Mescola fino a una crema fluida, senza grumi.", "Bagna il supporto prima di stendere, con pennello o spazzola.", "Usala entro 30 minuti."],
    nota: "Serve come ponte di aggancio su muri lisci o per sigillare giunti. Guanti e occhiali: il cemento è caustico."
  },
  calcestruzzo: {
    nome: "Calcestruzzo fatto in cantiere (piccoli getti)",
    quanto: "Esempio: piccolo getto di basi e cordoli leggeri",
    ingredienti: ["1 parte di cemento", "2 parti di sabbia", "3 parti di ghiaia (3–15 mm)", "Acqua: circa 0,5 L per kg di cemento, meno se gli inerti sono umidi"],
    passi: ["Misura le parti con lo stesso secchio.", "Mescola a secco cemento, sabbia e ghiaia in un mastello o su un telo.", "Forma un cratere e versa metà dell'acqua; aggiungila poco alla volta.", "Rimescola fino a un impasto omogeneo, plastico e senza acqua che affiora.", "Getta e costipa con un'asta per togliere le bolle d'aria."],
    nota: "Per strutture portanti serve un tecnico. Mantieni umido il getto per 2–3 giorni se fa caldo."
  },
  latte: {
    nome: "Latte di calce (tinteggio a calce)",
    quanto: "Esempio: circa 5 L",
    ingredienti: ["1 kg di calce idrata in polvere", "2–3 L di acqua pulita", "Facoltativo: pigmenti per calce, fino al 5 %"],
    passi: ["Versa la calce nell'acqua (mai il contrario) mescolando.", "Lascia riposare qualche ora, meglio una notte.", "Mescola e diluisci fino alla consistenza di latte intero.", "Applica a più mani leggere con pennellessa, su muro umido."],
    nota: "La calce è molto caustica: guanti, occhiali e mascherina. Si asciuga più chiara di quanto sembri."
  },
  fissativo: {
    nome: "Fissativo diluito (primer per muri)",
    quanto: "Esempio: 1 L di fissativo concentrato",
    ingredienti: ["Fissativo all'acqua concentrato", "Acqua pulita: da 1 a 3 parti per ogni parte di fissativo, secondo l'etichetta"],
    passi: ["Leggi sull'etichetta la diluizione: su muri molto assorbenti serve più acqua.", "Mescola in un contenitore pulito.", "Stendi a rullo o pennello in una mano uniforme.", "Attendi 4–12 ore prima di pitturare."],
    nota: "Il fissativo consolida il fondo e riduce l'assorbimento. Non applicarlo troppo carico: crea pellicola."
  },
  cera: {
    nome: "Cera per mobili fai da te",
    quanto: "Esempio: un barattolo piccolo",
    ingredienti: ["1 parte di cera d'api in scaglie (in peso)", "3 parti di olio di lino cotto o di oliva (in peso)"],
    passi: ["Sciogli la cera a bagnomaria.", "Togli dal fuoco e aggiungi l'olio mescolando.", "Versa in un barattolo e lascia rapprendere.", "Stendi uno strato sottile con un panno, lascia 15 minuti e lucida."],
    nota: "L'olio di lino cotto può autoriscaldarsi: stendi i panni unti ad asciugare, non appallottolarli."
  },
  gommalacca: {
    nome: "Gommalacca in scaglie (vernice a tampone)",
    quanto: "Esempio: 0,5 L",
    ingredienti: ["50–75 g di scaglie di gommalacca", "0,5 L di alcol etilico denaturato (circa 100–150 g di scaglie per L)"],
    passi: ["Metti le scaglie in un barattolo di vetro e copri con l'alcol.", "Chiudi e agita ogni tanto per 12–24 ore fino a scioglimento.", "Filtra con una calza se serve.", "Stendi a mani sottili e leggere, carteggiando con carta fine tra una e l'altra."],
    nota: "L'alcol è infiammabile e i vapori fanno male: lavora all'aperto, lontano da fiamme."
  },
  colla_farina: {
    nome: "Colla di farina (carta e cartapesta)",
    quanto: "Esempio: una ciotola",
    ingredienti: ["1 parte di farina", "5 parti di acqua"],
    passi: ["Stempera la farina in un po' d'acqua fredda.", "Porta il resto dell'acqua a ebollizione e versa la miscela mescolando.", "Cuoci 2–3 minuti finché si addensa.", "Lascia raffreddare prima di usare."],
    nota: "Si conserva 2–3 giorni in frigo. Non è adatta a esterni o ad ambienti umidi."
  },
  epossidica: {
    nome: "Resina epossidica bicomponente",
    quanto: "Piccole quantità per volta",
    ingredienti: ["Resina (componente A)", "Indurente (componente B)", "Rapporto di miscela: quello dell'etichetta (spesso 1:1 in volume, ma ne esistono altri)"],
    passi: ["Indossa guanti e occhiali e proteggi il piano.", "Dosa i due componenti con precisione, con due contenitori graduati.", "Mescola 2–3 minuti, raschiando bordi e fondo.", "Applica entro il tempo di lavorabilità indicato e lascia indurire il tempo scritto."],
    nota: "Un dosaggio sbagliato lascia la resina appiccicosa per sempre. Lavora in ambiente arieggiato."
  },
  sapone: {
    nome: "Acqua e sapone per trovare perdite",
    quanto: "Un flacone spray",
    ingredienti: ["1 parte di sapone liquido per piatti", "4 parti di acqua"],
    passi: ["Mescola piano senza fare troppa schiuma.", "Spruzza su raccordi e giunzioni dell'impianto in pressione.", "Cerca bolle che crescono: segnano la perdita."],
    nota: "Per l'impianto del gas in caso di dubbio chiudi il gas, apri le finestre e chiama il gestore o un tecnico."
  },
  antimuffa: {
    nome: "Soluzione antimuffa",
    quanto: "Esempio: 1 L",
    ingredienti: ["1 parte di candeggina o ipoclorito di sodio", "4 parti di acqua"],
    passi: ["Apri le finestre e indossa guanti, occhiali e mascherina.", "Mescola la soluzione in un flacone spray.", "Spruzza sulla muffa e lascia agire 15–20 minuti.", "Strofina con spugna, risciacqua con acqua pulita e lascia asciugare bene."],
    nota: "Non mescolare mai con ammoniaca, aceto o altri detergenti: si formano gas tossici. Elimina anche la causa dell'umidità."
  },
  sgrassante: {
    nome: "Sgrassante universale",
    quanto: "Esempio: 1 L",
    ingredienti: ["1 L di acqua tiepida", "2 cucchiai di sapone liquido per piatti", "1 cucchiaio di bicarbonato"],
    passi: ["Versa l'acqua in un flacone spray.", "Aggiungi sapone e bicarbonato.", "Agita piano fino a scioglimento.", "Spruzza, lascia agire qualche minuto e passa con panno umido."],
    nota: "Prova su un angolo nascosto prima di usarlo su superfici delicate."
  },
  ruggine: {
    nome: "Bagno per togliere la ruggine",
    quanto: "Per piccoli pezzi",
    ingredienti: ["Aceto bianco a sufficienza per coprire il pezzo", "In alternativa: succo di limone e sale grosso"],
    passi: ["Pulisci il pezzo dallo sporco.", "Immergilo nell'aceto per 6–24 ore.", "Spazzola con spazzola metallica o lana d'acciaio.", "Risciacqua, asciuga subito e proteggi con olio o vernice."],
    nota: "Dopo il bagno il metallo si riossida in fretta: asciuga e tratta subito."
  },
  vetri: {
    nome: "Detergente per vetri",
    quanto: "Esempio: 0,5 L",
    ingredienti: ["250 ml di acqua", "250 ml di aceto bianco", "1 goccia di sapone liquido"],
    passi: ["Versa tutto in un flacone spray.", "Agita piano.", "Spruzza, passa con panno e asciuga con carta o pelle."],
    nota: "Non usare su marmi, pietre naturali o specchi con bordi non sigillati."
  },
  lavavetri: {
    nome: "Liquido lavavetri auto invernale",
    quanto: "Esempio: 1 L",
    ingredienti: ["800 ml di acqua demineralizzata", "200 ml di alcol isopropilico", "1 goccia di sapone liquido"],
    passi: ["Mescola in un contenitore pulito.", "Versa nella vaschetta del lavavetri.", "Protegge fino a circa −8 °C: con più freddo aumenta l'alcol o usa un prodotto pronto."],
    nota: "Non usare antigelo del motore nel lavavetri."
  },
  terriccio: {
    nome: "Terriccio per vasi fai da te",
    quanto: "Per un sacco da circa 20 L",
    ingredienti: ["2 parti di terra da giardino setacciata", "1 parte di compost maturo", "1 parte di torba o fibra di cocco", "1 parte di sabbia o perlite per il drenaggio"],
    passi: ["Misura le parti con lo stesso secchio.", "Mescola su un telo.", "Inumidisci appena e lascia riposare qualche giorno prima dell'uso."],
    nota: "Per piante da fiore o agrumi si adatta il rapporto: più sabbia per cactus, più compost per ortaggi."
  },
  afidi: {
    nome: "Trattamento anti-afidi (sapone molle)",
    quanto: "Esempio: 1 L",
    ingredienti: ["1 L di acqua", "1 cucchiaio di sapone molle potassico", "Facoltativo: 1 cucchiaino di olio di semi"],
    passi: ["Sciogli il sapone in acqua tiepida.", "Versa in uno spruzzino.", "Spruzza sugli afidi nelle ore fresche, anche sotto le foglie.", "Ripeti dopo 5–7 giorni."],
    nota: "Evita le ore calde e prova su una foglia prima di trattare tutta la pianta."
  },
  due_tempi: {
    nome: "Miscela per motori a due tempi",
    quanto: "Esempio: 5 L di benzina",
    ingredienti: ["Benzina verde", "Olio per motori a 2 tempi", "Percentuale: 2 % (50:1) = 20 ml per litro; 4 % (25:1) = 40 ml per litro"],
    passi: ["Leggi nel libretto la percentuale richiesta dal motore.", "Versa prima l'olio in una tanica omologata, poi la benzina.", "Agita bene e scrivi data e percentuale sulla tanica."],
    nota: "Consuma la miscela entro 30 giorni. Fai il rifornimento a motore spento e freddo, lontano da fiamme."
  }
});
(function(){
  var C = {
    malta:"Muratura", maltanp:"Muratura", stucco:"Muratura", colla:"Muratura", fuga:"Muratura", gesso:"Muratura", boiacca:"Muratura", calcestruzzo:"Muratura",
    pittura:"Pitture e vernici", latte:"Pitture e vernici", fissativo:"Pitture e vernici",
    stuccolegno:"Legno", cera:"Legno", gommalacca:"Legno",
    colla_farina:"Colle e resine", epossidica:"Colle e resine",
    bicarbonato:"Idraulica e pulizia", calcare:"Idraulica e pulizia", sapone:"Idraulica e pulizia", antimuffa:"Idraulica e pulizia", sgrassante:"Idraulica e pulizia", ruggine:"Idraulica e pulizia", vetri:"Idraulica e pulizia",
    refrigerante:"Auto", lavavetri:"Auto",
    terriccio:"Giardino e attrezzi", afidi:"Giardino e attrezzi", due_tempi:"Giardino e attrezzi"
  };
  Object.keys(C).forEach(function(k){ window.BRICOL_PREP[k].cat = C[k]; });
  window.BRICOL_PREPCAT = ["Muratura","Pitture e vernici","Legno","Colle e resine","Idraulica e pulizia","Auto","Giardino e attrezzi"];
  var J = window.BRICOL_JOBPREP;
  J["mu-2"] = ["malta","maltanp","fissativo"];
  J["mu-4"] = ["pittura","fissativo","antimuffa"];
  J["fa-1"] = ["stuccolegno","cera"];
  J["va-4"] = ["ruggine"];
  J["au-1"] = ["refrigerante","lavavetri"];
})();
