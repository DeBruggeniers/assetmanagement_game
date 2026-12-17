// DO-reacties per gebeurtenis en keuze; per reactie: rol, tekst, portretvak.
window.NOORDZEELAND_STAKEHOLDERS = {
  1: {
    A: [["Forens", "Ik ben blij dat de brug het weer doet! Nu hopen dat deze niet weer in storing gaat...", 0], ["Brugbedienaar", "De brug draait weer. Bij de volgende bediening let ik extra op of ze weer traag reageert.", 1]],
    B: [["Inspecteur", "We konden gericht herstellen. Ik wil ook weten hoe de onderdelen die we hebben laten zitten zich houden.", 2], ["Buschauffeur", "Fijn dat de brug weer open is. Laat de verkeerscentrale het meteen weten als jullie nog een test plannen.", 4]],
    C: [["Onderhoudsmonteur", "We hebben meer onderdelen vervangen dan alleen het onderdeel dat uitviel. Ik wil weten hoe ze zich houden na een tijd in bedrijf.", 3], ["Schipper", "Ik heb moeten wachten. Als jullie nog een proefdraai plannen, hoor ik graag vooraf wanneer ik kan passeren.", 5]],
    N: [["Brugbedienaar", "Wat kan ik de wachtende schippers en weggebruikers nu vertellen over hun route?", 1], ["Buschauffeur", "Ik moet de volgende rit inplannen. Geef me een route en laat het weten als die verandert.", 4]]
  },
  2: {
    A: [["Weginspecteur", "Ik kom wegvakken tegen die ontbreken op jullie lijst. Hoe krijgen die een plek in de planning?", 2], ["Bewoner", "Op onze straat zitten al maanden scheuren. Is duidelijk wanneer we aan de beurt zijn?", 8]],
    B: [["Werkvoorbereider", "Een wegvak dat hoog op de lijst stond, bleek al gedaan. Kan ik bij de andere prioriteiten ook de werkbon terugvinden?", 7], ["Databeheerder", "Na de steekproef weet ik waar de administratie afwijkt. Op welke vakken missen we nog een actuele meting?", 6]],
    C: [["Assetbeheerder", "Met de bijgewerkte inventaris kan ik ook de wegvakken meenemen die eerder buiten beeld vielen.", 7], ["Inspecteur", "Ik wil mijn volgende inspectie meteen aan het juiste wegvak kunnen koppelen. Dan blijft deze lijst bruikbaar.", 2]],
    N: [["Wegbeheerder", "Controleer de meest urgente wegvakken buiten. Ik kan voor die keuze nog niet volledig op de lijst afgaan.", 7], ["Databeheerder", "Geef de gecontroleerde wegvakken aan mij door. Dan kan ik ze meteen verwerken.", 6]]
  },
  3: {
    A: [["Scholier", "Ik let nu extra op bij het afslaan. Die vrachtwagenchauffeur kan me op die hoek nog steeds laat zien.", 9], ["Buurtbewoner", "De oproep om beter op te letten heb ik gezien. Bij de oversteek voelt het in de spits nog hetzelfde.", 8]],
    B: [["Ouder van een scholier", "Bij de aangepakte oversteek heb ik meer overzicht. Een kruispunt verderop voelt het op de fiets nog spannend.", 0], ["Verkeerskundige", "Ik wil zien hoe automobilisten en fietsers zich hier in de spits gedragen, ook op de plekken die buiten het werk vielen.", 10]],
    C: [["Fietser", "Op de nieuwe stukken hoef ik minder vaak tussen het afslaande verkeer door. Dat merk ik elke ochtend.", 9], ["Winkelier", "Tijdens het werk moesten leveranciers omrijden. Bij ontwerp én uitvoering wil ik vroeg weten hoe we bereikbaar blijven.", 15]],
    N: [["Ouder van een scholier", "Welke oversteek kunnen mijn kinderen nu het beste nemen zolang de situatie nog aandacht vraagt?", 0], ["Verkeerskundige", "Ik wil in de spits zien waar fietsers en afslaand verkeer elkaar precies tegenkomen.", 10]]
  },
  6: {
    A: [["Aannemer", "De boete is binnen. Op de lijst staat nog steeds werk waarover we het oneens zijn: wanneer geldt het als afgerond?", 11], ["Meldkamer", "Ik krijg intussen nog telefoontjes over dezelfde meldingen. Wie kan ik bellen om ze vlot te trekken?", 13]],
    B: [["Contractmanager", "We hanteren nu dezelfde definitie van ‘afgerond’. Bij het overleg zie ik eerder waar werk blijft liggen.", 12], ["Uitvoerder", "Met één lijst kan ik mijn ploegen gerichter inzetten. Ik wil wel dat iemand knopen doorhakt als prioriteiten botsen.", 3]],
    C: [["Nieuwe aannemer", "Ik kreeg twee versies van de lijst met openstaande meldingen. Met welke kan mijn ploeg aan de slag?", 11], ["Assetbeheerder", "Tijdens de wissel moet onderhoud gewoon doorlopen. Wie pakt een urgente melding op zolang het dossier nog wordt overgedragen?", 7]],
    N: [["Meldkamercentralist", "Welke openstaande melding krijgt vandaag voorrang en bij wie ligt die?", 13], ["Aannemer", "Stuur me de urgente meldingen in één lijst. Dan weet mijn ploeg wat eerst moet.", 11]]
  },
  7: {
    A: [["Forens", "Ik ben er vandaag weer op tijd overheen. Voor morgen houd ik de omrijroute nog even in mijn navigatie.", 0], ["Brugbedienaar", "De reparatie helpt ons door de dag. Ik wil weten wanneer we de andere onderdelen onder belasting nakijken.", 1]],
    B: [["Brugbedienaar", "De eerste open- en sluitbewegingen gingen goed. Ik houd bij of dat zo blijft als we weer volop draaien.", 1], ["Ondernemer in Havenstad", "Op renovatiedagen verschoof ik mijn leveringen. Mooi dat er nu weer verkeer over de brug kan.", 15]],
    C: [["Schipper", "De nieuwe brug ligt er. Die lange stremming betekende voor mij flink schuiven met vaarten.", 5], ["Financieel adviseur", "Voor de volgende brug wil ik scherper zien hoeveel gebruiksjaren er nog in de draagconstructie zitten.", 12]],
    N: [["Schipper", "Laat me per keer weten of ik kan passeren. Met een wisselend schema kan ik mijn vaart lastig plannen.", 5], ["Brugbedienaar", "Ik geef iedere wijziging aan de meldkamer door. Dan kunnen zij weggebruikers op tijd informeren.", 1]]
  },
  8: {
    A: [["Vrachtwagenchauffeur", "Ik mag met een volle wagen gewoon over het viaduct. Maar als er een scheur is, wil ik wel weten waarop jullie dat besluit baseren.", 14], ["Constructeur", "Het viaduct blijft open voor zwaar verkeer, terwijl we nog niet weten wat de scheur betekent voor de draagkracht. Ik wil dat eerst onderzoeken.", 2]],
    B: [["Transportplanner", "Ik kan omrijden voor de zware ritten. Geef me een duidelijk moment waarop ik weet of de beperking blijft gelden.", 14], ["Inspecteur", "Met minder zware belasting hebben we ruimte om het onderzoek af te ronden. Ik wil de conclusie zien vóór vrijgave.", 2]],
    C: [["Vrachtwagenchauffeur", "De afsluiting kostte me extra kilometers. Ik hoor graag vanaf wanneer ik mijn oude route weer kan plannen.", 14], ["Constructeur", "De versterking is uitgevoerd. Voor de vrijgave wil ik de uiteindelijke draagkracht en het opleverdossier controleren.", 2]],
    N: [["Transportplanner", "Geef me een duidelijke route voor zware vracht zolang de situatie bij het viaduct onzeker is.", 14], ["Constructeur", "Ik wil snel weten welke belasting het viaduct nog verantwoord kan hebben.", 2]]
  },
  9: {
    A: [["Weggebruiker", "Ik kan er weer langs. Als het vanavond opnieuw stortregent, wil ik tijdig weten of de weg weer dichtgaat.", 0], ["Medewerker buitendienst", "De pompen hebben het water weggehaald. Bij de schouw trof ik nog roosters vol blad en slib aan.", 3]],
    B: [["Aanwonende", "Het water liep na het schoonmaken sneller weg. Ik ben benieuwd wat er gebeurt bij het laagste stuk.", 8], ["Waterschapsadviseur", "De afvoer werkt beter op de aangepakte plekken. Hoeveel water kan de weg aan bij een zware bui?", 10]],
    C: [["Bewoner", "Voor het werk moest ik omrijden. Ik ben benieuwd of het water bij een volgende zware bui van de weg blijft.", 8], ["Waterschapsadviseur", "Bij de controle kwam het water in de berging terecht. Ik wil ook weten hoe die presteert als ze bijna vol staat.", 10]],
    N: [["Weginspecteur", "Welke lage weggedeelten sluiten we als het water weer stijgt? Dan weet mijn ploeg waar we als eerste kijken.", 2], ["Waterschapsadviseur", "Geef me door op welk wegdeel het water het eerst blijft staan. Dan kan ik daar gericht meekijken.", 10]]
  },
  11: {
    A: [["Weginspecteur", "Buiten meet ik schade die in het dashboard nergens terugkomt. Gaat de onderhoudsplanning hier toch op af?", 2], ["Programmamanager", "Met dit overzicht kan ik de onderhoudslijst lastig verdedigen. Ik wil een paar wegvakken naast de bron leggen.", 12]],
    B: [["Databeheerder", "De ontbrekende inspecties verschijnen nu. Ik wil bij de volgende update steekproefsgewijs controleren of dat zo blijft.", 6], ["Assetbeheerder", "Met die inspecties erbij wil ik nagaan welke wegvakken eerder onderhoud nodig hebben.", 7]],
    C: [["Inspecteur", "Ik wil mijn melding van buiten tot in de rapportage kunnen volgen. Dan zie ik waar die onderweg blijft hangen.", 2], ["Informatiebeheerder", "Nu de gegevensketen is aangepast, spreken we af wie ingrijpt als een volgende levering onvolledig is.", 6]],
    N: [["Weginspecteur", "Zeg even welke wegvakken ik eerst buiten moet checken als het dashboard en de inspecties uiteenlopen.", 2], ["Databeheerder", "Geef me de objectnummers van de grootste afwijkingen. Dan kan ik de regels in de bron en het dashboard vergelijken.", 6]]
  },
  12: {
    A: [["Storingsmonteur", "Ik blijf afgaan op inspecties en meldingen. Als ik de oorzaak niet op de werkbon zet, mist mijn collega die bij een volgende storing.", 3], ["Verkeerscentrale", "Voor de volgende storing wil ik weten bij welke kruisingen we het langst zonder werkende lichten hebben gestaan.", 13]],
    B: [["Storingsmonteur", "Een waarschuwing hielp me gericht zoeken. Bij een ander signaal was ik tijd kwijt aan controleren zonder dat ik een storing vond.", 3], ["Verkeerscentrale", "Eén signaal bleef liggen. Wie kijkt voortaan of er meteen een werkorder nodig is?", 13]],
    C: [["Onderhoudscoördinator", "Ik wil per installatie weten wie een waarschuwing beoordeelt. Op een drukke dag blijft die anders in de inbox staan.", 7], ["VRI-monteur", "Bij sommige kasten kan ik het signaal aan oude werkbonnen toetsen. Bij andere heb ik daar te weinig historie voor.", 3]],
    N: [["Verkeerscentrale", "Welke kruising kan als eerste een monteur krijgen als daar de lichten uitvallen?", 13], ["Storingsmonteur", "Als ik ter plaatse ben, leg ik de oorzaak vast. Bij een volgende uitval hebben we die informatie nodig.", 3]]
  },
  15: {
    A: [["Meldkamercentralist", "Twee ploegen kregen dezelfde afsluiting. Op de aanrijroute die wij nodig hadden stond ondertussen niemand.", 13], ["Ploegleider", "Mijn ploeg kan snel ter plaatse zijn. Dan moet ik wel weten waar we als eerste nodig zijn.", 3]],
    B: [["Meldkamercentralist", "Door het gezamenlijke overzicht kon een ploeg naar de urgentere route. Bij een externe beheerder wachtte ik nog op bevestiging.", 13], ["Hulpdienst", "Ik wil na elke wijziging weten welke route daadwerkelijk open is. Dan stuur ik de wagens meteen goed.", 13]],
    C: [["Gemeentelijke crisiscoördinator", "We zien eerder waar twee omleidingen elkaar in de weg zitten. Wie beslist als we dezelfde ploeg nodig hebben?", 12], ["Ambulancechauffeur", "Fijn dat de routes op één kaart staan. Zeg me ook even wie een gewijzigde route doorgeeft aan mijn meldkamer.", 13]],
    N: [["Ambulancechauffeur", "Ik heb een bevestigde aanrijroute nodig. Welke verbinding kan ik op dit moment gebruiken?", 13], ["Meldkamercentralist", "Ik stem met de ploegen af welke routes vrij zijn en geef wijzigingen direct aan jullie door.", 13]]
  },
  16: {
    A: [["Fietser", "Het wegdek rijdt weer fijn. Bij de aansluiting naar de wijk moet ik nog steeds een lastige bocht over.", 9], ["Gemeentelijk projectleider", "Als we de fietsaansluiting later aanpassen, moet een deel van de straat opnieuw open. Wanneer kunnen we dit samen plannen?", 12]],
    B: [["Fietser", "Ik kan nu logischer doorrijden naar de wijk. Ik wil in de spits zien hoe het gaat met afslaand verkeer.", 9], ["Omwonende", "Goed dat de weg maar één keer open moest voor de fietsroute. Hoe zit het met het water dat hier bij stortbuien blijft staan?", 8]],
    C: [["Omwonende", "Ik zie de nieuwe fietsroute, groen en wateropvang terug op de tekening. Hoe lang gaat het werk voor mijn deur duren?", 8], ["Gemeentelijk beheerder", "Ik wil vóór de start weten wie straks de kolken, berging en nieuwe beplanting onderhoudt.", 7]],
    N: [["Omwonende", "Welk werk gaat nu wel door en wanneer horen we iets over water en de fietsaansluiting?", 8], ["Gemeentelijk projectleider", "Ik wil met de provincie bepalen wanneer we de oversteek en de wateropvang weer kunnen oppakken.", 12]]
  }
};
