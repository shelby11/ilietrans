(function () {
  var STORAGE_KEY = 'ilietrans-lang';
  var currentLang = 'ro';

  var translations = {
    ro: {
      meta_title: 'ILIE-TRANS SRL — Transport rutier de marfă în București',
      meta_description: 'S.C. ILIE-TRANS SRL — transport rutier de mărfuri generale în București și împrejurimi, din 1996. Autotrenuri Mercedes-Benz Actros de 22 tone sarcină utilă.',
      nav_aria_label: 'Navigație principală',
      logo_aria_label: 'ILIE-TRANS SRL — prima pagină',
      nav_despre: 'Despre noi',
      nav_servicii: 'Servicii',
      nav_contact: 'Contact',
      banner_text: 'Deservim exclusiv <strong>București și zonele limitrofe</strong>. Nu efectuăm curse interne sau internaționale.',
      hero_eyebrow: 'Din 1996, pe drumurile Bucureștiului',
      hero_h1: 'Transport rutier de marfă în București',
      hero_sub: 'Transport local de mărfuri generale, cu o flotă modernă de autocamioane Mercedes-Benz Actros și o echipă cu experiență de aproape trei decenii.',
      hero_cta_primary: 'Cere o ofertă',
      hero_cta_ghost: 'Vezi serviciile',
      despre_title: 'Despre noi',
      about_p1: '<strong>S.C. ILIE-TRANS SRL</strong> a fost înființată în anul 1996, având ca obiect principal de activitate transportul rutier de mărfuri generale.',
      about_p2: 'Obiectivul propus este să oferim clienților servicii de înaltă calitate, adaptate nevoilor specifice fiecărui client, și susținerea acestui nivel de performanță — făcând în acest sens tot ce este nevoie, nu limitat doar la ce am promis.',
      about_p3: 'Alături de un personal bine instruit și atent selecționat, compania a optat să lucreze exclusiv cu autocamioane marca <strong>Mercedes-Benz</strong>, parcul societății noastre fiind format din gama <strong>Actros</strong>.',
      stat1_label: 'anul înființării',
      stat2_unit: 'de ani',
      stat2_label: 'de experiență în transport',
      stat3_label: 'flotă Mercedes-Benz Actros',
      servicii_title: 'Servicii',
      servicii_intro: 'În prezent, societatea noastră efectuează exclusiv curse locale în zona București, cu autotrenuri cu sarcină utilă de 22 de tone.',
      service1_title: 'Curse locale — zona București',
      service1_body: 'Transport de mărfuri generale în București și împrejurimi, cu program adaptat nevoilor fiecărui client.',
      service2_title: 'Autotrenuri de 22 de tone',
      service2_body: 'Capacitate de transport ridicată: autotrenuri cu sarcină utilă de 22 de tone, pregătite pentru mărfuri generale.',
      service3_title: 'Calitate și siguranță',
      service3_body: 'Personal bine instruit, atent selecționat, și o flotă exclusiv Mercedes-Benz Actros, întreținută la standarde înalte.',
      contact_title: 'Contact',
      contact_intro: 'Suntem la dispoziția dumneavoastră pentru orice solicitare de transport.',
      contact_addr_title: 'Adresă',
      contact_phone_title: 'Telefon',
      contact_email_title: 'E-mail',
      contact_fiscal_title: 'Date fiscale'
    },
    en: {
      meta_title: 'ILIE-TRANS SRL — Road Freight Transport in Bucharest',
      meta_description: 'S.C. ILIE-TRANS SRL — road freight transport in Bucharest and the surrounding area, since 1996. Mercedes-Benz Actros trucks with a 22-tonne payload.',
      nav_aria_label: 'Main navigation',
      logo_aria_label: 'ILIE-TRANS SRL — homepage',
      nav_despre: 'About us',
      nav_servicii: 'Services',
      nav_contact: 'Contact',
      banner_text: 'We serve <strong>Bucharest and its surrounding area only</strong>. We do not operate domestic long-haul or international routes.',
      hero_eyebrow: 'Serving Bucharest since 1996',
      hero_h1: 'Road Freight Transport in Bucharest',
      hero_sub: 'Local general freight transport, with a modern fleet of Mercedes-Benz Actros trucks and a team with nearly three decades of experience.',
      hero_cta_primary: 'Request a quote',
      hero_cta_ghost: 'View services',
      despre_title: 'About us',
      about_p1: '<strong>S.C. ILIE-TRANS SRL</strong> was founded in 1996, with road transport of general freight as its main line of business.',
      about_p2: "Our goal is to provide clients with high-quality services tailored to each client's specific needs, and to sustain that level of performance — doing whatever it takes, not just what we promised.",
      about_p3: 'Together with a well-trained, carefully selected team, the company has chosen to work exclusively with <strong>Mercedes-Benz</strong> trucks, with our entire fleet made up of the <strong>Actros</strong> range.',
      stat1_label: 'year founded',
      stat2_unit: 'years',
      stat2_label: 'of transport experience',
      stat3_label: 'Mercedes-Benz Actros fleet',
      servicii_title: 'Services',
      servicii_intro: 'We currently operate exclusively local routes within the Bucharest area, using trucks with a 22-tonne payload.',
      service1_title: 'Local routes — Bucharest area',
      service1_body: "General freight transport in Bucharest and the surrounding area, with schedules adapted to each client's needs.",
      service2_title: '22-tonne trucks',
      service2_body: 'High transport capacity: trucks with a 22-tonne payload, ready for general freight.',
      service3_title: 'Quality and safety',
      service3_body: 'Well-trained, carefully selected staff, and a fleet made up exclusively of Mercedes-Benz Actros trucks, maintained to high standards.',
      contact_title: 'Contact',
      contact_intro: 'We are available for any transport request.',
      contact_addr_title: 'Address',
      contact_phone_title: 'Phone',
      contact_email_title: 'Email',
      contact_fiscal_title: 'Fiscal details'
    }
  };

  var langToggleText = {
    ro: { label: 'EN', aria: 'Comută limba site-ului în engleză' },
    en: { label: 'RO', aria: 'Switch site language to Romanian' }
  };

  var attrBindings = [
    { selector: 'meta[name="description"]', attr: 'content', key: 'meta_description' },
    { selector: '.site-nav', attr: 'aria-label', key: 'nav_aria_label' },
    { selector: '.logo-link', attr: 'aria-label', key: 'logo_aria_label' }
  ];

  function applyLanguage(lang) {
    var dict = translations[lang];
    document.documentElement.setAttribute('lang', lang);
    document.title = dict.meta_title;

    var i18nEls = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < i18nEls.length; i++) {
      var key = i18nEls[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) i18nEls[i].textContent = dict[key];
    }

    var i18nHtmlEls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < i18nHtmlEls.length; j++) {
      var hkey = i18nHtmlEls[j].getAttribute('data-i18n-html');
      if (dict[hkey] !== undefined) i18nHtmlEls[j].innerHTML = dict[hkey];
    }

    attrBindings.forEach(function (b) {
      var el = document.querySelector(b.selector);
      if (el && dict[b.key] !== undefined) el.setAttribute(b.attr, dict[b.key]);
    });

    var toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      toggleBtn.textContent = langToggleText[lang].label;
      toggleBtn.setAttribute('aria-label', langToggleText[lang].aria);
    }

    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage indisponibil */ }
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#lang-toggle')) {
      applyLanguage(currentLang === 'ro' ? 'en' : 'ro');
    }
  });

  var stored = null;
  try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage indisponibil */ }
  applyLanguage(stored === 'en' ? 'en' : 'ro');

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
