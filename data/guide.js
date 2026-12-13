/* BricolApp — guide: schede informative per settore (nozioni, materiali, attrezzi, sicurezza).
   Formato: { id, settore, titolo, testo }
   Nel testo:  "# Titolo" = sottotitolo · "- voce" = elenco · "> testo" = riquadro avvertenza · riga vuota = nuovo paragrafo. */
window.BRICOL_GUIDE = [
{ id: "mu-g1", settore: "muratura", titolo: "Normativa: quando serve il Comune",
  testo: `Informazioni di carattere generale, valide in tutta Italia e verificate a dicembre 2026. Le regole cambiano nel tempo e da Comune a Comune: prima di costruire rivolgiti sempre all'ufficio tecnico del proprio Comune.

# I regimi edilizi
In Italia ogni lavoro rientra in uno di questi regimi:
- Edilizia libera: nessun titolo. Il glossario nazionale (DM 2 marzo 2018) elenca le opere che ne fanno parte, e i Comuni possono avere regole proprie
- CILA: comunicazione di inizio lavori, con asseverazione di un tecnico
- SCIA: segnalazione certificata, per interventi più importanti
- Permesso di costruire: nuove costruzioni e interventi pesanti

Il regime dipende dall'opera, dalle dimensioni, dalla zona e dagli eventuali vincoli paesaggistici o storici.

# Barbecue
Un barbecue in muratura di piccole dimensioni, in giardino e senza scopo di lucro, è di norma considerato elemento di arredo e rientra nell'edilizia libera, come fontane, muretti, fioriere e panche. Se è grande, ha una canna fumaria importante o si trova in zona vincolata o vicino ai confini, rivolgiti all'ufficio tecnico del proprio Comune.

# Forni a legna
Il caso è meno chiaro. Un piccolo forno da giardino può essere trattato come arredo, mentre una struttura fissa e voluminosa può richiedere CILA, SCIA o permesso di costruire. Non esiste una risposta unica: chiedi una conferma scritta all'ufficio tecnico.

# Camini, stufe e canne fumarie
- Riparare o sostituire un tratto di canna fumaria è di solito edilizia libera
- Una canna fumaria esterna nuova richiede di norma una pratica (spesso la SCIA); in zone vincolate serve anche l'autorizzazione paesaggistica
- Le stufe e i generatori a legna fino a 35 kW si installano secondo la norma UNI 10683:2022, rispettando le distanze di sicurezza dai materiali combustibili indicate dal costruttore
- L'installazione spetta a un'impresa abilitata, che rilascia la dichiarazione di conformità (DM 37/2008)
- Una canna fumaria già esistente si riutilizza solo dopo aver verificato compatibilità, integrità, tenuta e dimensionamento

> Prima di costruire o installare un forno, un camino, una stufa o un barbecue, chiedi all'ufficio tecnico del Comune.

# Stufe e camini a legna: regole ambientali
- In tutta Italia gli impianti a biomassa (legna, pellet) sono classificati da 1 a 5 stelle in base alle emissioni (DM 186/2017): la classe è indicata nel certificato dell'apparecchio
- I divieti e i limiti d'uso, però, sono stabiliti da Regioni e Comuni e cambiano molto: sono più severi nelle zone con aria molto inquinata, come il bacino padano, dove per esempio gli impianti con poche stelle possono essere vietati e per i nuovi serve una classe alta
- Nei periodi di accumulo degli inquinanti (di solito autunno e inverno) possono scattare limitazioni temporanee, anche per apparecchi già installati
- Per il pellet è richiesta una certificazione di qualità (per esempio classe A1)
- Prima di acquistare o installare un apparecchio, chiedi all'ufficio tecnico del proprio Comune (o all'ufficio ambiente) quali regole valgono nella tua zona

> Queste regole cambiano spesso e le informazioni in circolazione non sempre coincidono: controlla quelle aggiornate della propria Regione e rivolgiti all'ufficio tecnico del proprio Comune.

# Strutture, cemento armato e muri portanti
- Fondazioni, solai, travi e muri portanti sono opere strutturali: servono il progetto e la direzione lavori di un tecnico abilitato
- Per le opere in cemento armato va presentata la denuncia dei lavori allo sportello unico del Comune prima di iniziare, e a fine lavori serve il collaudo statico
- Omettere la denuncia è reato (arresto fino a 3 mesi o ammenda da 103 a 1.032 euro)
- Non risulta alcuna esenzione per chi costruisce da sé

> Le guide e le preparazioni di questa sezione riguardano opere non strutturali: per tutto il resto serve un tecnico.` },

{ id: "mu-g2", settore: "muratura", titolo: "Gli attrezzi del muratore",
  testo: `Per piccole opere in muratura serve una dotazione adeguata. Questi sono gli attrezzi, divisi per uso.

# Protezioni (sempre)
- Occhiali o visiera, guanti e scarpe robuste
- Mascherina FFP2 o FFP3 quando si taglia, si demolisce o si carteggia: la polvere di muratura contiene silice cristallina, nociva se respirata
- Cuffie con martelli e trapani a percussione
- Dove possibile, bagna il materiale o usa un aspiratore

# Per misurare
- Metro flessibile, lungo almeno 2 m (esistono anche misure maggiori)
- Rotella metrica, da almeno 20 m
- Livella a bolla: meglio averne anche una molto piccola per le rifiniture
- Filo a piombo
- Oggi si usano anche livella laser e telemetro laser

# Per preparare gli impasti
- Cazzuola e secchiello da edilizia, per piccole quantità
- Badile, per quantità un po' maggiori
- Carriola: utile anche per quantità non grandi, perché è più capiente del secchiello
- Betoniera, per quantità grandi: ne esistono modelli piccoli e maneggevoli, anche nei negozi di bricolage
- Frusta miscelatrice sul trapano: pratica per malte, colle e stucchi in piccole quantità

# Per demolire e sagomare
- Almeno due scalpelli, uno a punta acuta e uno a punta piatta, meglio con paracolpi a protezione della mano
- Mazzuolo per batterli, meglio con manico in plastica
- Martello con penna cavachiodi
- Trapano o tassellatore con percussore (oggi si trovano anche a batteria)
- Piccone, meglio con manico in plastica

# Per rifinire
- Uno o più cazzuolini per ritocchi, a punta triangolare o quadrata
- Spatole d'acciaio: una larga e quadrata e una a lama stretta, per le rifiniture
- Frattazzo (anche in spugna) e staggia per tirare a livello
- Pennelli
- Pinza taglia-piastrelle, indispensabile se si posano piastrelle
- Smerigliatrice con disco diamantato per tagliare piastrelle e laterizi, meglio con aspirazione della polvere` },

{ id: "mu-g3", settore: "muratura", titolo: "Materiali vari: argilla, colle, inerti, mattoni, refrattari",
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
- Per impermeabilizzare si usano oggi soprattutto vernici e guaine bituminose a freddo, che si stendono a pennello o a rullo

> Evita i prodotti a base di catrame di carbone (la vecchia «catramina»): in Europa le sostanze derivate dal catrame sono soggette a restrizioni perché cancerogene. Scegli prodotti bituminosi a freddo o guaine liquide, e in ogni caso leggi la scheda di sicurezza: guanti, occhiali e ambiente arieggiato.

# Sabbia, ghiaia, pietrisco, ciottoli
Il materiale lapideo sciolto si distingue per la dimensione dei granuli (granulometria).
- Sabbia: granuli fini; per l'edilizia si vende spesso come sabbia lavata e vagliata, con granuli fino a pochi millimetri
- Ghiaia: granuli arrotondati, da 2-4 mm (ghiaino) a 8 mm (ghiaietto), fino a 30 mm
- Pietrisco: dimensioni simili alla ghiaia, ma meno arrotondato perché ottenuto frantumando la roccia
- Ciottoli e pietrame: oltre i 3 cm

Per fare malta o calcestruzzo il materiale deve essere pulito e senza pezzi di legno, foglie o altro materiale organico. Si trova nelle rivendite di materiali edili.

# Mattoni
- Le dimensioni dei mattoni sono simili in tutto il mondo, perché legate alla mano dell'uomo
- Il mattone pieno standard italiano misura 25 × 12 × 5,5 cm, con i lati nel rapporto 1:2:4: così si compongono i muri nelle tre direzioni. Il lato da 12 × 5,5 si chiama testa o punta, quello da 25 × 5,5 lista o fascia
- Esistono misure diverse legate ai produttori e alle tradizioni locali: controlla sempre la scheda del prodotto
- I mattoni fatti a mano sono i più belli e i più costosi; esistono mattoni industriali che ne imitano le irregolarità a prezzi molto minori

# Materiali refrattari
Si dicono refrattari i materiali che resistono ad almeno 1000 °C senza rompersi né deformarsi. Servono per forni, barbecue, stufe e camini; per murarli si usa malta refrattaria, non la normale malta di cemento. Le caratteristiche importanti sono:
- Volume stabile (poca dilatazione con il caldo)
- Buona resistenza meccanica, soprattutto alle alte temperature
- Porosità minima, per resistere alle sostanze della combustione

Si fanno con argille a bassa impurità, impasto a secco con chamotte (refrattario già cotto e sbriciolato), forte compressione e cottura accurata. Gli ossidi di alluminio e di silicio danno refrattarietà.
- Per resistere a forti sbalzi di temperatura la grana è più grossolana e la plasticità minore
- Per rivestire forni dove il calore resta a lungo serve una grana finissima e densa
- I mattoni isolanti si fanno mescolando segatura all'argilla: brucia in cottura e lascia pori
- I mattoni ad alto contenuto di allumina resistono al calore e all'abrasione e sono adatti alle stufe
- Per le basi dei forni da pane l'allumina non dovrebbe superare il 30 %: troppa allumina rende il mattone troppo conduttivo e può bruciare il fondo delle pagnotte

> Forni, camini, stufe e barbecue richiedono una pratica in Comune: prima di costruirli chiedi all'ufficio tecnico del Comune.

# Mattoni refrattari
Si trovano in molte forme (mattoni, cunei, tavelle, listelli, anche antichizzati). I due tipi principali per caminetti, forni e barbecue sono:
- Rossi: per rivestire focolari di caminetti e barbecue, davanzali e piani fuoco dei forni a legna. Resistono fino a circa 1050 °C
- Bianchi: per focolari di caminetti e barbecue, pareti dei forni a legna, muretti e spallette. Resistono fino a circa 1300 °C` },

{ id: "mu-g4", settore: "muratura", titolo: "La malta: leganti, inerti e acqua",
  testo: `# Che cos'è la malta
La malta è l'impasto di un legante con acqua e un inerte (di solito sabbia). Prende il nome dal legante: di calce, di calce idraulica, di cemento, di gesso. Il rapporto tra i componenti è decisivo, perché il legante trasmette alla malta le sue caratteristiche di presa e indurimento.

- Malte aeree: fanno presa solo all'aria
- Malte idrauliche: fanno presa anche sott'acqua
- Malte magre (poco legante), grasse e molto grasse (molto legante)
- Malte bastarde: hanno più di un legante nello stesso impasto

# Malte premiscelate
Per i piccoli lavori conviene molto una malta premiscelata: il sacco contiene legante e inerte già dosati, basta aggiungere l'acqua indicata sulla confezione. Le malte prodotte in fabbrica sono classificate per resistenza e uso. Fare l'impasto a mano serve soprattutto quando si vuole una dose particolare o si lavorano quantità maggiori.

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
- Più acqua: più lavorabilità, ma meno resistenza e più rischio di crepe
- Meno acqua: meno lavorabilità, ma più resistenza
- Orientativamente, per le malte di cemento si usano da 0,5 a 0,7 kg di acqua per ogni kg di cemento, meno se la sabbia è umida
- Fissa la quantità di volta in volta, secondo il lavoro, e aggiungila sempre un po' alla volta

# Il cemento
Legante idraulico, nato da poco nell'edilizia ma oggi tra i più usati. Si ottiene cuocendo rocce calcaree e argillose a circa 1450 °C; il prodotto (clinker) viene macinato con gesso. Si vende in sacchi da 25 kg.
- Tipi: la norma europea li classifica da CEM I (Portland, il più comune) a CEM V, con aggiunta di altri componenti; esistono anche cementi bianchi, a presa rapida e antiacidi
- La classe di resistenza (32,5, 42,5 o 52,5) indica la resistenza dopo 28 giorni di maturazione
- Assorbe l'umidità e tende a ritirarsi (si limita con additivi)
- Essendo compatto, non lascia traspirare il muro
- Irrita la pelle e può causare allergie (contiene tracce di cromo esavalente, tenuto per legge sotto i 2 ppm con un riducente): guanti, occhiali e abiti lunghi

# La calce
Si ottiene cuocendo pietra calcarea (calce viva). Bagnata, la calce viva assorbe l'acqua, si scalda molto, si screpola e si gonfia: diventa calce spenta, aerea o grassello, una poltiglia bianca e morbida. Mescolata con sabbia dà una malta che fa presa solo all'aria. Il grassello si trova anche in sacchi di plastica e si usa soprattutto per rifinire intonaci; diluito, si può usare per tinteggiare.

# La calce idraulica
Si ottiene cuocendo calcari che contengono argilla. Oggi le calci idrauliche naturali si classificano per resistenza in NHL 2, NHL 3,5 e NHL 5: il numero indica la resistenza minima a compressione a 28 giorni (in N/mm²). Una classe più alta non è sempre la scelta migliore: su muri antichi e teneri conviene una classe bassa. Inizia la presa non prima di un'ora e la completa entro 48 ore; la presa si stabilizza dopo sei mesi.

# Quale malta per quale lavoro
- Calce idrata (grassello): intonaci interni e allettamento di mattoni interni. Lavorabilissima, ma resiste meno al gelo e all'inquinamento: da evitare negli intonaci esterni
- Calce idraulica: intonaci e mattoni, anche all'esterno
- Cemento: muratura in esterno e in interno, mattoni in esterno. Resistente e impermeabile, ma poco elastica: negli intonaci ha controindicazioni
- Bastarda (cemento e calce): intonaci esterni e mattoni, interni ed esterni. Il cemento dà impermeabilità, la calce dà lavorabilità e riduce il ritiro
- Gesso: rifiniture e piccoli ritocchi, solo in ambienti asciutti
- Calcestruzzo: basamenti e cordoli non strutturali; per le strutture si usa calcestruzzo certificato, progettato da un tecnico

> In un intonaco a più strati, il cemento deve diminuire dagli strati interni verso l'esterno, per evitare fessure. Più cemento non vuol dire malta migliore: su un supporto debole può favorire fessure e tensioni.

> Il calcestruzzo armato richiede calcoli, progetto e denuncia al Comune: non è un lavoro da fare da soli.

Le proporzioni dei vari impasti sono nelle preparazioni (sezione «Preparazioni» → Muratura).` },

{ id: "mu-g5", settore: "muratura", titolo: "Come impastare la malta: secchio, carriola, a terra, betoniera",
  testo: `Una buona malta si ottiene rispettando le proporzioni e mescolando con cura. La tecnica dipende dalla quantità.

# Nel secchio (fino a circa 10 kg)
- Mescola prima a secco inerte e legante con la cazzuola
- Solo quando il miscuglio è omogeneo, aggiungi l'acqua a piccole dosi, da un altro secchio o con un annaffiatoio, mescolando con la cazzuola
- Continua fino a un impasto morbido e privo di grumi
- Per piccole quantità puoi usare una frusta miscelatrice montata sul trapano, a bassa velocità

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

# Dopo la posa: la stagionatura
- La presa avviene con l'evaporazione dell'acqua e con la carbonatazione: deve essere lenta
- Bagna bene la muratura prima di intonacare
- Usa un po' più d'acqua nell'impasto d'estate
- Bagna la superficie intonacata per una settimana, sera e mattino, evitando le ore calde
- Proteggi il lavoro dal gelo e dal sole forte nei primi giorni
- Troppo grassello fa «ragnatele» (piccole fessure da ritiro): rispetta le dosi

> Guanti e occhiali sempre: cemento e calce sono caustici e irritano pelle e occhi.` }
,
{ id: "mu-g6", settore: "muratura", titolo: "Strutture in cemento armato: cosa c'è da sapere",
  testo: `Le fondazioni sono l'elemento principale di una costruzione: sorreggono l'edificio e ne distribuiscono il peso sul terreno. Oggi si fanno quasi sempre in cemento armato, cioè calcestruzzo con dentro barre d'acciaio: il calcestruzzo resiste alla compressione, l'acciaio alla trazione.

# Il lavoro sulle strutture non è bricolage
- Fondazioni, pilastri, travi e solai sono elementi portanti: vanno progettati e calcolati da un tecnico abilitato (ingegnere, architetto, geometra nei limiti di legge) e realizzati con un'impresa.
- Servono titolo edilizio, deposito strutturale e collaudo, secondo le norme tecniche per le costruzioni in vigore.
- Il fai da te riguarda semmai piccole opere non strutturali: un cordolo di un muretto in giardino, un massetto, un riempimento. Anche in questi casi, rivolgiti all'ufficio tecnico del proprio Comune per le regole che valgono.

# Come si conserva nel tempo
- Il ferro dentro il calcestruzzo è protetto dalla basicità del cemento, ma solo se è coperto da uno strato sufficiente di calcestruzzo compatto, il copriferro.
- Con gli anni l'anidride carbonica dell'aria (carbonatazione) e i cloruri (sali antighiaccio, ambiente marino) fanno perdere la protezione: l'acciaio arrugginisce, aumenta di volume e fa saltare il copriferro. Si vedono macchie di ruggine, fessure e distacchi con i ferri a vista.
- Cause frequenti: copriferro troppo sottile, calcestruzzo poroso o con troppa acqua, infiltrazioni d'acqua.
- Cosa fare: se vedi i ferri a vista in elementi portanti, non limitarti a ritoccare con la malta: chiama un tecnico. Per piccoli distacchi non strutturali si pulisce il ferro dalla ruggine, si tratta con un passivante e si ripristina con malta da ripristino adatta.

# Gli additivi del calcestruzzo
- Si aggiungono per rendere l'impasto più lavorabile con meno acqua, per rallentare o accelerare la presa, per resistere al gelo o ottenere altre prestazioni.
- Non servono a far degradare l'opera: un calcestruzzo ben progettato e posato dura molti decenni. Un impasto con troppa acqua, invece, rende meno e si fessura di più.
- Il calcestruzzo è poroso: assorbe umidità e isola poco dal caldo e dal freddo. Per questo si aggiungono isolanti, per esempio il cappotto.

# Ambiente e scelte
- La produzione del cemento consuma molta energia ed emette anidride carbonica: è una delle ragioni per usarne solo quanto serve. Nelle costruzioni leggere esistono alternative (legno, muratura in laterizio, blocchi isolanti).
- Calcestruzzo in cantiere o preconfezionato: il preconfezionato di impianto è più controllato e ha una classe di resistenza certificata. Confezionarlo in cantiere va bene per piccole quantità non strutturali, ma la qualità dipende da dosi e cura.
- Barre in acciaio inossidabile (austenitico) esistono e si usano in casi particolari, per esempio in ambienti molto aggressivi: costano molto di più e non sono necessarie per un'abitazione normale.
- Il rumore può passare attraverso le strutture rigide: per attenuarlo servono giunti elastici e pavimenti galleggianti, decisi in fase di progetto.

# Cose che non reggono
- Si sente dire che l'acciaio del cemento armato "schermi" i campi naturali, concentri ioni o alteri certe reti di linee ("reticolo di Hartmann", "rete di Curry"). Per queste idee non c'è dimostrazione scientifica: non fondare scelte costruttive su di esse.
- Una buona messa a terra delle armature è invece utile per la sicurezza elettrica e per la protezione dai fulmini: la progetta e certifica un elettricista abilitato.
- La bussola devia vicino al ferro, ma questo non significa che l'edificio faccia male a chi ci abita.

> Per ogni dubbio su fessure, cedimenti o ferri a vista in elementi portanti, ferma i lavori e chiedi un parere a un tecnico.` }
,
{ id: "mu-g7", settore: "muratura", titolo: "Murature portanti: laterizio e terra cruda",
  testo: `Le murature portanti reggono il peso dell'edificio. Chi costruisce o ristruttura sceglie i materiali anche per comfort, durata e consumi, non solo per il prezzo. Come per le strutture in cemento armato, la progettazione e il calcolo spettano a un tecnico abilitato; qui trovi le nozioni per capire e dialogare con chi progetta.

# Le qualità da confrontare
- Permeabilità al vapore e traspirabilità: la parete deve lasciar uscire l'umidità prodotta in casa senza lasciarsi attraversare dall'acqua di pioggia.
- Isolamento termico e inerzia termica (capacità di accumulare calore e restituirlo lentamente, utile contro il caldo estivo).
- Resistenza meccanica, peso, resistenza al fuoco, isolamento acustico.
- Costo, durata, facilità di posa e riciclabilità.
- La trasmittanza termica (U) misura quanto calore passa attraverso un metro quadrato di parete per ogni grado di differenza tra dentro e fuori: si esprime in W/m²K. Più è bassa, meglio la parete isola. I limiti da rispettare cambiano con zona climatica e tipo di intervento: chiedili al tecnico.

# I laterizi (mattoni in argilla cotta)
- Possono servire per muri pieni, tamponamenti, tramezzi, anche con intercapedine.
- Per ridurre peso e migliorare l'isolamento esistono i laterizi forati e porizzati: l'argilla viene impastata con un materiale che brucia in cottura e lascia piccole cavità.
- Come agente alleggerente si usano segatura di legno, pula di riso, perlite o sferette di polistirolo. Il polistirolo brucia in cottura e può lasciare residui; per chi vuole ridurre questo aspetto, sono preferibili i blocchi porizzati con materiali di origine naturale. Chiedi al produttore le dichiarazioni di prestazione e le certificazioni ambientali.
- I blocchi "a T" (tipo Trieste) permettono di fare pareti di spessore diverso con posa sfalsata, che riduce i ponti termici (punti dove il calore passa più facilmente).
- Nelle murature portanti i fori vanno disposti nella direzione dei carichi verticali.
- I giunti di malta orizzontali e verticali, e le zone di appoggio, sono le parti dove si perde più calore: si usano malte termiche o giunti sottili, secondo il blocco.

# La terra cruda
- Adobe: mattoni di argilla, sabbia e paglia, essiccati al sole. Pisé: terra battuta in casseri. Esistono anche blocchi industriali di terra cruda alleggerita.
- Vantaggi: grande massa termica, ottimo assorbimento dell'umidità, buona fonoassorbenza, riciclabile.
- Limiti: teme l'acqua, quindi servono basamento in pietra o mattoni cotti pieni, tetto con gronda ampia e protezione dall'umidità. In Italia la terra cruda strutturale è poco diffusa e richiede un tecnico esperto. Per costruire con questo materiale rivolgiti all'ufficio tecnico del proprio Comune per le regole urbanistiche e sismiche che valgono nella tua zona.
- Per tramezzi e murature interne non portanti, i blocchi in terra cruda sono più semplici da usare, anche a vista o con intonaco di terra.

# Cosa fare in pratica
- Scegli i materiali in base a clima, esposizione e uso della casa.
- Un buon isolamento si ottiene combinando muratura e isolante, ad esempio un cappotto esterno; evita ponti termici a ogni giunzione.
- Per il resto, affidati a un progettista e a un'impresa di fiducia.

> Per la parte strutturale e per i valori di legge su isolamento termico serve sempre un tecnico: ogni costruzione è un caso a sé.` }
,
{ id: "mu-g8", settore: "muratura", titolo: "Materiali isolanti: come scegliere",
  testo: `Un buon isolamento rallenta gli scambi di calore tra dentro e fuori: d'inverno tiene il caldo, d'estate impedisce che il calore entri. Oltre a questo, conviene guardare traspirabilità, sicurezza, impatto ambientale e salubrità del materiale.

# Cosa si chiede a un isolante
- Bassa conducibilità termica (più è bassa, meglio isola): è il valore lambda dichiarato dal produttore
- Densità e capacità di accumulare calore: i materiali più pesanti rallentano meglio il caldo estivo
- Permeabilità al vapore, per non trattenere l'umidità nella parete
- Isolamento acustico
- Comportamento al fuoco: va dichiarato dal produttore con la classe di reazione al fuoco
- Assenza di sostanze nocive, durata nel tempo, riciclabilità

# Materiali di origine sintetica o minerale
- Amianto (fibre e pannelli in cemento-amianto): vietato in Italia dal 1992. Se ne sospetti la presenza in un edificio vecchio, non toccarlo né forarlo: rivolgiti a un'impresa abilitata e alla propria azienda sanitaria
- Lana di vetro e lana di roccia: oggi non sono classificate come cancerogene se rispettano i criteri europei sulle fibre (le prove sulla biopersistenza), ma le fibre irritano pelle, occhi e vie respiratorie durante la posa. Usa guanti, occhiali, mascherina FFP2 e indumenti coprenti
- Polistirolo espanso ed estruso: isolano bene e costano poco ma non sono traspiranti e, se esposti al fuoco, bruciano emettendo fumi. Servono soluzioni che li proteggano dal fuoco
- Schiume ureiche: oggi poco usate, rilasciano formaldeide; evitale
- I materiali poco traspiranti, insieme a serramenti molto sigillati, possono trattenere l'umidità e favorire muffe se l'ambiente non viene ventilato

# Isolanti naturali
- Sughero: buon isolamento termico e acustico, traspirante, durevole
- Fibra di legno (pannelli): buon isolamento invernale ed estivo, traspirante, usata per pareti, tetti e pavimenti. È un materiale combustibile: non è una barriera al fuoco
- Fibra di cocco, canapa, lino, juta: pannelli o feltri flessibili
- Cellulosa: fiocchi insufflati o pannelli, tratta con sali di boro contro fuoco e muffe
- Lana di pecora: ottima per tetti, pareti e solai; trattata contro le tarme
- Argilla e mattoni in terra cruda: massa termica e fonoassorbenza

# Attenzione al sughero
- Il sughero in commercio può essere ottenuto in modi diversi
- Quello scuro legato con catrame, bitume o pece è poco stabile e va evitato
- Gli agglomerati espansi scuri si ottengono per cottura in forno: scegli prodotti che dichiarano di essere senza collanti
- Alcuni agglomerati chiari sono legati con resine sintetiche, che possono rilasciare composti volatili
- Cerca la scritta "sughero espanso naturale senza collanti" e chiedi la scheda tecnica

# Come si isola una parete esistente
- Cappotto: pannelli incollati e tassellati all'esterno, poi rasati e intonacati; è la soluzione più efficace perché riduce anche i ponti termici
- Isolamento interno: pannelli applicati alla parete o contro-parete di cartongesso o fibra di legno con isolante; riduce un po' lo spazio e va progettato bene per evitare condense
- Intercapedine: negli edifici con doppia parete si insuffla il materiale isolante nel vuoto

# Altri accorgimenti
- Le murature di laterizio ben dimensionate o porizzato spesso riducono la necessità di altri isolanti
- Le strutture isolate vanno progettate come un insieme: spessore, ponti termici, vapore e ventilazione
- Il valore di legge sulla trasmittanza e gli incentivi cambiano nel tempo: chiedi a un tecnico e all'ufficio tecnico del proprio Comune

> Per lavori su facciate, tetti e murature di ogni genere rivolgiti a un tecnico: il risultato dipende dall'insieme dei materiali, non solo dall'isolante.` },
{ id: "mu-g9", settore: "muratura", titolo: "Tetto e solai: il pacchetto di copertura",
  testo: `Il tetto protegge dalla pioggia, dalla neve e dal vento, ma deve anche far respirare la casa e tenerla fresca d'estate. Un tetto ben fatto è un pacchetto di strati: struttura portante, tavolato, isolante, camera di ventilazione, manto di copertura.

# Sicurezza prima di tutto
- Lavorare sui tetti è pericoloso: cadere dall'alto è una delle cause più frequenti di infortuni gravi
- Servono ponteggi, parapetti o sistemi anticaduta a norma (le cosiddette linee vita) secondo le regole sulla sicurezza dei cantieri
- Il rifacimento o la riparazione di un tetto spetta a un'impresa e a un tecnico abilitato. Le regole regionali sulle linee vita cambiano
- Ogni opera sulla copertura richiede una pratica edilizia: rivolgiti all'ufficio tecnico del proprio Comune

# Gli strati di un tetto in legno
- Travi portanti, di legno massiccio anche solo sgrossato o squadrato, appoggiate sulla muratura perimetrale
- Tavolato di legno (2-3 cm circa) oppure pannelli in fibra di legno o elementi in cotto, che restano a vista dalla parte interna
- Barriera o guaina traspirante: una membrana che lascia uscire il vapore e non fa passare l'acqua
- Isolante: pannelli in fibra di legno, sughero (in lastre o in trucioli), lana di roccia, cellulosa o lana
- Listoni di legno di altezza variabile (anche 10-12 cm) per fissare lo strato isolante
- Un secondo assito e una guaina impermeabile e traspirante
- Listelli per creare una camera di ventilazione sotto le tegole
- Manto di copertura: coppi o tegole in argilla, oppure lastre di pietra o altri materiali locali

# La ventilazione del tetto
- Una camera d'aria sotto il manto fa circolare l'aria dalla gronda al colmo
- D'estate porta via il calore accumulato e riduce la temperatura nel sottotetto
- D'inverno mantiene asciutto l'isolante e impedisce la condensa
- Il colmo deve restare aperto per far uscire l'aria: non allettarlo su malta lungo tutta la linea. Se usi la malta, mettila solo ai bordi esterni, dove il colmo appoggia sulle tegole, e mai al centro. Meglio usare elementi di colmo ventilati
- Una malta continua sotto il colmo può bloccare l'aria e portare l'acqua assorbita dal colmo fin dentro la casa

# Gronde e pluviali
- Servono canali di gronda e pluviali di rame o lamiera zincata o preverniciata: non vanno murati sotto la malta
- Allontana i pozzetti di raccolta dell'acqua piovana dalle fondazioni, per ridurre i rischi di umidità

# Isolamento e vapore
- Gli isolanti traspiranti lasciano uscire il vapore che sale dalla casa; una barriera al vapore ben posizionata evita invece che questo si fermi e condensi
- Cosa serve davvero dipende dalla stratigrafia, dalla zona climatica e dall'uso del sottotetto: il tecnico verifica il rischio di condensa
- Se il sottotetto è abitato, l'isolamento è essenziale. Se serve solo da ripostiglio, basta spesso isolare il solaio sotto
- Il vecchio tetto in paglia, in argilla o in legno non è del tutto scomparso: era durevole e isolante, ma oggi richiede tecniche e controlli antincendio molto particolari

# Solai in legno
- Travi e tavole di legno possono restare a vista per un effetto rustico
- Il legno deve essere sano e trattato contro tarli e funghi
- Per la portata, il dimensionamento e l'eventuale rinforzo di un solaio serve un tecnico abilitato: non caricare mai un solaio vecchio oltre il dovuto

> Il tetto è una delle parti più importanti e pericolose della casa: per progettare, sostituire o riparare la copertura rivolgiti a un tecnico e a un'impresa qualificata.` }
,
{ id: "mu-g10", settore: "muratura", titolo: "Camini e stufe oggi: i tipi di apparecchio",
  testo: `Il vecchio camino aperto, dove la legna brucia a vista e quasi tutto il calore esce dalla canna, oggi si costruisce ormai raramente: rende poco, inquina molto, consuma tanta aria e in diverse zone ha limiti per i nuovi impianti. Si installano soprattutto apparecchi a focolare chiuso, certificati e con rendimento alto. Questa guida ti aiuta a scegliere e a dialogare con progettista e installatore; non sostituisce né l'uno né l'altro.

# Gli apparecchi di oggi
- Inserto o caminetto a focolare chiuso: un focolare prefabbricato in acciaio o ghisa con sportello in vetro ceramico, che si incassa in un rivestimento in muratura o in cartongesso. Mantiene la vista del fuoco, ma controlla l'aria e rende molto di più di un camino aperto
- Termocamino: come l'inserto, ma scalda anche acqua per termosifoni o impianto a pavimento. Richiede un progetto idraulico e un impianto compatibile
- Stufa a legna: apparecchio indipendente in ghisa, acciaio o ceramica, con vetro e regolazione dell'aria. Si collega alla canna con un tubo di raccordo
- Stufa a pellet: brucia piccoli cilindri di legno pressato, alimentati da una coclea e regolati da una scheda elettronica. Ha un ventilatore per i fumi e richiede corrente elettrica. Può anche essere canalizzata e distribuire aria calda in altre stanze
- Termostufa: stufa a legna o pellet che scalda anche l'acqua dell'impianto
- Stufa a massa o in maiolica: accumula il calore in una grande massa e lo restituisce lentamente (vedi la guida dedicata)
- Cucina economica a legna: per cuocere e scaldare
- Caldaie a biomasse: per riscaldare tutta la casa, in genere con locale tecnico e pratica specifica

# Il camino aperto
- Resta in molte case antiche e a volte si ripara
- Rende poco, di solito attorno a un decimo o a un quinto del calore prodotto, e per bruciare consuma grandi quantità di aria della stanza
- Per modernizzarlo si può installare un inserto a focolare chiuso nella cavità esistente: serve un tecnico che verifichi la canna, di solito da intubare con un condotto adatto

# Rendimento e comfort
- Un apparecchio chiuso moderno rende in genere molto di più di un camino aperto, con consumi di legna ridotti
- La potenza va scelta in base al volume da scaldare e all'isolamento della casa: un apparecchio troppo potente brucia male, si sporca e surriscalda la stanza
- Pellet e legna sono combustibili diversi: il pellet è comodo e programmabile, ma serve corrente elettrica e manutenzione ordinaria; la legna è più economica se la procuri tu ma richiede carica manuale e spazio per stagionare

# Certificazioni e regole
- Gli apparecchi devono avere marcatura CE, dichiarazione di prestazione e le prove secondo la norma europea di prodotto (per esempio per stufe a legna, inserti e stufe a pellet)
- La classe ambientale (da 1 a 5 stelle) è indicata nel certificato dell'apparecchio e conta per le regole locali sull'uso
- L'installazione di apparecchi fino a 35 kW segue la norma UNI 10683 e va eseguita da un installatore abilitato, che rilascia la dichiarazione di conformità (DM 37/2008)
- Richieste e pratiche: rivolgiti all'ufficio tecnico del proprio Comune; per incentivi e regole ambientali controlla anche quelle della propria Regione

# Dove collocarlo
- In un locale adatto, con pavimento e pareti vicini protetti da materiali incombustibili e distanze dai materiali combustibili (travi, mobili, rivestimenti in legno) indicate dal costruttore
- La posizione migliore è al centro o vicino a una parete interna, con la canna il più possibile verticale e dentro la casa, per un buon tiraggio e meno dispersioni
- Verifica che il solaio regga il peso, soprattutto per stufe a massa e termocamini
- Ogni apparecchio ha la propria canna fumaria indipendente

> Fiamme, braci e fumi sono pericolosi: non installare da solo un apparecchio o una canna fumaria. Servono un progetto e un installatore abilitato; per le pratiche rivolgiti all'ufficio tecnico del proprio Comune.` },
{ id: "mu-g11", settore: "muratura", titolo: "Canna fumaria e comignolo: soluzioni moderne",
  testo: `La canna fumaria porta all'esterno i fumi della combustione. Una canna sbagliata o sporca compromette il tiraggio, fa condensa, può prendere fuoco e mette a rischio chi abita in casa. Qui trovi i principi generali e le soluzioni correnti.

# Che tipo di canna
- Canna in acciaio inox a doppia parete isolata: la soluzione più comune oggi, per nuove canne esterne o interne. L'isolamento mantiene calda la canna e riduce la condensa
- Canna in ceramica o refrattario con isolante e mantello esterno: robusta e durevole, usata anche in nuove costruzioni
- Intubamento (relining) di una vecchia canna in muratura: dentro la canna esistente si inserisce un condotto in inox o altro materiale adatto. Spesso è necessario quando si collega un apparecchio moderno, perché la vecchia canna è sovradimensionata, sporca o non a tenuta
- Mai tubi in materiali non adatti: PVC, alluminio, lamiera zincata per i fumi della legna non vanno bene
- Sezione circolare di solito: dà il miglior tiraggio

# Il dimensionamento
- La sezione e l'altezza giuste dipendono dall'apparecchio (potenza, temperatura e portata dei fumi), dall'altezza della canna e dall'altitudine
- Il costruttore indica nel manuale il diametro del raccordo e della canna e la depressione minima richiesta
- Il calcolo di verifica si fa con la norma europea sul dimensionamento dei camini (UNI EN 13384); lo esegue chi progetta o installa
- Una canna troppo grande raffredda i fumi e li fa rientrare; una troppo piccola non basta a scaricarli

# Come deve essere realizzata
- Il più possibile dritta e verticale, con poche curve; sono accettate poche deviazioni a 45° o meno, e tratti orizzontali molto brevi
- Un solo apparecchio per canna: non collegare altri apparecchi
- Autoportante e distanziata dalle strutture combustibili secondo le indicazioni del produttore, con attraversamenti dei solai in sicurezza
- Con camera di raccolta e sportello di ispezione alla base per pulizia e controllo
- Pellet: la canna è obbligatoria; lo scarico dei fumi a parete non è ammesso dalle norme di installazione per questi apparecchi
- Apparecchi a pellet e a biomassa hanno requisiti di tenuta specifici: chiedi all'installatore

# Il comignolo
- Deve evitare l'ingresso di pioggia e neve e favorire lo scarico anche con vento
- Deve sporgere oltre il tetto e fuori dalla zona di riflusso: la quota di sbocco dipende dalla norma di installazione, dall'inclinazione e dalla distanza dal colmo. Come ordine di grandezza almeno 50 cm oltre il colmo, ma il valore giusto lo stabilisce il progettista; evita ostacoli vicini (alberi, edifici più alti)
- Il comignolo antivento ha profili che migliorano lo scarico
- Cappelli, terminali e aspiratori si scelgono con il costruttore: gli aspiratori elettrici sono ammessi solo se previsti dal costruttore dell'apparecchio

# Manutenzione e sicurezza
- Pulizia e controllo periodico da parte di uno spazzacamino o un tecnico abilitato, di norma almeno una volta l'anno; più spesso se si usa molto la legna
- Controlla che non ci siano nidi, foglie o ostruzioni al comignolo, soprattutto dopo un lungo periodo di inattività
- Pulisci solo con la canna fredda e l'apparecchio spento
- Un incendio di canna fumaria è molto pericoloso: in caso di fiamme o rumore di fuoco nella canna chiama subito i Vigili del Fuoco
- Rilevatore di monossido di carbonio sempre presente nelle stanze con apparecchi a combustione

> Per nuove canne, intubamenti o modifiche rivolgiti a un installatore o a un tecnico abilitato e all'ufficio tecnico del proprio Comune.` },
{ id: "mu-g12", settore: "muratura", titolo: "Il tiraggio di stufe e camini moderni",
  testo: `Il tiraggio è la spinta che porta i fumi su per la canna. Negli apparecchi chiusi di oggi dipende da canna, aria disponibile, temperatura e regolazione, ed è molto più controllato che nei camini aperti.

# Tiraggio naturale e tiraggio forzato
- Apparecchi a legna (stufe, inserti, termocamini): di norma tiraggio naturale. I fumi caldi, più leggeri dell'aria, salgono e creano una depressione in canna che richiama l'aria nel focolare. Servono canna adatta, abbastanza altezza e fumi caldi
- Stufe a pellet: hanno un ventilatore che estrae i fumi e uno che soffia l'aria. Il tiraggio è in gran parte forzato, ma serve comunque una canna in buono stato, a tenuta e dimensionata secondo il costruttore
- Il costruttore indica nel manuale la depressione minima richiesta alla base della canna (misurata in pascal): un tecnico la verifica con un manometro

# L'aria di combustione
- Bruciare richiede molta aria: la legna ne consuma diversi metri cubi per ogni chilo. Se non arriva aria dall'esterno, l'apparecchio la prende dalla stanza, creando depressione e fumo di ritorno
- Presa d'aria esterna dedicata: un condotto con griglia, che porta aria direttamente all'apparecchio (spesso dal basso o da dietro) oppure nella stanza. È richiesta dalle norme di installazione
- Apparecchi stagni (a circuito stagno): prendono tutta l'aria dall'esterno tramite un condotto e non la sottraggono alla stanza. Sono la scelta giusta per case molto isolate, a basso consumo o con ventilazione meccanica
- Le case moderne con infissi molto ermetici hanno poca aria che entra naturalmente: la presa d'aria esterna è ancora più importante
- Attenzione a cappe da cucina potenti, ventilazione meccanica controllata, asciugatrici con scarico, o un secondo apparecchio acceso nella stessa stanza: possono creare depressione e inversione dei fumi. Chiedi all'installatore come coordinarli

# Come accendere e regolare
- Accendi preferibilmente dall'alto: ceppi grossi in basso, legna più piccola sopra e accendino in cima. Così i fumi si scaldano subito, salgono meglio e fumano meno
- Usa legna ben stagionata (asciutta da almeno uno o due anni, bassa umidità): la legna umida fa fumo, sporca vetro e canna e rende poco
- Nelle fasi di accensione tieni l'aria aperta; a regime regola l'aria secondo le istruzioni del costruttore, senza soffocare il fuoco
- Non chiudere mai del tutto la valvola o l'aria con fiamma viva: rischio di monossido di carbonio
- Non sovraccaricare l'apparecchio e non farlo funzionare per ore al minimo con legna grossa: brucia male e sporca la canna
- Pellet: usa pellet di qualità certificata e fai la manutenzione ordinaria (pulizia del braciere, cassetto cenere) secondo il manuale

# Se il tiraggio non funziona
- Fumo in casa all'accensione: prova ad aprire una finestra o la presa d'aria esterna, e a pre-riscaldare la canna con un po' di carta
- Fumo che rientra a fuoco avviato: canna fredda, troppo larga, ostruita, o comignolo influenzato dal vento o da alberi vicini
- Vetro che si annerisce: legna umida, poca aria, canna fredda o apparecchio sovradimensionato
- Stufa a pellet che si spegne o va in errore: controlla pulizia, pellet e canna; un tecnico verifica depressione e tenuta
- Altre cause: tubo di raccordo con troppe curve, tratti orizzontali lunghi, perdite di tenuta, pulizie mancate
- I rimedi artigianali (teli, lamiere improvvisate, tubi aggiunti sul comignolo) sono sconsigliati: chiama l'installatore

> Se esce fumo in casa spegni l'apparecchio, arieggia subito il locale e non riaccendere finché non è stato controllato da un tecnico: il fumo contiene monossido di carbonio, un gas pericoloso e inodore. Tieni in casa un rilevatore.` },
{ id: "mu-g13", settore: "muratura", titolo: "Calore, rendimento e scelta dell'apparecchio",
  testo: `Scegliere bene un apparecchio a legna o pellet significa scaldare davvero, consumare poco e rispettare l'aria.

# Come si scambia il calore
- Conduzione: il calore passa tra corpi a contatto, come attraverso un muro
- Convezione: il calore viene portato da un fluido in movimento (aria o acqua). L'aria calda sale verso il soffitto, quindi in alto fa più caldo che in basso
- Irraggiamento: il calore si trasmette senza contatto e scalda le superfici e le persone; è tipico di vetro, ceramica e stufe a massa
- In genere i tre modi agiscono insieme: le stufe a convezione scaldano velocemente l'aria, le stufe a irraggiamento danno un calore più uniforme e duraturo

# Come scegliere la potenza
- La potenza (in kW) va scelta in base al volume da scaldare e all'isolamento della casa. Il progettista la calcola; chiedi un calcolo del fabbisogno prima di comprare
- Un apparecchio troppo potente non scalda meglio: lavora al minimo, brucia male, sporca vetro e canna e surriscalda il locale
- Case moderne e ben isolate richiedono potenze molto basse: spesso bastano pochi kW. Per case vecchie e poco isolate si valuta prima di migliorare l'isolamento

# Rendimento e ambiente
- Gli apparecchi moderni hanno rendimenti molto più alti dei camini aperti ed emissioni più basse, soprattutto se hanno combustione ottimizzata con aria primaria e secondaria
- Le regole europee di progettazione ecocompatibile, in vigore per i nuovi apparecchi, fissano limiti di emissioni e rendimento minimo
- La classe ambientale a stelle (da 1 a 5) indica la qualità delle emissioni; conta per le regole su uso, divieti e incentivi
- Per incentivi e detrazioni (che cambiano nel tempo) informati presso un tecnico e l'ufficio tecnico del proprio Comune

# Combustibile
- Legna: dura, ben stagionata, tagliata e accatastata al riparo e all'aria per almeno uno o due anni. Il contenuto d'acqua deve essere basso
- Pellet: scegli prodotti certificati, conservali all'asciutto
- Non bruciare mai rifiuti, plastica, legno verniciato, truciolato o trattato: producono sostanze tossiche e rovinano la canna

# Accessori utili
- Guanti da lavoro resistenti al calore
- Secchiello metallico con coperchio per la cenere: mettila solo quando è completamente fredda (le braci possono restare accese per giorni)
- Paletta, scopetta e attizzatoio
- Parafuoco o protezione del pavimento davanti all'apparecchio
- Rilevatore di monossido di carbonio e di fumo
- Spazzola e attrezzi per la pulizia ordinaria, se previsti dal costruttore

# Manutenzione
- Pulizia ordinaria della camera e del vetro, secondo il manuale
- Controllo e pulizia annuale della canna e dell'apparecchio da parte di un tecnico abilitato, con registrazione sul libretto dell'impianto, se previsto
- Sostituisci le guarnizioni dello sportello quando si seccano o si rompono

> Gli apparecchi vanno installati da personale abilitato, che rilascia la dichiarazione di conformità. Per le regole locali rivolgiti all'ufficio tecnico del proprio Comune.` },
{ id: "mu-g14", settore: "muratura", titolo: "La stufa a massa e in maiolica",
  testo: `La stufa a massa, detta anche stufa ad accumulo, Kachelofen o stufa in maiolica, accumula il calore in una grande massa refrattaria e lo cede lentamente alla stanza, soprattutto per irraggiamento. È diffusa nei Paesi di lingua tedesca e in alcune zone del Nord Italia, e oggi è tornata di moda anche come stufa a basse emissioni.

# Come funziona
- Una camera di combustione, di solito con vetro, brucia una carica di legna in poco tempo e con alte temperature: la combustione è molto pulita
- I fumi percorrono canali interni (i "giri di fumo") che cedono calore alla massa
- La massa accumula il calore e lo restituisce lentamente nell'arco di molte ore
- Il rivestimento può essere intonacato a calce o in piastrelle di maiolica o ceramica, che hanno anche la funzione di condurre il calore dal refrattario all'ambiente

# Vantaggi
- Si carica poche volte al giorno
- Calore uniforme e costante, con temperatura superficiale moderata
- Combustione pulita se ben progettata
- Può essere l'unica fonte di calore in una casa ben isolata
- Si abbina bene a pannelli solari e a spazi con serra

# Limiti e attenzioni
- Si progetta e si costruisce per l'ambiente da riscaldare: serve un progettista o un fumista
- È pesante: il solaio o il basamento deve reggere il carico (un tecnico lo verifica)
- Si scalda lentamente: serve tempo per partire e conviene accenderla con regolarità
- Costa più di una normale stufa prefabbricata, ma i costi di manutenzione sono bassi
- Esistono anche versioni prefabbricate ad accumulo, con certificazione di prodotto: sono una buona soluzione se non vuoi costruire

# Dove metterla
- Preferibilmente verso il centro della casa, così il calore irraggia verso più locali
- Con distanza dai materiali combustibili e protezione per evitare scottature

# Chi la costruisce
- Un fumista o un installatore abilitato, che rilascia la dichiarazione di conformità
- Serve una canna fumaria adeguata e indipendente
- Verifica sempre le regole ambientali e urbanistiche: rivolgiti all'ufficio tecnico del proprio Comune

> La stufa a massa non è un lavoro da improvvisare: rivolgiti a un fumista o a un installatore abilitato.` }
];
