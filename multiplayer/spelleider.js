// Patronen in de keuzes van een team, voor het scherm van de spelleider.
// Alleen vaste regels op vastgelegde keuzes; elke conclusie noemt de aantallen waarop hij rust.
window.NOORDZEELAND_SPELLEIDER = (() => {
  const GOALS = {b: 'Bereikbaarheid', l: 'Leefbaarheid', v: 'Veiligheid'};
  const num = value => String(Math.abs(value)).replace('.', ',');
  const list = items => items.length < 2 ? items.join('') : items.slice(0, -1).join(', ') + ' en ' + items[items.length - 1];
  const points = value => num(value) + (Math.abs(value) === 1 ? ' punt' : ' punten');
  const years = items => 'jaar ' + list(items.map(item => item.year));

  function patterns(team, coach, themeName) {
    const found = [];
    const add = (weight, tone, title, text, ask) => found.push({weight, tone, title, text, ask});
    const rounds = coach?.years || [];
    const comparison = coach?.comparison;
    const gains = comparison?.gains;
    if (!rounds.length) return [];

    const emergency = rounds.filter(x => x.do.key === 'N');
    if (emergency.length) add(95, 'bad', 'Had geen geld voor een gewoon antwoord',
      `Moest terugvallen op een noodmaatregel in ${years(emergency)}.`,
      'Welke eerdere uitgave hadden jullie achteraf anders gedaan?');

    const other = rounds.filter(x => !x.do.match);
    if (rounds.length >= 2) {
      const cost = gains?.do > .5 ? ` Met de aanbevolen besluiten stond het team nu ${points(gains.do)} hoger.` : '';
      if (!other.length) add(40, 'good', 'Kiest steeds het aanbevolen besluit', `Bij DO ${rounds.length} van ${rounds.length} keer.`, 'Waarop baseren jullie je besluit, en zou dat ook werken als de situatie minder duidelijk is?');
      else if (other.length / rounds.length >= .5) add((gains && gains.do < 2 ? 54 : 78) + (gains?.do || 0), gains && gains.do < 2 ? 'warn' : 'bad', 'Kiest bij DO vaak een andere route',
        `Week ${other.length} van ${rounds.length} keer af.${cost}`, 'Welke informatie gaf bij jullie laatste besluit de doorslag?');
    }

    const priced = rounds.filter(x => x.do.price);
    if (priced.length >= 3) {
      const cheap = priced.filter(x => x.do.price === 'laag'), dear = priced.filter(x => x.do.price === 'hoog');
      if (cheap.length / priced.length >= .6) add(74, 'warn', 'Kiest vooral het goedkoopste antwoord',
        `${cheap.length} van ${priced.length} keer.`, 'Wat kost deze keuze jullie later, als het probleem terugkomt?');
      else if (dear.length / priced.length >= .6) add(74, 'warn', 'Kiest vooral het duurste antwoord',
        `${dear.length} van ${priced.length} keer.`, 'Welk deel van deze maatregel was echt nodig om het probleem op te lossen?');
    }

    const checked = rounds.filter(x => x.check), wrong = checked.filter(x => !x.check.correct);
    if (checked.length >= 2) {
      if (!wrong.length) add(38, 'good', 'Trekt steeds de juiste conclusie', `Bij CHECK ${checked.length} van ${checked.length} keer.`, 'Hoe controleren jullie of een conclusie echt uit de bevindingen volgt?');
      else if (wrong.length / checked.length >= .4) add(70, 'bad', 'Trekt vaak een te snelle conclusie',
        `Bij CHECK ${wrong.length} van ${checked.length} keer niet de best onderbouwde conclusie (${years(wrong)}).`,
        'Welke bevinding ondersteunt jullie conclusie, en wat weten jullie nog niet?');
    }

    const acted = rounds.filter(x => x.act), none = acted.filter(x => !x.act.count);
    const beside = acted.filter(x => x.act.count && !x.act.direct);
    if (acted.length >= 2) {
      const cost = gains?.act > .5 ? ` Hier liggen nog ${points(gains.act)}.` : '';
      if (none.length / acted.length >= .4) add(78 + (gains?.act || 0), 'bad', 'Laat ACT vaak liggen',
        `${none.length} van ${acted.length} keer geen vervolgmaatregel.${cost}`, 'Wat leren jullie van deze uitkomst als er geen vervolg komt?');
      else if (beside.length / acted.length >= .5) add(60, 'warn', 'ACT sluit niet aan op het besluit',
        `Koos ${beside.length} van ${acted.length} keer iets anders dan de maatregel die bij het besluit hoort.${cost}`,
        'Welke verbetering pakt het probleem aan dat jullie bij CHECK zagen?');
      else if (!none.length && !beside.length) add(36, 'good', 'Maakt de cirkel rond', `Koos bij ACT ${acted.length} van ${acted.length} keer de maatregel die bij het besluit hoort.`, 'Welke verbetering heeft jullie het meest opgeleverd?');
    }

    const levels = Object.entries(team.levels || {}).sort((a, b) => b[1] - a[1]);
    if (rounds.length >= 2 && levels.length && levels[0][1] - levels[levels.length - 1][1] >= 2) {
      const low = levels.filter(x => x[1] === levels[levels.length - 1][1]).map(x => themeName(x[0]));
      const high = levels.filter(x => x[1] >= levels[0][1] - .5).map(x => themeName(x[0]));
      add(55, 'warn', 'Ontwikkelt de organisatie eenzijdig',
        `Sterk in ${list(high.slice(0, 3))}. ${low.length > 3 ? low.length + ' thema’s blijven' : list(low) + (low.length > 1 ? ' blijven' : ' blijft')} achter op niveau ${num(Math.round(levels[levels.length - 1][1] * 10) / 10)}.`,
        'Welk thema hebben jullie nog niet ontwikkeld, en waar gaat dat knellen?');
    }

    const goals = Object.keys(GOALS).map(key => [key, team[key]]).sort((a, b) => a[1] - b[1]);
    if (goals[1][1] - goals[0][1] >= 10) add(58, 'warn', `${GOALS[goals[0][0]]} blijft achter`,
      `Staat op ${goals[0][1]}, terwijl ${GOALS[goals[1][0]].toLowerCase()} op ${goals[1][1]} staat.`,
      `Wie merkt het in de provincie dat ${GOALS[goals[0][0]].toLowerCase()} achterblijft?`);

    if (team.reserve < 0) add(72, 'bad', 'Staat rood', `Tekort van € ${num(Math.round(team.reserve * 10) / 10)} mln. Dat kost ${points(Math.round(team.reserve * -20) / 10)} in de eindscore.`,
      'Hoe houden jullie genoeg geld over voor een onverwachte gebeurtenis?');
    else if (team.reserve > 6 && rounds.length >= 3) add(50, 'warn', 'Laat veel geld ongebruikt', `€ ${num(Math.round(team.reserve * 10) / 10)} mln op de bank. Boven € 6 mln levert dat geen extra score op.`,
      'Waar kan dit geld nu het meeste verschil maken?');

    const risks = coach.risks || [];
    if (risks.length) {
      const back = risks.filter(x => x.returns);
      const total = risks.reduce((sum, x) => sum + x.points, 0);
      add(64 + (back.length ? 8 : 0), back.length ? 'bad' : 'warn', risks.length === 1 ? 'Heeft een open risico' : `Heeft ${risks.length} open risico’s`,
        `Kost ${points(total)} in de eindscore zolang ${risks.length === 1 ? 'het openstaat' : 'ze openstaan'}.${back.length ? ` ${back[0].label} werkt opnieuw door in jaar ${back[0].returns}.` : ''}`,
        'Welk risico accepteren jullie bewust, en welk risico is blijven liggen?');
    }

    if (comparison?.scores.length >= 3) {
      const gap = comparison.scores.map((score, index) => comparison.route[index] - score);
      const change = Math.round((gap[gap.length - 1] - gap[gap.length - 3]) * 10) / 10;
      if (change >= 2) add(66, 'bad', 'Raakt verder achter op de route', `Het verschil groeide in twee jaar met ${points(change)}.`, 'Wat is er de laatste twee jaar anders gegaan dan daarvoor?');
      else if (change <= -1.5) add(45, 'good', 'Haalt de achterstand in', `Het verschil met de route werd in twee jaar ${points(change)} kleiner.`, 'Wat doen jullie nu anders dan in de eerste jaren?');
    }
    return found.sort((a, b) => b.weight - a.weight);
  }
  return {patterns, points, num};
})();
