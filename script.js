(() => {
  const data = window.MARCO;
  const shell = document.getElementById('site-shell');
  const intro = document.getElementById('intro');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icons = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.7" cy="6.6" r=".8" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 8.7a6.9 6.9 0 0 1-4.1-1.4v6.1a5.4 5.4 0 1 1-4.7-5.4v3.2a2.3 2.3 0 1 0 1.6 2.2V2.8h3.1c.2 2.2 1.8 3.9 4.1 4.1v1.8Z"/></svg>',
    snapchat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c-2.8 0-4.5 2.2-4.5 5.1 0 .8.1 1.7.2 2.5-.5.3-1.2-.2-1.8-.4-.5-.1-.8.2-.8.6 0 .6 1.4 1.2 2.2 1.4-.2 1.1-1.9 3.4-3.9 4.1-.6.2-.7.8-.1 1.1.7.4 1.9.4 2.2 1 .3.5.2 1.3.8 1.5.6.2 1.3-.2 2.2.1.9.4 2.1 1.6 3.5 1.6 1.5 0 2.6-1.2 3.5-1.6.9-.3 1.6.1 2.2-.1.6-.2.5-1 .8-1.5.3-.6 1.5-.6 2.2-1 .6-.3.5-.9-.1-1.1-2-.7-3.7-3-3.9-4.1.8-.2 2.2-.8 2.2-1.4 0-.4-.3-.7-.8-.6-.6.2-1.3.7-1.8.4.1-.8.2-1.7.2-2.5 0-2.9-1.7-5.1-4.5-5.1Z"/></svg>'
  };
  const iconsLabel = {instagram:'Instagram',facebook:'Facebook',tiktok:'TikTok',snapchat:'Snapchat'};

  const socialGrid = document.getElementById('social-grid');
  data.socials.filter(item => item.url).forEach(item => {
    const card = document.createElement('a');
    card.className = 'social-card reveal';
    card.href = item.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.setAttribute('aria-label', `Open Marco's ${item.name} profile`);
    card.innerHTML = `<div class="social-top"><span class="social-icon">${icons[item.icon] || '↗'}</span><span class="social-count">${item.number} / 04</span></div><h3>${item.name}</h3><span class="social-handle">${item.handle}</span><span class="social-out" aria-hidden="true">↗</span>`;
    socialGrid.append(card);
  });

  const portfolioCard = document.getElementById('portfolio-card');
  const portfolioLink = document.getElementById('portfolio-link');
  portfolioCard.href = data.portfolio;
  portfolioLink.href = data.portfolio;

  const actions = document.getElementById('contact-actions');
  const addContactAction = (kind, value, href, label) => {
    if (!value || !href) return;
    const link = document.createElement('a');
    link.className = 'contact-link';
    link.href = href;
    if (href.startsWith('https://')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    link.innerHTML = `<span><span class="contact-kind">${kind}</span><span class="contact-value">${value}</span></span><span class="contact-arrow" aria-hidden="true">↗</span>`;
    link.setAttribute('aria-label', label);
    actions.append(link);
  };
  addContactAction('CALL / PERSONAL', data.phone, `tel:${data.phoneInternational}`, 'Call Marco');
  addContactAction('WHATSAPP / BUSINESS', data.businessPhone, `https://wa.me/${data.businessPhone.replace(/\D/g, '')}`, 'Message Marco on WhatsApp');
  if (data.email) addContactAction('EMAIL', data.email, `mailto:${data.email}`, `Email Marco at ${data.email}`);

  const escapeVCard = value => String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  document.getElementById('save-contact').addEventListener('click', event => {
    event.preventDefault();
    const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Milad;Marco;;;', `FN:${escapeVCard(data.name)}`, `TITLE:${escapeVCard(data.profession)}`];
    if (data.phoneInternational) lines.push(`TEL;TYPE=CELL,VOICE:${data.phoneInternational}`);
    if (data.businessPhone) lines.push(`TEL;TYPE=WORK,VOICE:${data.businessPhone}`);
    if (data.email) lines.push(`EMAIL;TYPE=INTERNET,WORK:${escapeVCard(data.email)}`);
    if (data.website) lines.push(`URL:${data.website}`);
    lines.push('END:VCARD');
    const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const download = document.createElement('a');
    download.href = url;
    download.download = 'Marco-Milad.vcf';
    document.body.append(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Contact card downloaded');
  });

  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); document.body.append(toast); }
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2500);
  }

  const finishIntro = () => {
    shell.classList.add('ready');
    intro.classList.add('done');
    document.body.classList.remove('locked');
    try { sessionStorage.setItem('marco-intro-seen', '1'); } catch (_) {}
  };
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem('marco-intro-seen') === '1'; } catch (_) {}
  if (reducedMotion || alreadySeen) {
    intro.remove(); shell.classList.add('ready');
  } else {
    document.body.classList.add('locked');
    document.getElementById('skip-intro').addEventListener('click', finishIntro);
    window.setTimeout(finishIntro, 2550);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    }), { threshold: .14 });
    document.querySelectorAll('.section-label,.about-grid,.section-heading,.project-card,.portfolio-cta,.contact-grid,.social-card').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
  }

  const visual = document.getElementById('hero-visual');
  if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', event => {
      if (window.scrollY > 30) return;
      const dx = (event.clientX / window.innerWidth - .5) * 5;
      const dy = (event.clientY / window.innerHeight - .5) * -5;
      visual.style.transform = `translate3d(${dx}px,${dy}px,0)`;
    }, { passive: true });
    window.addEventListener('pointerleave', () => { visual.style.transform = ''; });
  }
})();
