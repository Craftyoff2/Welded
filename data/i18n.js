(() => {
  const languageKey = 'welded-language';
  const translations = {
    'CLicense': 'CLicense',
    'CLicense · PŘÍPRAVA KE ZKOUŠKÁM': 'CLicense · EXAM PREPARATION',
    'Offline příprava ke zkouškám': 'Offline exam preparation',
    'HLAVNÍ MENU': 'MAIN MENU',
    'Přehled': 'Overview',
    'Spustit test': 'Start test',
    'Procvičování': 'Practice',
    'Databáze otázek': 'Question bank',
    'Statistiky': 'Statistics',
    'Nastavení': 'Settings',
    'Data uložená v tomto zařízení': 'Data stored on this device',
    'Verze 2.0 · Funguje offline': 'Version 2.0 · Works offline',
    'Language': 'Jazyk',
    'Jazyk / Language': 'Language',
    'ÚVODNÍ PŘEHLED': 'DASHBOARD',
    'Vítejte zpět': 'Welcome back',
    ', studente': ', student',
    'Každý krok k úspěchu začíná přípravou. Pojďme na to.': 'Every step towards success starts with preparation. Let’s begin.',
    '＋ Nový test': '＋ New test',
    'Vyřešené otázky': 'Questions answered',
    'celkem zodpovězeno': 'answered in total',
    'Úspěšnost': 'Accuracy',
    'správné odpovědi': 'correct answers',
    'Dokončené testy': 'Tests completed',
    'uložené výsledky': 'saved results',
    'Otázky v databázi': 'Questions in bank',
    'připravené k procvičení': 'ready to practice',
    'Nedávná aktivita': 'Recent activity',
    'Zobrazit vše →': 'View all →',
    'Zatím tu nic není.': 'Nothing here yet.',
    'Spusťte první procvičování.': 'Start your first practice session.',
    'Rychlý přístup': 'Quick access',
    'Zkušební test': 'Mock exam',
    'Simulace zkoušky': 'Exam simulation',
    'Vlastním tempem': 'At your own pace',
    'Databáze čeká na otázky.': 'The question bank is waiting for questions.',
    'Aplikace je připravená na import souboru JSON s otázkami. Zatím neobsahuje skutečné zkušební otázky.': 'The app is ready to import questions from a JSON file. It does not contain any real exam questions yet.',
    'SIMULACE ZKOUŠKY': 'EXAM SIMULATION',
    'Nastavte parametry testu a ověřte své znalosti.': 'Set the test options and check your knowledge.',
    'Nastavení testu': 'Test settings',
    'Počet otázek': 'Number of questions',
    'Vlastní počet': 'Custom number',
    'Všechny dostupné otázky': 'All available questions',
    'Časový limit': 'Time limit',
    'Bez časového limitu': 'No time limit',
    'Tematický okruh': 'Topic',
    'Všechny okruhy': 'All topics',
    'Režim vyhodnocení': 'Scoring mode',
    'Vyhodnocení na konci': 'Show results at the end',
    'Správné odpovědi se zobrazí po dokončení.': 'Correct answers are shown when you finish.',
    'Spustit test →': 'Start test →',
    'UČENÍ VLASTNÍM TEMPEM': 'PRACTICE AT YOUR OWN PACE',
    'Vyberte okruh a procvičte si otázky bez časového tlaku.': 'Choose a topic and practise without a time limit.',
    'Pořadí otázek': 'Question order',
    'Náhodné pořadí': 'Random order',
    'Podle pořadí v databázi': 'Question bank order',
    'Dosud nezodpovězené': 'Not answered yet',
    'Začít procvičování →': 'Start practising →',
    'PROCVIČOVÁNÍ': 'PRACTICE',
    'Otázka': 'Question',
    'Ukončit': 'End',
    'Předchozí': 'Previous',
    'Další otázka →': 'Next question →',
    'Dokončit →': 'Finish →',
    'VYHODNOCENÍ': 'RESULTS',
    'Výsledek testu': 'Test result',
    'Zpět na přehled': 'Back to overview',
    'Správné odpovědi': 'Correct answers',
    'Čas': 'Time',
    'Hodnocení': 'Grade',
    'Přehled odpovědí': 'Answer review',
    'SPRÁVA OBSAHU': 'CONTENT MANAGEMENT',
    'Importujte a exportujte otázky ve formátu JSON. Všechna data zůstávají v zařízení.': 'Import and export questions as JSON. All data stays on this device.',
    'Celkem otázek': 'Total questions',
    'Tematické okruhy': 'Topics',
    'Poslední import': 'Last import',
    'Úložiště': 'Storage',
    'Toto zařízení': 'This device',
    'Správa databáze': 'Question bank management',
    '↑ Importovat soubor JSON': '↑ Import JSON file',
    '↓ Exportovat databázi': '↓ Export question bank',
    'Vymazat otázky': 'Delete questions',
    'Kliknutím na „Importovat“ vyberte soubor': 'Click “Import” to select a file',
    '.json': '.json',
    'Importovaná databáze nahradí aktuální otázky.': 'The imported question bank will replace the current questions.',
    'Očekávaný formát JSON': 'Expected JSON format',
    'je index správné možnosti počítaný od nuly. Volitelná pole:': 'is the zero-based index of the correct option. Optional fields:',
    '(relativní cesta k obrázku) a': '(relative path to an image) and',
    '. Otázky jsou načteny z dodaného seznamu a klíče odpovědí.': '. Questions are loaded from the supplied question and answer list.',
    'Náhled databáze': 'Question bank preview',
    'Prázdná databáze': 'Empty question bank',
    'Zatím nebyly importovány žádné otázky.': 'No questions have been imported yet.',
    'VÁŠ POKROK': 'YOUR PROGRESS',
    'Přehled výsledků a historie přípravy.': 'Review your results and study history.',
    '↓ Exportovat výsledky': '↓ Export results',
    'Zodpovězené otázky': 'Questions answered',
    'Celková úspěšnost': 'Overall accuracy',
    'Počet testů': 'Number of tests',
    'Nejlepší výsledek': 'Best result',
    'Historie testů': 'Test history',
    'Vymazat historii': 'Clear history',
    'Zatím nebyly dokončeny žádné testy.': 'No tests have been completed yet.',
    'PŘIZPŮSOBENÍ APLIKACE': 'APP CUSTOMIZATION',
    'Upravte prostředí pro svůj způsob přípravy.': 'Adjust the app to suit the way you study.',
    'Profil studenta': 'Student profile',
    'Aktivní profil': 'Active profile',
    'Student 2': 'Student 2',
    'Data aplikace': 'App data',
    '↓ Zálohovat všechna data': '↓ Back up all data',
    'Vymazat všechna data aplikace': 'Delete all app data',
    'CLicense · Verze 2.0 · Offline příprava ke zkouškám': 'CLicense · Version 2.0 · Offline exam preparation',
    'Autor: Crafty Productions': 'Author: Crafty Productions',
    'Vyberte si oblast přípravy': 'Choose a study area',
    'Vyberte oblast přípravy. Otázky a pokrok zůstávají uložené v tomto zařízení.': 'Choose an area to study. Questions and progress are stored on this device.',
    'Svářečák': 'Welding',
    'Příprava na svářečské zkoušky podle metody svařování.': 'Prepare for welding exams by welding process.',
    'Řidičáky': 'Driving licences',
    'Výběr skupiny řidičského oprávnění.': 'Choose a driving licence category.',
    'Vyberte metodu': 'Choose a process',
    'Zvolte metodu, kterou se chcete připravovat.': 'Choose the process you want to study.',
    'MMA (Elektroda)': 'MMA (Stick welding)',
    'Stávající databáze otázek.': 'Current question bank.',
    'OTÁZKY K DISPOZICI': 'QUESTIONS AVAILABLE',
    'MAG (CO₂)': 'MAG (CO₂)',
    'Společné bezpečnostní otázky pro metodu 135 jsou také k dispozici.': 'Shared safety questions for process 135 are also available.',
    'ČÁSTEČNĚ PŘIPRAVENO': 'PARTIALLY READY',
    'Vyberte skupinu': 'Choose a category',
    'Řidičské otázky budou doplněny později.': 'Driving questions will be added later.',
    'Všechny oblasti': 'All study areas',
    'Zpět': 'Back',
    'Bezpečnost': 'Safety',
    'Technologie': 'Technology',
    'Zadejte platný počet otázek.': 'Enter a valid number of questions.',
    'Správně!': 'Correct!',
    'Nesprávně.': 'Incorrect.',
    'Bez odpovědi': 'Not answered',
    'Vaše odpověď: ': 'Your answer: ',
    'Správně: ': 'Correct answer: ',
    'Výborně': 'Excellent',
    'Prospěl/a': 'Passed',
    'Ještě procvičit': 'Needs more practice',
    'Bez odpovědí': 'No answers',
    'Import se nezdařil: ': 'Import failed: ',
    'Databáze otázek byla exportována.': 'Question bank exported.',
    'Výsledky byly exportovány.': 'Results exported.',
    'Záloha aplikace byla vytvořena.': 'App backup created.',
    'Otázky byly odstraněny.': 'Questions deleted.',
    'Historie a odpovědi byly vymazány.': 'History and answers cleared.',
    'Opravdu chcete odstranit všechny otázky z databáze?': 'Are you sure you want to delete all questions from the question bank?',
    'Opravdu chcete vymazat historii testů aktivního studenta?': 'Are you sure you want to clear the active student’s test history?',
    'Opravdu chcete vymazat všechna data aplikace v tomto prohlížeči?': 'Are you sure you want to delete all app data in this browser?',
    'Otevřít nabídku': 'Open menu',
    'Zavřít nabídku': 'Close menu',
    'Aktivní profil: ': 'Active profile: ',
    'Importováno ': 'Imported ',
    ' otázek.': ' questions.',
    'nový test': 'new test'
  };

  const sourceText = new WeakMap();
  let language = localStorage.getItem(languageKey) === 'en' ? 'en' : 'cs';
  let applying = false;

  function translatedText(source) {
    if (language !== 'en') return source;
    const trimmed = source.trim();
    if (!trimmed) return source;
    let value = translations[trimmed];
    if (value === undefined) {
      let match = trimmed.match(/^Otázka (\d+) z (\d+)$/);
      if (match) value = `Question ${match[1]} of ${match[2]}`;
      match = trimmed.match(/^(\d+) otázek$/);
      if (value === undefined && match) value = `${match[1]} questions`;
      match = trimmed.match(/^Zbývá (.+)$/);
      if (value === undefined && match) value = `Remaining ${match[1]}`;
      match = trimmed.match(/^Zobrazeno prvních (\d+) z (\d+) otázek\.$/);
      if (value === undefined && match) value = `Showing the first ${match[1]} of ${match[2]} questions.`;
      match = trimmed.match(/^Pro tento výběr je k dispozici pouze (\d+) otázek\.$/);
      if (value === undefined && match) value = `Only ${match[1]} questions are available for this selection.`;
      match = trimmed.match(/^(Zkušební test|Procvičování) · (.+)$/);
      if (value === undefined && match) value = `${translations[match[1]]} · ${match[2]}`;
    }
    if (value === undefined) return source;
    const leading = source.match(/^\s*/)?.[0] || '';
    const trailing = source.match(/\s*$/)?.[0] || '';
    return leading + value + trailing;
  }

  function translateNode(node) {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (parent?.closest('#questionText, #answers, .question-media')) return;
    if (!sourceText.has(node)) sourceText.set(node, node.data);
    const source = sourceText.get(node);
    const value = translatedText(source);
    if (node.data !== value) node.data = value;
  }

  function translateAttributes(root = document) {
    const elements = root.querySelectorAll ? [root, ...root.querySelectorAll('[aria-label],[title],[placeholder]')] : [];
    for (const element of elements) {
      for (const name of ['aria-label', 'title', 'placeholder']) {
        const original = element.getAttribute?.(`data-i18n-${name}`) ?? element.getAttribute?.(name);
        if (original && translations[original]) {
          if (!element.hasAttribute(`data-i18n-${name}`)) element.setAttribute(`data-i18n-${name}`, original);
          element.setAttribute(name, language === 'en' ? translations[original] : original);
        }
      }
    }
  }

  function translateTree(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateNode(walker.currentNode);
    translateAttributes(root);
  }

  function applyLanguage(nextLanguage) {
    language = nextLanguage === 'en' ? 'en' : 'cs';
    localStorage.setItem(languageKey, language);
    document.documentElement.lang = language === 'en' ? 'en' : 'cs-CZ';
    document.title = 'CLicense';
    applying = true;
    translateTree();
    const picker = document.getElementById('languageSelect');
    if (picker) picker.value = language;
    applying = false;
  }

  function addPicker() {
    const header = document.querySelector('.topbar');
    if (!header || document.getElementById('languageSelect')) return;
    const label = document.createElement('label');
    label.className = 'language-picker';
    label.innerHTML = '<span class="sr-only">Language</span><select id="languageSelect" aria-label="Language"><option value="cs">Čeština</option><option value="en">English</option></select>';
    const user = header.querySelector('.user-pill');
    header.insertBefore(label, user);
    label.querySelector('select').addEventListener('change', event => applyLanguage(event.target.value));
  }

  function init() {
    addPicker();
    translateTree();
    const observer = new MutationObserver(records => {
      if (applying) return;
      for (const record of records) {
        if (record.type === 'characterData') translateNode(record.target);
        for (const added of record.addedNodes) {
          if (added.nodeType === Node.TEXT_NODE) translateNode(added);
          else if (added.nodeType === Node.ELEMENT_NODE) translateTree(added);
        }
      }
    });
    observer.observe(document.body, {subtree: true, childList: true, characterData: true});
    applyLanguage(language);
  }

  window.setAppLanguage = applyLanguage;
  window.getAppLanguage = () => language;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
