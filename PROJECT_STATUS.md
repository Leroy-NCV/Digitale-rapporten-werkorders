# Nicoverken Werkplaats
Eerste overdracht op 29 december 2026. Deze samenvatting bevat alleen de beschikbare projectcontext. Oudere gesprekken en bijlagen zijn niet volledig overgenomen.

## Gecontroleerd
De hoofdpagina index.html op main draagt de titel Nicoverken Werkplaats. De live omgeving en de inhoud van Supabase zijn nog niet gecontroleerd in deze overdracht.

## Laatste live wijziging, bevestigd op 29 december 2026
Volgens de gebruiker heet ‘Reparatie van de toerentalregelaar’ nu ‘Regulateur’ en zijn bestaande werkorders behouden. In index.html is gecontroleerd dat ‘Governor repair’ wordt weergegeven als ‘Regulateur’. De live omgeving en bestaande orders zijn bij deze controle niet afzonderlijk getest.

## Werkafspraken en wensen
- Monteurs openen een werkopdracht met het bijbehorende rapport, vinken uitgevoerde stappen af en voegen opmerkingen toe.
- Klanten ontvangen een overzichtelijk pdf-rapport. Vergelijk de opmaak met het voorbeeld van een zuigerrapport.
- Controleer bij import van Excel-werkopdrachten de koppeling met de juiste rapporten.
- Controleer voor drijfstangen de ovaliteitsgrenzen per motortype. Eerder besproken zijn Yanmar EY18, MaK M20, M25, M32 en M43 en Wärtsilä W26 en W32. Leg bron, uitvoering, pagina en eenheid vast voordat een grens wordt gebruikt.

## Volgende stap
Controleer eerst welke functies en manuals al in GitHub en Supabase staan. Test daarna met een proefopdracht het openen, afvinken, opslaan, heropenen en exporteren naar pdf. Noteer ontbrekende gegevens en testresultaten vóór de werkplaatsproef.

## 29 december 2026 – MaK M25 koelwaterpomp
In assets/cooling-water-pump-reports-v1.js staat nu MaK M25 (MAK25) voor werkorder, rapport en voorbeeld. Vier meetvelden zonder fabrieksgrenzen of tekening. Controleer de pompvariant en bijbehorende handleiding vóór toevoeging van grenswaarden. Selectie op naam en profiel-ID en bestaande N260-keuze getest. Na bevestiging is in Supabase alleen het motortype van één open pompwerkorder ingesteld op MaK M25 (MAK25). Teruggelezen en gecontroleerd dat de rapportgegevens ongewijzigd zijn. Geen MaK M25-pomphandleiding gevonden in de gecontroleerde bronnen. Volgende stap is live selectie, opslaan, heropenen en pdf controleren.

## 29 december 2026 – Bron voor MaK M25-koelwatercirculatiepomp
MaK M25 Engineer’s Handbook (11.02.2000), p. 43, visueel gecontroleerd. Voor de pomp op de pompdrager zijn de opschuifafstand 0,40–0,44 mm en tandflankspeling 0,20–0,45 mm als montagewaarden toegevoegd, plus de tandwielbout 60 N·m met Molykote in de bronnotitie. Geen slijtagegrenzen voor waaier of as afgeleid. Alleen de bronverwijzing is opgenomen. De vier bestaande velden, dertig andere profielen en selectie van bestaande opgeslagen profielversies zijn gecontroleerd. GitHub teruggelezen. Supabase alleen gelezen, geen vastgelegde profielversie bij controle. Controleer pompuitvoering, live weergave en pdf. Zoek aanvullende pompspecificaties voor slijtagecriteria.

## 29 december 2026 – Uitgebreid M25-pomprapport
Profiel mak25 telt tien velden. Naast de zes bestaande velden zijn temperatuurverschil, tandwielbout, pompdrager met/zonder PTO en draagbeeld opgenomen. Bronnen zijn het Engineer’s Handbook p. 43 en de tweetalige editie PDF p. 89–90 (11.02.2000). Draagbeeld kwalitatief vastleggen, criterium verifiëren. Geen interne slijtagegrenzen ingevuld. Supabase heeft in één bevestigd open componentrapport een profielkopie en motoraanduiding gekregen. Overige data bleven gelijk. Invoer- en klantcomponent met gesimuleerde React-weergave gecontroleerd, overige dertig profielen ongewijzigd. Controleer nog de fysieke pompuitvoering, live opmaak en pdf-paginering.

