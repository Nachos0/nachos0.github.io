(() => {
  const root = document.documentElement;
  const key = 'portfolio-language';
  function preferred() {
    try {
      const saved = localStorage.getItem(key);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch {}
    const choice = (navigator.languages || [navigator.language])
      .map(locale => locale.split('-')[0].toLowerCase())
      .find(language => language === 'ar' || language === 'en');
    return choice || 'en';
  }
  function setLanguage(language) {
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    for (const element of document.querySelectorAll('[data-ar]')) {
      const field = element.tagName === 'IMG' ? 'alt' : 'textContent';
      element.dataset.en ??= element[field];
      element[field] = element.dataset[language];
    }
  }
  // Keep links shared before the projects page was split out.
  if (!location.pathname.endsWith('projects.html') &&
      /^#(talablink|application|karum|face|art|whatishappening)$/.test(location.hash)) {
    location.replace('projects.html' + location.hash);
    return;
  }
  setLanguage(preferred());
  document.addEventListener('DOMContentLoaded', () => {
    setLanguage(root.lang);
    const toggle = document.getElementById('language');
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const language = root.lang === 'ar' ? 'en' : 'ar';
      setLanguage(language);
      try { localStorage.setItem(key, language); } catch {}
    });
  });
  for (const event of ['languagechange', 'pageshow', 'storage']) {
    window.addEventListener(event, () => setLanguage(preferred()));
  }
})();
