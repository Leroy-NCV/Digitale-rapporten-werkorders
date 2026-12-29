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