## 29 december 2026 – Weergave MaK M25-koelwaterpomp
Ontbrekende waarden blijven leeg. De bronkolom, bronvermeldingen en meldingen over onbekende grenzen zijn verborgen. Bekende montagewaarden blijven bij het meetpunt. Dit geldt ook voor opgeslagen mak25-profielen. Supabase alleen gelezen, bestaande profielkopie met tien velden bevestigd. Invoer en klantweergave gesimuleerd met nul, lege en ingevulde waarden en vergeleken met EY18. Controleer nog de live weergave en PDF.

## 29 december 2026 – MaK M25 met negen meetpunten
Temperatuurverschil tussen tandwiel en pompas verwijderd uit het profiel en bij oudere profielkopieën verborgen in invoer en klantrapport. Supabase alleen gelezen, geen temperatuurmeting aangetroffen bij de gecontroleerde order. Beide weergaven gesimuleerd met oud en nieuw profiel en EY18. GitHub teruggelezen. Live en PDF nog controleren.

## 29 december 2026 – Losse MaK M25-koelwaterpomp
Pompdrager, 130 Nm en PTO-boutaantallen verwijderd uit het profiel en verborgen voor oude rapportkopieën. Acht meetpunten over. De 60 Nm betreft alleen de tandwielbout volgens p. 43 en PDF p. 90, niet bevestigd voor een moer. Invoer en klantweergave gesimuleerd met oud en nieuw profiel. Geen databasewijziging. Live weergave en PDF nog controleren.

## 30 december 2026 – Automatisch opslaan en keuzes in rapporten
Gemeld dat gekozen waarden na enige tijd leeg worden. Bij een vertraagde inspectiefoto is overschrijven van een recentere keuze gereproduceerd met proefdata. Foto’s gebruiken nu de laatste rapportversie. Componentwijzigingen bouwen voort op de laatst geregistreerde gegevens. De synchronisatie slaat een herlaadactie na eigen opslag alleen over bij aansluitende revisies zonder samengevoegde afwijkingen. Andere revisies worden nog opgehaald. Cilinderkopmatrix toont eerder opgeslagen afwijkende opties en onthoudt bewust leeggemaakte cellen afzonderlijk van automatische voorstellen.
Gecontroleerd met syntaxiscontrole en simulaties van snelle BEFORE/AFTER-invoer, verschillende koppen, twee schrijvers, conflict, vertraagde foto en wissen. Supabase alleen geaggregeerd gelezen, geen werkorders gewijzigd. Nog testen op werkplaatstablet na verversen, secondenlang wachten en opnieuw openen. Bij herhaling zonder foto exact veld en fase achterhalen. Geen herstel van eerder verdwenen keuzes vastgesteld.

## 30 december 2026 – Keuzewaarden in alle rapporten
De gezamenlijke opslag en revisiecontrole gelden voor alle rapporten. Rapportkeuzelijsten tonen nu ook oudere waarden buiten de huidige opties. Ontbrekende zuigerhoeken aanvullen behoudt de overige meetvelden. Opeenvolgende zuiger-, krukas- en drijfstangmetingen gebruiken de laatste stand. Brandstofpompfoto’s worden aan de actuele lijst toegevoegd. Turbo- en koelwaterpompformulieren zijn aan de rapport-ID gebonden. Geen wijziging in Supabase.
Syntaxis en teruggelezen code gecontroleerd. Gesimuleerde opslag getest voor werkorders, cilinderkoppen, zuigers, drijfstangen, krukassen en componenten. Test nog op de werkplaatstablet met meerdere rapporten en controleer na heropenen. Geen historisch herstel uitgevoerd.

## 30 december 2026 – Koelwaterpompen
Invoer en klantweergave Nederlandstalig. Meetpositie, pompidentificatie, motorserienummer, circuit en draaiuren vervallen. Pompserienummer blijft. MaK M25 toont geen draagbeeld, tandflankspeling of tandwielbout meer, ook bij bestaande profielkopieën. Bij de betreffende diameterregels nu twee meetpunten voor de binnendiameter van het pomphuis en twee voor de buitendiameter van de waaier. Oude huismaat blijft punt 1. Naafwaarden en naaflimieten niet overgenomen als waaierdiameter. Aparte waaierringmaten behouden. Supabase alleen gelezen. 31 profielen in beide weergaven gesimuleerd met oude en nieuwe profieldefinities. Controleer nog de daadwerkelijke pdf-opmaak en invoer op de tablet.

