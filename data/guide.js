/* BricolApp — guide: schede informative per settore (nozioni, materiali, attrezzi, sicurezza).
   Formato: { id, settore, titolo, testo, fonte }
   Nel testo:  "# Titolo" = sottotitolo · "- voce" = elenco · "> testo" = riquadro avvertenza · riga vuota = nuovo paragrafo.
   Le guide dal manuale sono riassunte e riscritte con parole nostre. */
window.BRICOL_GUIDE = [
{ id: "mu-g1", settore: "muratura", titolo: "Normativa: quando serve il Comune",
  fonte: "Manuale completo del fai da te, Giunti Demetra — Muratura, Nozioni di base, p. 10",
  testo: `Le opere pensate per durare nel tempo, a differenza di quelle provvisorie, sono quasi sempre regolate da leggi statali o regionali e da norme locali.

# Dove serve una pratica
- Camini e forni, sia interni sia esterni
- Stufe in muratura
- Barbecue, anche di piccole dimensioni

Per queste opere valgono precise disposizioni del codice civile e dei regolamenti locali, compresi quelli di igiene. Va avviata una pratica autorizzativa presso il Comune.

# Cosa fare
- Prima di iniziare, rivolgiti agli uffici del Comune: le informazioni sono gratuite
- Chiedi quali pratiche servono, quali distanze rispettare e quali regole di igiene valgono

> Le norme possono cambiare da Comune a Comune e nel tempo: verifica sempre con l'ufficio tecnico prima di costruire.` },

{ id: "mu-g2", settore: "muratura", titolo: "Gli attrezzi del muratore",
  fonte: "Manuale completo del fai da te, Giunti Demetra — Muratura, Nozioni di base, pp. 10-13",
  testo: `Per piccole opere in muratura serve una dotazione adeguata. Questi sono gli attrezzi, divisi per uso.

# Per misurare
- Metro flessibile, lungo almeno 2 m (esistono anche misure maggiori)
- Rotella metrica, da almeno 20 m
- Livella a bolla: meglio averne anche una molto piccola per le rifiniture
- Filo a piombo

# Per preparare gli impasti
- Cazzuola e secchiello da edilizia, per piccole quantità
- Badile, per quantità un po' maggiori
- Carriola: utile anche per quantità non grandi, perché è più capiente del secchiello e rende l'impasto più facile da lavorare
- Betoniera, per quantità grandi: ne esistono modelli piccoli e maneggevoli, anche nei negozi di bricolage

# Per demolire e sagomare
- Almeno due scalpelli, uno a punta acuta e uno a punta piatta, meglio con paracolpi a protezione della mano
- Mazzuolo per batterli, meglio con manico in plastica
- Martello con penna cavachiodi
- Trapano elettrico con percussore
- Piccone, meglio con manico in plastica

# Per rifinire
- Uno o più cazzuolini per ritocchi, a punta triangolare o quadrata
- Spatole d'acciaio: una larga e quadrata e una a lama stretta, per le rifiniture
- Frattazzo
- Pennelli
- Pinza taglia-piastrelle, indispensabile se si posano piastrelle
` },

{ id: "mu-g3", settore: "muratura", titolo: "Materiali vari: argilla, colle, inerti, mattoni, refrattari",
  fonte: "Manuale completo del fai da te, Giunti Demetra — Muratura, Nozioni di base, pp. 10-16",
  testo: `# Argilla
Nasce dallo sfaldamento delle rocce, per effetto di vento, pioggia e gelo. Le particelle sono finissime (in media sotto 0,002 mm): sciolta in acqua impiega molti giorni a depositarsi. Per questo è plastica, si indurisce asciugando e cuocendo, perde volume e a secco è impermeabile. Con la cottura cambia colore (dal bianco al crema, al rosso fino quasi al nero), diventa più densa, solida e impermeabile.

# Argilla espansa (leca)
Granuli per strati isolanti e drenanti. Si vende in sacchi nelle rivendite di materiali edili.

# Colle, stucchi e sigillanti
- Per unire il legno, la colla migliore è la vinilica: stendila su superfici pulite dalla polvere
- Segui le istruzioni del produttore per quantità e tempi di incollaggio
- Usa morsa o morsetti per tenere unite le parti
- Lo stucco esiste per legno e per muratura: segui le indicazioni sull'acqua e stendilo con una spatola, senza spessori eccessivi
- Lo stucco non ha la resistenza del cemento: serve solo a sigillare e a rifinire
- Per sigillare o unire tubi in plastica usa il silicone
- Per uno strato impermeabile si usa la catramina, che si stende con un pennello (brico center, ferramenta, colorifici, rivendite edili)

> La catramina è un prodotto al catrame: usa guanti e ambiente arieggiato e leggi la scheda di sicurezza. Oggi esistono anche guaine e vernici bituminose a freddo.

# Sabbia, ghiaia, pietrisco, ciottoli
Il materiale lapideo sciolto si distingue per la dimensione dei granuli (granulometria).
- Sabbia: granuli tra 0,6 e 2 mm
- Ghiaia: granuli arrotondati, da 2-4 mm (ghiaino) a 8 mm (ghiaietto), fino a 30 mm
- Pietrisco: dimensioni simili alla ghiaia, ma meno arrotondato perché ottenuto frantumando la roccia
- Ciottoli e pietrame: oltre i 3 cm

Per fare malta o calcestruzzo il materiale deve essere pulito e senza pezzi di legno, foglie o altro materiale organico. Si trova nelle rivendite di materiali edili.

# Mattoni
- Le dimensioni dei mattoni sono simili in tutto il mondo, perché legate alla mano dell'uomo
- Il mattone unificato italiano misura 25 × 12 × 5,5 cm, con i lati nel rapporto 1:2:4: così si compongono i muri nelle tre direzioni
- Restano misure diverse legate alle tradizioni locali
- I mattoni fatti a mano sono i più belli e i più costosi; esistono mattoni industriali che ne imitano le irregolarità a prezzi molto minori

> Forni, camini, stufe e barbecue richiedono una pratica in Comune: prima di costruirli chiedi all'ufficio tecnico del Comune.

# Materiali refrattari
Si dicono refrattari i materiali che resistono ad almeno 1000 °C senza rompersi né deformarsi. Servono per forni, barbecue, stufe e camini. Le caratteristiche importanti sono:
- Volume stabile (poca dilatazione con il caldo)
- Buona resistenza meccanica, soprattutto alle alte temperature
- Porosità minima, per resistere alle sostanze della combustione

Si fanno con argille a bassa impurità, impasto a secco con chamotte (refrattario già cotto e sbriciolato), forte compressione e cottura accurata. Gli ossidi di alluminio e di silicio danno refrattarietà.
- Se servono soprattutto resistenza ai forti sbalzi di temperatura, la grana è più grossolana e la plasticità minore
- Per rivestire forni dove il calore resta a lungo serve una grana finissima e densa
- Per i mattoni isolanti si mescola segatura all'argilla: brucia in cottura e lascia pori
- Mattoni ad alto contenuto di allumina: resistono al calore e all'abrasione, adatti alle stufe
- Per le basi dei forni da pane l'allumina non dovrebbe superare il 30 %: troppa allumina rende il mattone troppo conduttivo e può bruciare il fondo delle pagnotte

# Mattoni refrattari
Si trovano in molte forme (mattoni, cunei, tavelle, listelli, anche antichizzati). I due tipi principali per caminetti, forni e barbecue sono:
- Rossi: per rivestire focolari di caminetti e barbecue, davanzali e piani fuoco dei forni a legna. Resistono fino a circa 1050 °C
- Bianchi: per focolari di caminetti e barbecue, pareti dei forni a legna, muretti e spallette. Resistono fino a circa 1300 °C` },

{ id: "mu-g4", settore: "muratura", titolo: "La malta: leganti, inerti e acqua",
  fonte: "Manuale completo del fai da te, Giunti Demetra — Muratura, Nozioni di base, pp. 16-23",
  testo: `# Che cos'è la malta
La malta è l'impasto di un legante con acqua e un inerte (di solito sabbia). Prende il nome dal legante: di calce, di calce idraulica, di cemento, di gesso. Il rapporto tra i componenti è decisivo, perché il legante trasmette alla malta le sue caratteristiche di presa e indurimento.

- Malte aeree: fanno presa solo all'aria
- Malte idrauliche: fanno presa anche sott'acqua
- Malte magre (poco legante), grasse e molto grasse (molto legante)
- Malte bastarde: hanno più di un legante nello stesso impasto

# La sabbia
Può essere di cava, di fiume o di mare. Quella di mare contiene sali ed è poco adatta. Per gli intonaci è consigliata la sabbia di fiume, con granuli spigolosi.

Come riconoscere una buona sabbia:
- Strofinata o stretta in pugno, stride
- Raccolta in un panno bianco, non lo macchia né lascia terra

Non è adatta una sabbia che:
- Ha odore e colore di terreno fangoso
- Lasciata sul terreno si copre presto d'erba
- Rimasta a lungo ammucchiata all'aperto, al sole o alle piogge: si riempie di terra e si scompone

# Gli inerti
- Sabbia fine: intonaci lisci
- Sabbia media: intonaci grezzi e murature
- Sabbia grossa: intonaci rustici e murature

Di solito, più grande è l'inerte, maggiore è la resistenza della malta; più fine è, migliore è la lavorabilità. La granulometria si ottiene setacciando la sabbia con setacci a fori diversi. Si possono usare anche polvere di marmo, pozzolana, argilla cotta e mattoni frantumati. Per il calcestruzzo serve anche la ghiaia. Gli inerti frenano il ritiro e riducono le crepe.

# L'acqua
Ha la stessa importanza di legante e inerte, per qualità e per quantità.
- La più adatta è l'acqua potabile
- Temperatura ideale tra 14 e 20 °C: un'acqua appena tiepida favorisce la presa
- Più acqua: più lavorabilità, ma meno resistenza
- Meno acqua: meno lavorabilità, ma più resistenza
- Fissa la quantità di volta in volta, secondo il lavoro

# Il cemento
Legante idraulico, nato da poco nell'edilizia ma oggi tra i più usati. Si ottiene cuocendo rocce calcaree a circa 1450 °C; il prodotto (clinker) viene macinato. Si vende in sacchi da 25 kg.
- Tipi: Portland (il più comune), pozzolanico, d'altoforno; esistono anche cementi bianchi, a presa rapida e antiacidi
- La resistenza si misura dopo 28 giorni di maturazione
- Assorbe l'umidità e tende a ritirarsi (si limita con additivi)
- Essendo compatto, non lascia traspirare il muro

# La calce
Si ottiene cuocendo pietra calcarea (calce viva). Bagnata, la calce viva assorbe l'acqua, si scalda molto, si screpola e si gonfia: diventa calce spenta, aerea o grassello, una poltiglia bianca e morbida. Mescolata con sabbia dà una malta che fa presa solo all'aria. Il grassello si trova anche in sacchi di plastica e si usa soprattutto per rifinire intonaci; diluito, si può usare per tinteggiare.

# La calce idraulica
Si ottiene cuocendo calcari che contengono argilla. L'indice di idraulicità la divide in debolmente, mediamente, propriamente ed eminentemente idraulica. Oggi si produce anche artificialmente, in stabilimento. Inizia la presa non prima di un'ora e la completa entro 48 ore; si stabilizza dopo sei mesi.

# Quale malta per quale lavoro
- Calce idrata (grassello): intonaci interni e allettamento di mattoni interni. Lavorabilissima, ma resiste meno al gelo e all'inquinamento: da evitare negli intonaci esterni
- Calce idraulica: intonaci e mattoni, anche all'esterno
- Cemento: muratura in esterno e in interno, mattoni in esterno. Resistente e impermeabile, ma poco elastico: negli intonaci ha controindicazioni
- Bastarda (cemento e calce): intonaci esterni e mattoni, interni ed esterni. Il cemento dà impermeabilità, la calce dà lavorabilità e riduce il ritiro
- Gesso: rifiniture e piccoli ritocchi, solo in ambienti asciutti
- Calcestruzzo: fondazioni e strutture di sostegno

> Il calcestruzzo armato richiede calcoli tecnici da affidare a professionisti, salvo lavori poco impegnativi.

Le proporzioni dei vari impasti sono nelle preparazioni (sezione «Preparazioni» → Muratura).` },

{ id: "mu-g5", settore: "muratura", titolo: "Come impastare la malta: secchio, carriola, a terra, betoniera",
  fonte: "Manuale completo del fai da te, Giunti Demetra — Muratura, Nozioni di base, pp. 18-21",
  testo: `Una buona malta si ottiene rispettando le proporzioni e mescolando con cura. La tecnica dipende dalla quantità.

# Nel secchio (fino a circa 10 kg)
- Mescola prima a secco inerte e legante con la cazzuola
- Solo quando il miscuglio è omogeneo, aggiungi l'acqua a piccole dosi, da un altro secchio o con un annaffiatoio, mescolando con la cazzuola
- Continua fino a un impasto morbido e privo di grumi

# Nella carriola
- Stesso procedimento e stessi attrezzi del secchio
- Più comoda per quantità non piccole

# A terra, per quantità maggiori
- Lavora su una superficie piana e pulita, con il badile
- Mescola inerte e legante fino a formare un cratere basso e largo
- Versa al centro una parte dell'acqua
- Allarga il cratere mescolando con un po' d'acqua, poi unisci l'acqua rimasta

> In casa stendi prima un telo di plastica robusto per proteggere il pavimento.

# Con la betoniera
- Riempi il bicchiere con l'inerte asciutto e fai ruotare
- Aggiungi il legante e infine l'acqua
- Lascia in funzione per un po', poi prendi l'impasto ruotando il bicchiere verso il basso
- Per la calce idraulica: metti nella macchina circa 2/3 dell'acqua, unisci la calce e, mescolando, aggiungi la sabbia a gradi e infine l'acqua rimasta
- Per alcune calci idrauliche per intonaci, lascia riposare l'impasto circa un'ora prima dell'uso

# Dopo la posa: la stagionatura dell'intonaco di calce
- La presa avviene con l'evaporazione dell'acqua e con la carbonatazione: deve essere lenta
- Bagna bene la muratura prima di intonacare
- Usa un po' più d'acqua nell'impasto d'estate
- Bagna la superficie intonacata per una settimana, sera e mattino, evitando le ore calde
- Troppo grassello fa «ragnatele» (piccole fessure da ritiro): rispetta le dosi` }
];
