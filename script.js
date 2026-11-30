(() => {
  const data = window.MARCO;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const icons = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.7" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 8.7a6.9 6.9 0 0 1-4.1-1.4v6.1a5.4 5.4 0 1 1-4.7-5.4v3.2a2.3 2.3 0 1 0 1.6 2.2V2.8h3.1c.2 2.2 1.8 3.9 4.1 4.1z"/></svg>',
    snapchat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5c-2.8 0-4.5 2.2-4.5 5.1 0 .8.1 1.7.2 2.5-.5.3-1.2-.2-1.8-.4-.5-.1-.8.2-.8.6 0 .6 1.4 1.2 2.2 1.4-.2 1.1-1.9 3.4-3.9 4.1-.6.2-.7.8-.1 1.1.7.4 1.9.4 2.2 1 .3.5.2 1.3.8 1.5.6.2 1.3-.2 2.2.1.9.4 2.1 1.6 3.5 1.6 1.5 0 2.6-1.2 3.5-1.6.9-.3 1.6.1 2.2-.1.6-.2.5-1 .8-1.5.3-.6 1.5-.6 2.2-1 .6-.3.5-.9-.1-1.1-2-.7-3.7-3-3.9-4.1.8-.2 2.2-.8 2.2-1.4 0-.4-.3-.7-.8-.6-.6.2-1.3.7-1.8.4.1-.8.2-1.7.2-2.5 0-2.9-1.7-5.1-4.5-5.1z"/></svg>'
  };

  const socialList = document.getElementById('social-list');
  data.socials.filter(item => item.url).forEach((item, index) => {
    const card = document.createElement('a');
    card.className = 'social-card reveal';
    card.href = item.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.setAttribute('aria-label', `Open Marco's ${item.name} profile`);
    card.innerHTML = `<span class="social-icon">${icons[item.icon] || '↗'}</span><span class="social-content"><span class="social-name">${item.name}</span><span class="social-handle">${item.handle}</span></span><span class="social-number">0${index + 1}</span><span class="social-arrow" aria-hidden="true">↗</span>`;
    socialList.append(card);
  });

  document.getElementById('portfolio-card').href = data.portfolio;
  document.getElementById('portfolio-link').href = data.portfolio;

  const contactDetails = document.getElementById('contact-details');
  const addContact = (label, value, href, spokenLabel) => {
    if (!value || !href) return;
    const link = document.createElement('a');
    link.className = 'contact-link reveal';
    link.href = href;
    if (href.startsWith('https://')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    link.setAttribute('aria-label', spokenLabel);
    link.innerHTML = `<span class="contact-copy"><span class="contact-label">${label}</span><span class="contact-value">${value}</span></span><span class="contact-arrow" aria-hidden="true">↗</span>`;
    contactDetails.append(link);
  };
  addContact('PERSONAL / CALL', data.phone, `tel:${data.phoneInternational}`, 'Call Marco');
  addContact('BUSINESS / WHATSAPP', data.businessPhone, `https://wa.me/${data.businessPhone.replace(/\D/g, '')}`, 'Message Marco on WhatsApp');
  if (data.email) addContact('EMAIL', data.email, `mailto:${data.email}`, `Email Marco at ${data.email}`);

  const escapeVCard = value => String(value).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  document.getElementById('save-contact').addEventListener('click', () => {
    const rows = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Milad;Marco;;;', `FN:${escapeVCard(data.name)}`, `TITLE:${escapeVCard(data.profession)}`];
    if (data.phoneInternational) rows.push(`TEL;TYPE=CELL,VOICE:${data.phoneInternational}`);
    if (data.businessPhone) rows.push(`TEL;TYPE=WORK,VOICE:${data.businessPhone}`);
    if (data.email) rows.push(`EMAIL;TYPE=INTERNET,WORK:${escapeVCard(data.email)}`);
    if (data.website) rows.push(`URL:${data.website}`);
    rows.push('END:VCARD');
    const blob = new Blob([rows.join('\r\n') + '\r\n'], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Marco-Milad.vcf';
    document.body.append(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    const toast = document.getElementById('toast');
    toast.textContent = 'CONTACT CARD DOWNLOADED'; toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2400);
  });

  const intro = document.getElementById('intro');
  const closeIntro = () => { intro.classList.add('done'); document.body.classList.remove('locked'); try { sessionStorage.setItem('marco-seen', '1'); } catch (_) {} };
  let seen = false;
  try { seen = sessionStorage.getItem('marco-seen') === '1'; } catch (_) {}
  if (seen || reducedMotion) intro.remove();
  else {
    document.body.classList.add('locked');
    document.getElementById('skip-intro').addEventListener('click', closeIntro);
    window.setTimeout(() => { if (intro.isConnected) closeIntro(); }, 2050);
  }
  document.querySelector('.hero').classList.add('is-ready');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    document.querySelectorAll('.section-index,.about-layout,.social-title,.social-card,.work-title,.portfolio-feature,.all-work,.contact-main,.contact-link').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));

  // Dependency-free 3D: a projected point-cloud sphere with latitude arcs and a lit torus.
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  const art = document.getElementById('hero-art');
  const portrait = document.getElementById('portrait');
  const points = [];
  for (let i = 0; i < 190; i++) {
    const y = 1 - (i / 189) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = Math.PI * (3 - Math.sqrt(5)) * i;
    points.push({ x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius, size: Math.random() * 1.5 + .5, phase: Math.random() * Math.PI * 2 });
  }
  let width = 0, height = 0, dpr = 1, rotation = 0, pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 }, frame = 0;
  const resize = () => {
    const box = art.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.7); width = box.width; height = box.height;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  new ResizeObserver(resize).observe(art); resize();
  const rotatePoint = (point, a, b) => {
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const x1 = point.x * ca - point.z * sa, z1 = point.x * sa + point.z * ca;
    const y2 = point.y * cb - z1 * sb, z2 = point.y * sb + z1 * cb;
    return { x: x1, y: y2, z: z2 };
  };
  function draw() {
    if (!width || document.hidden) { frame = requestAnimationFrame(draw); return; }
    ctx.clearRect(0, 0, width, height);
    const centerX = width * .52, centerY = height * .49, radius = Math.min(width, height) * .345;
    if (!reducedMotion) {
      rotation += .0028;
      pointer.x += (target.x - pointer.x) * .035;
      pointer.y += (target.y - pointer.y) * .035;
    }
    const spin = rotation + pointer.x * .18, tilt = .22 + pointer.y * .13;
    const projected = points.map((point, i) => {
      const p = rotatePoint(point, spin, tilt);
      const perspective = 2.7 / (2.7 - p.z * .52);
      return { x: centerX + p.x * radius * perspective, y: centerY + p.y * radius * perspective, z: p.z, size: point.size, phase: point.phase, i };
    });
    // Connect nearby points into a fine mesh. The perspective gives the cloud volume and depth.
    ctx.lineWidth = .48;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < Math.min(i + 8, projected.length); j++) {
        const b = projected[j];
        if (a.z < -.2 || b.z < -.2) continue;
        const dx = a.x - b.x, dy = a.y - b.y, dist = dx * dx + dy * dy;
        if (dist < radius * radius * .075) {
          ctx.strokeStyle = `rgba(177,139,255,${(1 - dist / (radius * radius * .075)) * .16 * Math.min(a.z + .7, b.z + .7)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    projected.sort((a, b) => a.z - b.z);
    for (const p of projected) {
      const front = Math.max(0, (p.z + 1) / 2), pulse = .75 + Math.sin(rotation * 2 + p.phase) * .25;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (.55 + front * .75), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${front > .65 ? '216,190,255' : '147,100,241'},${(.12 + front * .76) * pulse})`;
      ctx.fill();
    }
    // Small luminous satellites trace their own inclined orbit.
    for (let i = 0; i < 3; i++) {
      const angle = rotation * (i % 2 ? -.55 : .7) + i * Math.PI * 2 / 3;
      const orbit = rotatePoint({ x: Math.cos(angle) * 1.32, y: Math.sin(angle) * .5, z: .12 }, spin * .3 + i, tilt + i * .4);
      const perspective = 2.7 / (2.7 - orbit.z * .52);
      const px = centerX + orbit.x * radius * perspective, py = centerY + orbit.y * radius * perspective;
      const glow = ctx.createRadialGradient(px, py, 0, px, py, 13);
      glow.addColorStop(0, 'rgba(235,212,255,.95)'); glow.addColorStop(.15, 'rgba(163,113,255,.8)'); glow.addColorStop(1, 'rgba(126,77,255,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(px, py, 13, 0, Math.PI * 2); ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  }
  draw();
  if (finePointer && !reducedMotion) {
    art.addEventListener('pointermove', e => { const box = art.getBoundingClientRect(); target.x = (e.clientX - box.left) / box.width - .5; target.y = (e.clientY - box.top) / box.height - .5; });
    art.addEventListener('pointerleave', () => { target.x = 0; target.y = 0; portrait.style.transform = ''; });
    art.addEventListener('pointermove', e => { const box = art.getBoundingClientRect(); const x = (e.clientX - box.left) / box.width - .5; const y = (e.clientY - box.top) / box.height - .5; portrait.style.transform = `translate3d(${x * 8}px,${-y * 7}px,35px) rotateY(${x * 4}deg) rotateX(${-y * 3}deg)`; });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && frame === 0) draw(); });

  // Sparse ambient specks across the page, capped for mobile battery and frame time.
  const bg = document.getElementById('ambient'), bgCtx = bg.getContext('2d');
  let bw = 0, bh = 0, specks = [];
  const resizeBg = () => {
    const ratio = Math.min(devicePixelRatio || 1, 1.4); bw = innerWidth; bh = innerHeight;
    bg.width = Math.round(bw * ratio); bg.height = Math.round(bh * ratio); bgCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
    specks = Array.from({ length: bw < 620 ? 28 : 48 }, () => ({ x: Math.random() * bw, y: Math.random() * bh, r: Math.random() * 1.1 + .25, phase: Math.random() * Math.PI * 2, drift: Math.random() * .22 + .04 }));
  };
  window.addEventListener('resize', resizeBg, { passive: true }); resizeBg();
  let bgFrame;
  const drawBg = t => {
    bgCtx.clearRect(0, 0, bw, bh);
    for (const s of specks) {
      const alpha = .12 + (Math.sin(t * .00045 + s.phase) + 1) * .14;
      bgCtx.beginPath(); bgCtx.arc(s.x, (s.y - t * s.drift * .015 + bh) % bh, s.r, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(184,151,255,${alpha})`; bgCtx.fill();
    }
    bgFrame = requestAnimationFrame(drawBg);
  };
  if (!reducedMotion) drawBg();
})();