## 30 december 2026 – MaK M25 koelwaterpomp, plaat B1.05.09.9.6437 AA
Supabase parts_templates mak_m25_cw_pump aangevuld van negen naar 26 genummerde onderdelen en één complete pomp. Posities 10 en 16 ontbreken op de aangeleverde plaat. Posities 11, 18, 19, 25 en 26 zijn verbruiksartikelen. MaK M25 (MAK25) als alias toegevoegd. Geen bestelaantallen of werkorders gewijzigd. In de app is de catalogus gekoppeld aan het pompprofiel. Originele doorsnede nog niet gekoppeld wegens fout 409 bij ophalen afbeelding. Upload per werkorder beschikbaar. Syntaxis, database-inhoud en gesimuleerde selectie positie 12 gecontroleerd. Test nog de tekening en Excel-export op tablet. Geen aanhaalmoment afgeleid voor de waaiermoer.

## 30 december 2026 – Identificatie koelwaterpompen
Werkelijke motoraanduiding en artikelnummer pomp zijn uit invoer en klantweergave verwijderd. Serienummer pomp blijft zichtbaar. Geen opgeslagen gegevens gewijzigd. Syntaxis en beide weergaven voor alle 31 profielen gesimuleerd en de gepubliceerde code teruggelezen. Visuele PDF-controle staat nog open.

## 30 december 2026 – Axiale speling koelwaterpompen
In alle CW-rapporten, ook met opgeslagen profielversie, staat Axiale speling (mm) met VOOR, NA en beoordeling. Geen grenswaarde toegevoegd. Syntaxis en beide weergaven voor 31 profielen gecontroleerd met twee verschillende proefwaarden. Geen bestaande werkorders gewijzigd. Controleer nog de PDF-opmaak op de tablet.

## 30 december 2026 – Eén opmerkingenvak bij CW-metingen
Bevindingen, aanvullende metingen en opmerkingen staan samen in één veld. Bestaande teksten worden met een witregel samengevoegd zolang het nieuwe veld nog niet is bewerkt. Bewust leegmaken blijft leeg. Alle 31 profielen gesimuleerd in invoer en klantweergave, inclusief bestaande teksten en axiale speling. Geen datamigratie. Visuele PDF-controle blijft open.

## 30 december 2026 – Doorsnede MaK M25
De onderdelenlijst gebruikt eerst de eigen werkorderafbeelding en daarna de catalogustekening van mak_m25_cw_pump. Syntaxis en voorrang met gesimuleerde afbeeldingen getest. Supabase alleen gelezen. De originele doorsnede is zichtbaar in de chat, maar de bijlage kon niet als bestand worden opgehaald (409). Afbeelding nog toevoegen en na opslag controleren bij de catalogus en de bedoelde werkorder.

## 30 december 2026 – Doorsnede MaK M25 toegevoegd
De via de app geüploade doorsnede B1.05.09.9.6437 AA staat nu ook in de actieve Supabase-catalogus mak_m25_cw_pump (27 onderdelen). De werkorder bleef ongewijzigd. De cataloguslader accepteert voor deze pomp ook JPEG. Identieke afbeeldingsdata, scriptsyntaxis en formaatcontrole getest. Het vorige open punt is opgelost. Controleer bij de eerstvolgende nieuwe pompwerkorder de weergave zonder eigen upload.

## 30 december 2026 – Dubbele drijfstangmetingen
Invoer en afdruk delen één tabel met Big End AA–EE en Small End FF–GG. Meting 1 gebruikt de bestaande velden, meting 2 gebruikt bigEnd2 en smallEnd2 in metingen.positions. Extra oude waarden blijven herkenbaar met een ster. Ovaliteit per reeks apart, aandacht bij overschrijding Big End in een van beide. Geen databasewijzigingen uitgevoerd. Syntaxis, 14 invoervakken, JSON-herladen, afdrukwaarden, extra historische waarde en afzonderlijke berekeningen lokaal gesimuleerd. Volgende controle bij gebruik is automatisch opslaan en afdrukken in de live app.

## 31 december 2026 – Live controle automatisch opslaan drijfstangen
In een open VOOR-rapport op een lege drijfstang zijn via de app beide metingen bij AA en FF tijdelijk ingevuld. Alle vier waarden afzonderlijk bevestigd in Supabase en na Vernieuwen en opnieuw kiezen van de drijfstang in de app. Testwaarden via de app gewist en alle meetvelden in Supabase leeg bevestigd. Lege velden voor de tweede reeks en de bijgewerkte revisie blijven opgeslagen. Geen codewijziging. Vernieuwen selecteert weer drijfstang 1. Afdrukcontrole blijft open.

## 31 december 2026 – Selectie drijfstang bij Vernieuwen
Bij opnieuw laden van dezelfde werkorder herstelt de app de selectie op rapport-ID. Bij een andere order of ontbrekend rapport kiest de app de eerste drijfstang. Syntaxis en selectie bij gelijke en gewijzigde volgorde, ontbrekend rapport en andere order getest. Publicatie geslaagd. Live in VOOR bleef Rod 6 na Vernieuwen geselecteerd. Geen meetgegevens aangepast. Afdrukcontrole blijft open.

