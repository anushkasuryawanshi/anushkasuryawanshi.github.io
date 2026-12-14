(() => {
  const frame = document.getElementById('editorialEdition');
  const openButton = document.getElementById('openEditorial');
  const designTitle = document.title;
  const designElements = [...document.body.children].filter(element =>
    element !== frame && !['SCRIPT', 'STYLE', 'TEMPLATE'].includes(element.tagName)
  );
  let edition = 'design';
  let loaded = false;

  function remember(value) {
    try { sessionStorage.setItem('portfolioEdition', value); } catch {}
  }

  function show(value, focus = true) {
    if (value === edition) return;
    edition = value;
    const editorial = edition === 'editorial';
    if (editorial && !loaded) {
      // Keep the original design document and its interactive case studies intact.
      frame.src = 'editorial.html';
      loaded = true;
    }
    frame.hidden = !editorial;
    designElements.forEach(element => { element.inert = editorial; });
    document.documentElement.classList.toggle('editorial-open', editorial);
    document.body.classList.toggle('editorial-open', editorial);
    document.title = editorial ? 'Anushka Suryawanshi — Editorial' : designTitle;
    remember(edition);
    if (focus) {
      if (editorial) frame.focus();
      else openButton.focus({ preventScroll: true });
    }
  }

  openButton.addEventListener('click', () => show('editorial'));
  window.addEventListener('message', event => {
    const expectedOrigin = location.protocol === 'file:' ? 'null' : location.origin;
    if (event.origin !== expectedOrigin || event.source !== frame.contentWindow) return;
    if (event.data?.type === 'portfolio-edition' && event.data.edition === 'design') {
      show('design');
    }
  });

  // Existing direct links to design sections still take precedence.
  try {
    if (!location.hash && sessionStorage.getItem('portfolioEdition') === 'editorial') {
      show('editorial', false);
    }
  } catch {}
})();
