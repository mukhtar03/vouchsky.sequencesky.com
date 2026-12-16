/* 1. STUDIO IST CLOCK & ACTIVE NAV HIGHLIGHT */
function updateStudioClock() {
  const el = document.getElementById('studioClock');
  if (!el || el.offsetParent === null) return;
  const istTime = new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  el.textContent = `IST ${istTime}`;
}
updateStudioClock();
setInterval(updateStudioClock, 1000);

/* 2. DAY / NIGHT TOGGLE & MOBILE DRAWER */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('day-mode');
  themeToggle.textContent = document.body.classList.contains('day-mode') ? '☾' : '☀';
  renderWidgetStudio(false);
});

const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
menuToggle.addEventListener('click', () => {
  mobileDrawer.classList.toggle('open');
});
function closeMobileDrawer() {
  mobileDrawer.classList.remove('open');
}

/* 3. INTERACTIVE 3D TILT ON ALL .card-3d BOXES */
document.querySelectorAll('.card-3d').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 960) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-2px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* 4. HIGH-IMPACT 3D GALAXY-GRADE ORBITAL HELIX & STARFIELD (#webgl-stage) */
(function initOrbitalStage3D() {
  const canvas = document.getElementById('webgl-stage');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  let w = 0, h = 0, dpr = 1;
  let pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const starCount = window.innerWidth < 768 ? 70 : 140;
  const stars = Array.from({ length: starCount }, () => ({
    x: (Math.random() - 0.5) * 8,
    y: (Math.random() - 0.5) * 8,
    z: (Math.random() - 0.5) * 7,
    size: Math.random() * 1.8 + 0.6,
    tone: Math.random()
  }));

  const ringNodes = 44;
  const angles = Array.from({ length: ringNodes }, (_, i) => (i / ringNodes) * Math.PI * 2);

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = w < 768 ? 1.25 : Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('mousemove', (e) => {
    pointer.tx = (e.clientX / w - 0.5) * 1.1;
    pointer.ty = (e.clientY / h - 0.5) * 1.1;
  }, { passive: true });

  function project(x, y, z, cosY, sinY, cosX, sinX, scale) {
    const x1 = x * cosY - z * sinY;
    const z1 = z * cosY + x * sinY;
    const y2 = y * cosX - z1 * sinX;
    const z2 = z1 * cosX + y * sinX;
    const depth = 4.8 / (6.8 + z2);
    return {
      px: w * 0.5 + x1 * scale * depth,
      py: h * 0.48 + y2 * scale * depth,
      depth
    };
  }

  let t = 0;
  function animate() {
    if (!document.hidden) {
      t += 0.008;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const scrollShift = Math.min(1.6, window.scrollY / (h * 1.1));
      const rotY = t + pointer.x + scrollShift * 1.4;
      const rotX = 0.34 + pointer.y + scrollShift * 0.4;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const scale = Math.min(w, h) * (w < 640 ? 0.38 : 0.31);
      const isDay = document.body.classList.contains('day-mode');

      ctx.clearRect(0, 0, w, h);

      // Multi-stop Atmospheric Glow
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.46, 8, w * 0.5, h * 0.46, scale * 1.7);
      grad.addColorStop(0, isDay ? 'rgba(255, 90, 31, 0.14)' : 'rgba(255, 90, 31, 0.18)');
      grad.addColorStop(0.55, isDay ? 'rgba(16, 185, 129, 0.07)' : 'rgba(16, 185, 129, 0.1)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 3D Starfield Depth
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const p = project(s.x, s.y, s.z, cosY * 0.4, sinY * 0.4, cosX * 0.4, sinX * 0.4, scale);
        ctx.beginPath();
        ctx.arc(p.px, p.py, s.size * p.depth, 0, 6.283);
        ctx.fillStyle = s.tone > 0.65
          ? `rgba(255, 90, 31, ${0.6 * p.depth})`
          : s.tone > 0.3
            ? `rgba(16, 185, 129, ${0.55 * p.depth})`
            : `rgba(248, 250, 252, ${0.45 * p.depth})`;
        ctx.fill();
      }

      // Orbital Ring 1 (Signal Orange)
      ctx.beginPath();
      for (let i = 0; i <= ringNodes; i++) {
        const a = angles[i % ringNodes];
        const p = project(Math.cos(a) * 1.75, Math.sin(a) * 0.5, Math.sin(a) * 1.75, cosY, sinY, cosX, sinX, scale);
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = isDay ? 'rgba(234, 88, 12, 0.32)' : 'rgba(255, 90, 31, 0.44)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Orbital Ring 2 (Verified Emerald Counter-Orbit)
      ctx.beginPath();
      for (let i = 0; i <= ringNodes; i++) {
        const a = angles[i % ringNodes];
        const p = project(Math.sin(a) * 1.5, Math.cos(a) * 1.5, Math.cos(a) * 0.6, -cosY, sinY, cosX, -sinX, scale);
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = isDay ? 'rgba(5, 150, 105, 0.28)' : 'rgba(16, 185, 129, 0.4)';
      ctx.lineWidth = 1.35;
      ctx.stroke();
    }
    requestAnimationFrame(animate);
  }

  resize();
  animate();
})();


/* 5. ORBITAL RING 3D CAROUSEL (Desktop + Mobile Swipe) */
(function initOrbitalRing() {
  const cards = Array.from(document.querySelectorAll('.ring-card'));
  const prevBtn = document.getElementById('ringPrev');
  const nextBtn = document.getElementById('ringNext');
  const indicator = document.getElementById('ringIndicator');
  let current = 0;

  function updateRing() {
    const total = cards.length;
    const prevIdx = (current - 1 + total) % total;
    const nextIdx = (current + 1) % total;

    cards.forEach((card, idx) => {
      card.classList.remove('active', 'prev', 'next');
      if (idx === current) card.classList.add('active');
      else if (idx === prevIdx) card.classList.add('prev');
      else if (idx === nextIdx) card.classList.add('next');
    });

    indicator.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  prevBtn.addEventListener('click', () => {
    current = (current - 1 + cards.length) % cards.length;
    updateRing();
  });

  nextBtn.addEventListener('click', () => {
    current = (current + 1) % cards.length;
    updateRing();
  });

  let touchStartX = 0;
  const wrap = document.getElementById('ringWrap');
  wrap.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  wrap.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 40) {
      current = delta < 0
        ? (current + 1) % cards.length
        : (current - 1 + cards.length) % cards.length;
      updateRing();
    }
  }, { passive: true });

  updateRing();
})();