## 31 december 2026 – Selectie behouden bij Vernieuwen
Cilinderkoppen, zuigers en drijfstangen gebruiken dezelfde selectie op rapport-ID. Bij ontbrekend onderdeel of andere order start de selectie bij het eerste onderdeel. Bij vernieuwen blijven ook de kopfase en de rapportweergave behouden zolang de archiefstatus gelijk blijft. Syntaxis en selectie bij gewijzigde volgorde, ontbrekend onderdeel en orderwissel getest. Publicatie geslaagd. Live gecontroleerd dat zuiger 6 en cilinderkop 5 met AFTER geselecteerd blijven. Geen meetwaarden aangepast. Andere rapportweergaven niet afzonderlijk live getest. Afdrukcontrole drijfstangen blijft open.

## 31 december 2026 – Live controle overige rapporten
Vernieuwen getest in tien open werkorders. Eindrapport bleef zichtbaar bij cilindervoeringen VOOR en NA, koelwaterpompen MaK en Yanmar, regulateur, luchtkoeler, smeeroliepomp, nokkenas VOOR en cilinderblok. Bij krukas VOOR alleen technische invoer gecontroleerd, MAIN JOURNALS opnieuw geladen. De app heeft bij eerste opening van de regulateur automatisch het lege basisrapport aangemaakt, in Supabase bevestigd. Geen meetwaarden ingevoerd of rapporten ingediend. Geen codewijziging. Varianten zonder open werkorder bij beschikbaarheid controleren. Afdrukcontrole drijfstangen blijft open.

## 31 december 2026 – Onderdelenlijst cilinderkoppen bij BEFORE
De catalogus stond binnen het AFTER-blok. Bij BEFORE zijn de inspectievoorstellen en de onderdelenlijst nu toegankelijk voor benodigde aantallen. AFTER behoudt de werkelijk vervangen aantallen. Geen automatische overname, geen databasewijzigingen. Scriptsyntaxis, beide weergaven en gescheiden wijzigingen getest met proefgegevens. Controleer bij gebruik de beschikbare catalogus per motoruitvoering. Afdrukcontrole drijfstangen blijft open.

## 31 december 2026 – Afzonderlijke werkorders VOOR en NA
Kantoor bepaalt per NA-order of deze direct naar de werkplaatschef gaat (standaard) of bij kantoor blijft met status bij_kantoor. Bij kantoor openen en Doorzetten naar werkplaatschef zet de status op open. De werkplaatschef ziet aangehouden orders niet in de toewijslijst. Via + Werkorder kunnen gebruikers met volledige rechten later een fase toevoegen aan dezelfde werkopdracht. Geen automatische vrijgave bij afronden VOOR.
Supabase uitgevoerd en teruggelezen: tien actieve klustypen toegevoegd voor koelwaterpomp, cilinderkop Yanmar en niet-Yanmar, smeeroliepomp en turbo. De bestaande regulateurfasen weer aangeboden. turbo_na is de historische gecombineerde code, nieuw NA gebruikt turbo_after. De functie import_workshop_orders uitgebreid met de nieuwe pomp- en kopcodes en afzonderlijke vrijgave voor NA. Geen bestaande werkorders omgezet. Bestaande enkelvoudige inspecties blijven beschikbaar. Kopmarkeringen worden op nummer opgehaald bij één passende VOOR-bron binnen dezelfde opdracht en motoruitvoering. Geen automatische overname van vervangen onderdelen.
Getest: scriptsyntaxis, start met gesimuleerde UI, gescheiden pomp- en turbowaarden in invoer en afdrukweergave en gecombineerde historische rapporten, unieke en dubbelzinnige kopmarkeringen. Databaseproeven voor bij kantoor, vrijgave en e-mailimport teruggedraaid. Volgende controle bij eerste echte order is de hele route van kantoor via werkplaatschef naar monteur en PDF. Afdrukcontrole drijfstangen blijft open.

