# De Assetmanagement Game - Noordzeeland Draait Door

**Versie 0.34** | Serious game over organisatieontwikkeling en assetmanagement in de fictieve provincie Noordzeeland.

## Open de game

[Start De Assetmanagement Game - Noordzeeland Draait Door](https://game.debruggeniers.nl/)

De hoofdpagina stuurt automatisch door naar `/multiplayer/`. De eerdere zelfstandige browserversie is beschikbaar via [`standalone.html`](standalone.html).

## Spelopzet

- 10 jaren met elk 1 volledige PDCA-cyclus.
- 7 ontwikkelpaden; jaarlijks maximaal 3 ontwikkelprojecten.
- 3 teams met maatschappelijke prestaties, financiële reserve en score.
- Interactief speelbord met Bram, gebeurtenissen en de effecten van Do en Act.

## Publicatie via GitHub Pages

Ga in deze repository naar **Settings → Pages**, kies bij **Build and deployment** als bron **Deploy from a branch**, selecteer **main** en **/(root)** en sla de instellingen op.

De hoofdpagina staat in [index.html](index.html), de multiplayerinterface in [multiplayer/index.html](multiplayer/index.html) en de bewaarde zelfstandige browserversie in [standalone.html](standalone.html). Bij een wijziging op de hoofdbranch wordt de site opnieuw gepubliceerd.

## Let op: zelfstandige game

Dit is de **lokale browserversie** die op één apparaat werkt, inclusief wisselen tussen de spelleider en drie teams. De spelstand staat in de browser van dat apparaat.

Voor gelijktijdige deelname op meerdere apparaten is een afzonderlijke Node.js-server nodig met een gedeelde spelstand en toegangscontrole. GitHub Pages kan die server niet draaien.

Deze openbare versie bevat scenario-informatie in de broncode. Gebruik hem niet als beveiligde competitieomgeving waar spelers geen toegang mogen hebben tot verborgen scenario-inhoud.

## Nieuwe versies

Werk voor nieuwe multiplayerreleases `multiplayer/index.html` en de bijbehorende bestanden bij. Werk het versienummer in dit bestand bij.


## Cloudflare multiplayer

De [multiplayerinterface](multiplayer/index.html) geeft via Cloudflare toegang aan de spelleider en de teams. De frontend bevat **geen verborgen scenario-informatie**. De spelengine en docentinhoud komen in een afgeschermde Cloudflare Worker met een eigen D1-database.

De Worker-URL is ingesteld in [`multiplayer/config.js`](multiplayer/config.js). De backendcode is bewust niet in deze openbare repository opgenomen. De zelfstandige versie (`standalone.html`) bevat scenario-inhoud in de browser.
