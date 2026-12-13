/* BricolApp — guide: schede informative per settore (nozioni, materiali, attrezzi, sicurezza).
   Formato: { id, settore, titolo, testo }
   Nel testo:  "# Titolo" = sottotitolo · "- voce" = elenco · "> testo" = riquadro avvertenza · riga vuota = nuovo paragrafo. */
window.BRICOL_GUIDE = [
{ id: "mu-g1", settore: "muratura", titolo: "Normativa: quando serve il Comune",
  testo: `Informazioni verificate a dicembre 2026. Le regole cambiano nel tempo e da Comune a Comune: prima di costruire chiedi sempre all'ufficio tecnico del Comune.

# I regimi edilizi
In Italia ogni lavoro rientra in uno di questi regimi:
- Edilizia libera: nessun titolo. Il glossario nazionale (DM 2 marzo 2018) elenca le opere che ne fanno parte, e i Comuni possono avere regole proprie
- CILA: comunicazione di inizio lavori, con asseverazione di un tecnico
- SCIA: segnalazione certificata, per interventi più importanti
- Permesso di costruire: nuove costruzioni e interventi pesanti

Il regime dipende dall'opera, dalle dimensioni, dalla zona e dagli eventuali vincoli paesaggistici o storici.

# Barbecue
Un barbecue in muratura di piccole dimensioni, in giardino e senza scopo di lucro, è di norma considerato elemento di arredo e rientra nell'edilizia libera, come fontane, muretti, fioriere e panche. Se è grande, ha una canna fumaria importante o si trova in zona vincolata o vicino ai confini, chiedi al Comune.

# Forni a legna
Il caso è meno chiaro. Un piccolo forno da giardino può essere trattato come arredo, mentre una struttura fissa e voluminosa può richiedere CILA, SCIA o permesso di costruire. Non esiste una risposta unica: chiedi una conferma scritta all'ufficio tecnico.

# Camini, stufe e canne fumarie
- Riparare o sostituire un tratto di canna fumaria è di solito edilizia libera
- Una canna fumaria esterna nuova richiede di norma una pratica (spesso la SCIA); in zone vincolate serve anche l'autorizzazione paesaggistica
- Le stufe e i generatori a legna fino a 35 kW si installano secondo la norma UNI 10683:2022, rispettando le distanze di sicurezza dai materiali combustibili indicate dal costruttore
- L'installazione spetta a un'impresa abilitata, che rilascia la dichiarazione di conformità (DM 37/2008)
- Una canna fumaria già esistente si riutilizza solo dopo aver verificato compatibilità, integrità, tenuta e dimensionamento

> Prima di costruire o installare un forno, un camino, una stufa o un barbecue, chiedi all'ufficio tecnico del Comune.

# Stufe e camini a legna in Lombardia
- Gli impianti si classificano da 0 a 5 stelle
- Quelli a 0, 1 e 2 stelle sono vietati; per usare un impianto già installato servono di norma almeno 3 stelle, con alcune eccezioni (per esempio unico sistema di riscaldamento, alta efficienza, piccoli apparecchi occasionali)
- I nuovi impianti devono avere almeno 4 stelle e rispettare limiti di emissione delle polveri, più severi sotto i 300 m di quota
- Dal 1° ottobre al 31 marzo, nei periodi di accumulo degli inquinanti, scattano misure temporanee più severe: per esempio il divieto di usare impianti fino a 3 stelle dove esiste un riscaldamento alternativo
- Il pellet deve essere certificato in classe A1

> Queste regole cambiano spesso e le informazioni in circolazione non sempre coincidono: controlla quelle aggiornate della Regione e del tuo Comune.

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

> Guanti e occhiali sempre: cemento e calce sono caustici e irritano pelle e occhi.` },
{ id: "mu-g6", settore: "muratura", titolo: "Alzare una parete divisoria in mattoni",
  testo: `Una parete divisoria (tramezzo) non regge il peso dell'edificio: serve a dividere gli spazi. Per un lavoro da fare da soli va bene solo questa: le strutture portanti richiedono calcoli, progettista e ditta abilitata.

# Prima di cominciare
- Spostare o costruire un tramezzo cambia la distribuzione interna: di solito serve una comunicazione al Comune (CILA) da parte di un tecnico. Alcuni lavori minimi possono essere in edilizia libera: dipende dal caso e dal Comune, quindi chiedi all'ufficio tecnico prima
- Le nuove stanze devono rispettare i rapporti di aerazione e illuminazione: finestre proporzionate alla superficie e altezza minima dei locali
- Il peso conta: un muro in mattoni pieni è pesante. Su un solaio in latero-cemento controlla la portata e, se possibile, metti la parete di traverso ai travetti, non parallela. Per i tramezzi preferisci laterizi forati o alleggeriti, più leggeri e veloci da posare
- Se non sai se il solaio regge, fallo valutare da un tecnico

# Occorrente
- Malta di cemento o bastarda, mattoni o forati
- Cazzuola, martello e scalpello, secchio, spugna e pennello, metro, corda, livella, filo a piombo

# Con fondazione o appoggiata al pavimento
- La parete con base propria è più stabile: dove è possibile, preferisci questa soluzione
- Quella appoggiata al pavimento esistente va bene per divisori leggeri e bassi

# Preparare la base
- Segna la traccia sul pavimento, tenendo conto dello spessore del muro
- Rompi e togli le piastrelle e gli strati sottostanti (massetto, isolanti, sabbia) solo lungo la traccia, fino ad arrivare al solaio in calcestruzzo
- Pulisci bene la superficie e bagnala, così la malta aderisce meglio
- Stendi una malta di cemento (circa 1 parte di cemento e 3 di sabbia) in uno strato di 3–5 cm e livellala con la cazzuola
- Appoggia un'assicella e controlla il piano con la livella
- Aspetta almeno 48 ore prima di cominciare a murare

# Collegare il nuovo muro a quello vecchio
- Segna sul muro esistente altezza e spessore della parete nuova
- Togli l'intonaco con lo scalpello, quanto basta per far entrare i mattoni di collegamento (ammorsature)
- In alternativa o in aggiunta, inserisci chiavarde o staffe metalliche per maggiore sicurezza
- In cima, tra l'ultimo corso e il soffitto, lascia un giunto da riempire con malta o schiuma, perché il solaio si muove

# Costruire il muro
- Bagna i mattoni pieni prima di usarli (immergili in acqua), per farli legare meglio alla malta
- Tendi una corda di guida tra due listelli e sposta su man mano che il muro sale
- Stendi la malta con la cazzuola, senza lisciarla né pressarla, su una lunghezza che puoi coprire subito (non tutta la parete insieme, per non farla seccare)
- Posa ogni mattone sulla malta e premilo con il manico della cazzuola in modo che la malta fuoriesca
- Metti malta anche nel lato verticale, tra un mattone e l'altro
- Il secondo corso va sfalsato rispetto al primo: il primo mattone si taglia a metà oppure si fa entrare nella cavità del muro vecchio
- Controlla di continuo con livella, filo a piombo e corda

> Guanti, occhiali e mascherina quando tagli o scalpelli mattoni e intonaco: la polvere contiene silice.` },
{ id: "mu-g7", settore: "muratura", titolo: "Posare i mattoni: legature e muri esterni",
  testo: `Costruire un muro non vuol dire sovrapporre file di mattoni: serve un sistema di legatura che distribuisca peso e forze e dia resistenza.

# La legatura più semplice
- Posa i mattoni «uno su due»: ogni mattone del corso superiore copre il giunto di quello sotto, di mezzo mattone
- Per i muri a una testa i mattoni stanno per lungo; per muri più spessi alternali per largo e per lungo
- A fine corso servono i «mezzi mattoni», per chiudere a filo
- I mattoni di tipo «Trieste» (forma a T) danno più solidità e permettono di variare lo spessore con facilità

# Muro a vista oppure da intonacare
- A vista: giunti precisi e regolari, di circa 10 mm. Il giunto si rifinisce a cazzuola mentre la malta è ancora fresca
- Da intonacare: l'estetica non conta, ma le facce devono essere verticali e piane

# La livella, sempre
- Posa una staggia sul corso appena fatto, controllando che tocchi tutti i mattoni, e appoggia sopra la livella
- Piccole deviazioni si correggono nel corso successivo variando lo spessore dei giunti
- In verticale la livella controlla la perpendicolarità; con il filo a piombo il risultato è più preciso
- Appoggia la livella contro lo spigolo per vedere se i corsi finiscono bene

> Non urtare i corsi appena posati: la malta non ha ancora fatto presa e il lavoro si rovina.

# Muri di giardino e recinzioni
- Un muro esterno ha bisogno di fondazione, a una profondità adeguata, e di un cordolo di base: se è alto o lungo, falla fare progettare
- Usa mattoni adatti all'esterno (pieni o resistenti al gelo) e una malta resistente
- Metti in cima una copertina o gocciolatoio, e prevedi fori di sfogo in un muro di contenimento
- Altezza e titolo edilizio dipendono dal Comune: per un muro pieno si va da una comunicazione fino alla SCIA, mentre il permesso di costruire serve solo per opere imponenti; una semplice rete su paletti è spesso più leggera. Controlla il regolamento edilizio
- Per le distanze dal confine, il Codice civile esclude i muri di cinta isolati fino a 3 metri di altezza dalle distanze tra costruzioni. Se il muro è sul confine, serve l'accordo con il vicino e verifica dove passa il confine vero
- I confini e le altezze non sono questioni da improvvisare: parla con un tecnico o con l'ufficio edilizia` },
{ id: "mu-g8", settore: "muratura", titolo: "L'intonaco: strati, posa e finiture",
  testo: `L'intonaco ha tre scopi: rendere la parete liscia e bella, proteggere la muratura e regolare l'umidità dell'ambiente. All'esterno protegge dagli agenti atmosferici: deve assorbire acqua, restituirla in fretta ed essere permeabile al vapore.

# I tre strati
- Rinzaffo: primo strato, ruvido, per l'aderenza. Spessore 1–2 cm; si lancia con la cazzuola con il polso, con sabbia piuttosto grossa
- Arriccio: livella e regolarizza; in genere non meno di 5 mm. Sul garage o in cantina, può restare come finitura grezza (rustico)
- Velo (intonaco civile, stabilitura): finitura fine, con sabbia fine, stesa a cazzuola e lisciata con il frattazzo. Può essere di calce, di calce e cemento (bastarda) o, solo in interni, di gesso
- Spesso ci si ferma ai primi due strati
- Almeno due strati servono per evitare le fessure da ritiro della malta
- Spessore totale indicativo: 1–1,5 cm all'interno, 1,5–2 cm all'esterno
- Non cercare spessori grossi in un solo passaggio: meglio più strati sottili

# Quale malta
- La calce è la più adatta ai muri antichi e agli interni: assorbe l'umidità e lascia traspirare. Una malta bastarda (calce e cemento) è comune, ma meno adatta a murature deboli o storiche
- Gli intonaci premiscelati (di calce o cementizi) sono i più comodi: segui le istruzioni del produttore per acqua e tempi
- Ricetta sfusa: mescola a secco i componenti, poi aggiungi l'acqua fino a un impasto sodo
- Per piccole riparazioni vanno bene gli intonaci pronti o lo stucco

# Preparazione della parete
- Un muro nuovo non va intonacato subito: lascia prima assestare la muratura, almeno alcune settimane (spesso si indicano circa 40 giorni, ma dipende da malta, spessori e clima). I muri in calcestruzzo si possono intonacare prima
- La parete deve essere pulita, senza polvere o vecchi residui; bagnala prima di intonacare
- Su una muratura troppo liscia, picchietta la superficie con il martello o fai uno spruzzo di malta grassa
- Per intonaci su materiali diversi, usa una rete portaintonaco per non far comparire crepe nei punti di giunzione

# Come intonacare una parete
- Se la superficie è grande, usa riferimenti per avere spessore uniforme
- Fai dei «testimoni»: strisce verticali di malta, spesse circa 1 cm, larghe circa 10 cm e distanziate di circa 80 cm, partendo dall'alto verso il basso
- Puoi usare un listello di legno di 1 cm fissato con chiodi come guida
- Lancia con decisione la malta sulla parete bagnata, poi stendi e liscia con la cazzuola
- Raccogli la malta caduta a terra e rimpastala
- Per spianare, appoggia una staggia (listello o profilo di alluminio) sui testimoni e falla scorrere dal basso verso l'alto con rapidi movimenti a destra e a sinistra
- Finisci con il frattazzo, spostando il listello di circa 1 m e ripetendo

# Finitura
- La prima mano non va lisciata alla perfezione: la rugosità aiuta l'aggancio dello strato successivo
- Lo strato successivo va steso quando il precedente ha fatto presa, né troppo fresco né asciutto del tutto
- L'ultimo strato si lavora con cura: frattazzo lungo almeno 30 cm, inumidito spesso con una pennellessa bagnata, con movimento rotatorio deciso ma delicato
- Proteggi dal sole forte e dal gelo, e bagna leggermente nei primi giorni

# Ritocchi con lo stucco
- Lo stucco da muro è una miscela fine di leganti per piccole irregolarità, fessure e screpolature
- Mescola la polvere con acqua e lavora l'impasto con una spatola fino a renderlo omogeneo
- Stendi e lascia indurire qualche ora, poi carteggia

> Mascherina FFP2 quando carteggi o mescoli polveri, e occhiali: calce e cemento sono caustici.` }

];