/* 6. LIVE WIDGET STUDIO WITH INSTANT VISUAL FEEDBACK */
let widgetConfig = {
  theme: 'obsidian',
  layout: 'grid',
  reviews: [
    {
      author: 'Priya Sharma',
      role: 'Verified Patient',
      metric: 'Visible Results in 4 Wks',
      quote: 'Transparent pricing and zero waiting time. Easily the cleanest clinic experience I have had.'
    },
    {
      author: 'Aditya Verma',
      role: 'Verified Client',
      metric: '5.0 ★ Verified Vouch',
      quote: 'Booked via WhatsApp in 30 seconds and got amazing results. Highly recommended!'
    }
  ]
};

function flashPreviewUpdate(msg) {
  const badge = document.getElementById('studioStatusBadge');
  const preview = document.getElementById('previewBrowserCard');
  if (badge) {
    badge.textContent = msg;
    setTimeout(() => { badge.textContent = 'LIVE'; }, 1400);
  }
  if (preview && window.innerWidth < 960) {
    preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function setStudioTheme(theme) {
  widgetConfig.theme = theme;
  ['obsidian', 'light', 'signal'].forEach(t => {
    document.getElementById(`th-${t}`).classList.toggle('active', t === theme);
  });
  renderWidgetStudio(true);
}

function setStudioLayout(layout) {
  widgetConfig.layout = layout;
  ['grid', 'carousel', 'case'].forEach(l => {
    document.getElementById(`ly-${l}`).classList.toggle('active', l === layout);
  });
  renderWidgetStudio(true);
}

function addLiveReview() {
  const author = document.getElementById('newAuthor').value.trim();
  const metric = document.getElementById('newMetric').value.trim() || '+3.0x ROI';
  const quote = document.getElementById('newQuote').value.trim();
  if (!author || !quote) {
    flashPreviewUpdate('ENTER NAME & QUOTE');
    return;
  }

  widgetConfig.reviews.unshift({
    author,
    role: 'Verified Client',
    metric,
    quote
  });

  document.getElementById('newAuthor').value = '';
  document.getElementById('newMetric').value = '';
  document.getElementById('newQuote').value = '';
  renderWidgetStudio(true);
}

function renderWidgetStudio(notify) {
  const biz = document.getElementById('ctrlBusiness').value.trim() || 'Your Business';
  const showVerified = document.getElementById('ctrlVerified').checked;
  const showBadge = document.getElementById('ctrlBadge').checked;
  const slug = biz.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'demo';

  document.getElementById('previewDomain').textContent = `vouchsky.sequencesky.com/v/${slug}`;

  const canvas = document.getElementById('previewCanvas');
  let bg = '#08090C', cardBg = '#11131A', border = 'rgba(255,255,255,0.1)', fg = '#F8FAFC', sub = '#94A3B8';

  if (widgetConfig.theme === 'light') {
    bg = '#F8FAFC'; cardBg = '#FFFFFF'; border = 'rgba(15,23,42,0.12)'; fg = '#0B0F19'; sub = '#475569';
  } else if (widgetConfig.theme === 'signal') {
    bg = '#160D0A'; cardBg = '#22140F'; border = 'rgba(255,90,31,0.34)'; fg = '#FFF7ED'; sub = '#FED7AA';
  }

  canvas.style.background = bg;
  canvas.style.color = fg;

  let cardsHtml = '';
  if (widgetConfig.layout === 'case') {
    const top = widgetConfig.reviews[0];
    cardsHtml = `
      <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding-bottom:12px;border-bottom:1px solid ${border};">
          <div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#FF5A1F;">VERIFIED CASE STUDY</div>
            <div style="font-weight:700;font-size:16px;margin-top:2px;">${top.author}</div>
          </div>
          <span style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:#FF5A1F;background:rgba(255,90,31,0.14);border:1px solid rgba(255,90,31,0.35);padding:5px 10px;border-radius:8px;">
            ${top.metric}
          </span>
        </div>
        <p style="margin-top:12px;font-size:14px;line-height:1.6;">“${top.quote}”</p>
        <div style="margin-top:12px;display:flex;justify-content:space-between;font-size:11px;color:${sub};">
          <span style="color:#F59E0B;">★★★★★ 5.0</span>
          ${showVerified ? '<span style="color:#10B981;font-family:\'JetBrains Mono\',monospace;">✓ Token Verified</span>' : ''}
        </div>
      </div>
    `;
  } else if (widgetConfig.layout === 'carousel') {
    cardsHtml = `<div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory;">` +
      widgetConfig.reviews.map(r => `
        <div style="min-width:240px;flex:1;scroll-snap-align:start;background:${cardBg};border:1px solid ${border};border-radius:14px;padding:15px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
            <span style="color:#F59E0B;font-size:12px;">★★★★★</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#FF5A1F;background:rgba(255,90,31,0.14);padding:2px 7px;border-radius:6px;">${r.metric}</span>
          </div>
          <p style="font-size:12.5px;line-height:1.55;">“${r.quote}”</p>
          <div style="margin-top:10px;padding-top:9px;border-top:1px solid ${border};font-size:12px;font-weight:700;">
            ${r.author} ${showVerified ? '<span style="color:#10B981;">✓</span>' : ''}
          </div>
        </div>
      `).join('') +
    `</div>`;
  } else {
    cardsHtml = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;">` +
      widgetConfig.reviews.slice(0, 4).map(r => `
        <div style="background:${cardBg};border:1px solid ${border};border-radius:14px;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <span style="color:#F59E0B;font-size:12px;">★★★★★</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#FF5A1F;background:rgba(255,90,31,0.14);padding:2px 7px;border-radius:6px;">${r.metric}</span>
          </div>
          <p style="font-size:12.5px;line-height:1.55;">“${r.quote}”</p>
          <div style="margin-top:10px;padding-top:9px;border-top:1px solid ${border};">
            <div style="font-size:12px;font-weight:700;">
              ${r.author} ${showVerified ? '<span style="color:#10B981;">✓</span>' : ''}
            </div>
            <div style="font-size:10.5px;color:${sub};">${r.role}</div>
          </div>
        </div>
      `).join('') +
    `</div>`;
  }

  const badgeHtml = showBadge
    ? `<div style="margin-top:14px;text-align:center;">
        <span style="display:inline-flex;align-items:center;gap:6px;font-family:'JetBrains Mono',monospace;font-size:10.5px;color:${sub};border:1px solid ${border};padding:4px 12px;border-radius:999px;">
          <span style="width:6px;height:6px;border-radius:50%;background:#10B981;"></span>
          Verified Proof by <strong style="color:${fg};">VouchSky®</strong>
        </span>
      </div>`
    : '';

  canvas.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;">
      <div>
        <div style="font-weight:800;font-size:15px;">${biz}</div>
        <div style="font-size:11.5px;color:${sub};">4.98 ★ Verified Client Score</div>
      </div>
      <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#10B981;background:rgba(16,185,129,0.14);padding:4px 9px;border-radius:7px;">VERIFIED</span>
    </div>
    ${cardsHtml}
    ${badgeHtml}
  `;

  document.getElementById('embedSnippet').textContent =
    `<script src="https://vouchsky.sequencesky.com/w/embed.js" data-slug="${slug}" data-theme="${widgetConfig.theme}" data-layout="${widgetConfig.layout}" async><\/script>`;

  if (notify) flashPreviewUpdate('UPDATED ✓');
}

function copySnippet() {
  /* PASTE THESE 5 LINES RIGHT BEFORE embedSnippet */
  const collectUrl = `${window.location.origin}${window.location.pathname.replace(/index\.html$/, '')}collect.html?biz=${encodeURIComponent(biz)}`;
  const collectOut = document.getElementById('collectLinkOutput');
  const openBtn = document.getElementById('openCollectBtn');
  if (collectOut) collectOut.textContent = collectUrl;
  if (openBtn) openBtn.href = collectUrl;

  document.getElementById('embedSnippet').textContent =
    `<script src="https://vouchsky.sequencesky.com/w/embed.js" data-slug="${slug}" data-theme="${widgetConfig.theme}" data-layout="${widgetConfig.layout}" async><\/script>`;

  if (notify) flashPreviewUpdate('UPDATED ✓');
}

function copySnippet() {
  const code = document.getElementById('embedSnippet').textContent;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = 'Copied ✓';
    setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 1800);
  });
}

/* PASTE THIS FUNCTION RIGHT AFTER copySnippet() */
function copyCollectLink() {
  const url = document.getElementById('collectLinkOutput').textContent;
  navigator.clipboard.writeText(url).then(() => {
    const btn = document.getElementById('copyCollectBtn');
    btn.textContent = 'Copied ✓';
    setTimeout(() => { btn.textContent = 'Copy Link'; }, 1800);
  });
}

  
  const code = document.getElementById('embedSnippet').textContent;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = 'Copied ✓';
    setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 1800);
  });
}

/* 7. CLAIM MODAL CONTROLS */
function openClaimModal(plan) {
  document.getElementById('modalPlanTag').textContent = plan.toUpperCase();
  document.getElementById('modalFormBody').style.display = 'block';
  document.getElementById('modalSuccessBody').style.display = 'none';
  document.getElementById('claimModal').classList.add('open');
}

function closeClaimModal() {
  document.getElementById('claimModal').classList.remove('open');
}

function submitClaimForm(e) {
  e.preventDefault();
  const bizInput = e.target.querySelector('input[type="text"]');
  const bizName = bizInput ? bizInput.value.trim() : 'Your Business';
  document.getElementById('ctrlBusiness').value = bizName;
  renderWidgetStudio(true);
  document.getElementById('modalFormBody').style.display = 'none';
  document.getElementById('modalSuccessBody').style.display = 'block';
}

renderWidgetStudio(false);