## 31 december 2026 – Werkplaatschef direct laden bij rolwissel
Melding dat het overzicht soms pas na volledig herladen verschijnt. Exacte oorzaak op het toestel niet vastgesteld. De werkplaatschef haalt nu de drie actieve statussen zonder archief of rapportinhoud op via een eigen lijst. Volledige werkorder wordt bij openen opgehaald. Bij rolwissel naar boven, laden zonder cache, automatisch bijwerken elke 20 seconden en bij terugkeer, handmatig via Vernieuwen of dezelfde rolknop. Bij storingen blijft de laatste lijst met melding zichtbaar. Verouderde reacties worden genegeerd.
Supabase alleen gelezen. Gesimuleerde weergave met geanonimiseerde gegevens gaf 17 van 17 actieve orders. Ook laden, paginering, late reacties, tijdelijk offline en herstel getest. Controleer bij volgend gebruik de rolwissel op het toestel waar het probleem optrad. Eerdere open punten blijven staan.

## 31 december 2026 – Monteurs beheren
Kantoor en Werkplaatschef hebben een beheerpagina en kunnen monteurs toevoegen. Deactiveren en herstellen vereisen daarnaast een bevoegde Supabase Auth-sessie. De beheerweergave bewaart het toegangstoken alleen in geheugen, maximaal tien minuten of tot navigatie. Geen rechten voor beheer toegewezen in deze stap. Wacht op bevestiging van het juiste beheeraccount voor toekenning van app_metadata.workshop_technician_manager. Test daarna de volledige beheerroute.
Supabase: technicians.active met standaard true, beperkte UPDATE op alleen active voor authenticated met RLS op de beheerdersclaim en uitsluiting van beschermde namen. Geen anonieme statuswijzigingen. Verwijderen is deactiveren. Bestaande werkorders en historie blijven staan. Getest met gesimuleerde schermen, actieve en inactieve namen en teruggedraaide databaseproef voor weigering zonder rol. Geen echte monteurs gewijzigd. Eerdere open punten blijven staan.

## 31 december 2026 – Monteursbeheer geactiveerd
Na toestemming is alleen de claim workshop_technician_manager aan één bevestigd beheeraccount toegevoegd. Teruggelezen dat precies één account deze rol heeft. Met de opgeslagen rolgegevens in een teruggedraaide databasetest lukten deactiveren en herstellen van een tijdelijke monteur. Zonder de rol werd de wijziging geweigerd. Geen bestaande monteur gewijzigd. Volgende stap bij gebruik is opnieuw aanmelden via Monteurs beheren. De persoonlijke aanmelding is niet getest.

## 31 december 2026 – Cilinderkoprapport V2 (ontwikkelbranch)
Op develop/cylinder-head-report-v2: klanttitel en afzonderlijke voorpagina met actuele Inspection/Overhaul Summary; conditiematrix vóór de meetbladen; numerieke Yanmar BEFORE-beoordelingen per component uit dezelfde velden als de detailbladen. Afgekeurde resultaten en individuele afgekeurde meetwaarden rood, N/A bij ingevulde metingen zonder limiet en ontbrekende/onvolledige metingen niet als OK. Een afwijkende matrixkeuze blijft behouden met controlewaarschuwing; een visuele afkeur naast maatvoering OK is geen tegenstrijdigheid. AFTER presenteert geen historische meetwaarden als nieuwe beoordeling in de samenvatting. Bestaande tekeningen en fabrieksgrenzen niet gewijzigd. Per kop en fase apart druktestresultaat (Passed, Failed, Not tested, N/A), opgeslagen als aanvullende sleutel in bestaande rapportacties; oudere uitvoeringsregistraties worden niet als geslaagd geïnterpreteerd. Algemene acties één keer getoond in plaats van per kop herhaald. Positieve onderdeelaantallen in PDF, ontbrekende artikelnummers zichtbaar en interne waarschuwing; grotere fotobijschriften en fotoparen met afbreekbeveiliging; doorlopende PDF-paginanummering en orderreferentie. GRINDED wordt in de PDF als GROUND getoond; opgeslagen waarden behouden. Geen Supabase- of bestaande werkorderwijziging.
Getest: JavaScript-syntaxis van beide inline scripts, gesimuleerde React-weergave en berekeningen met zes fictieve M220-koppen (11/12 inlaatzittingen afgekeurd, 3/24 kleppen afgekeurd, 24/24 geleiders OK, zes veerafkeren), lege rapporten voor acht varianten, ontbrekende limieten, behoud matrix en druktestresultaat na normalisatie, SVG-kleur en drie meetbladen, onderdeelfilter, fotoparen en mock PDF-footer. Geen echte PDF-export of live databaseproef uitgevoerd. Numerieke samenvatting/matrixcontrole voor niet-Yanmar en vertaling van vrije werkplaatsopmerkingen nog niet uitgewerkt. Eerst echte PDF genereren in geïsoleerde testomgeving, alle pagina's beoordelen op afbreking/overlap, druktestresultaat opslaan/heropenen testen; vervolgens pas na akkoord main bijwerken.
