/* 1. IST CLOCK & THROTTLED SCROLL HUD */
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

let scrollTicking = false;
function handleScrollUpdate() {
  const hud = document.getElementById('scrollHud');
  const wordmark = document.getElementById('heroWordmark');
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))) : 0;
  if (hud) hud.textContent = `DEPTH ${String(pct).padStart(3, '0')}%`;
  if (wordmark && window.scrollY < window.innerHeight) {
    wordmark.style.transform = `translate3d(0, ${window.scrollY * 0.16}px, 0)`;
  }
  scrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(handleScrollUpdate);
    scrollTicking = true;
  }
}, { passive: true });
handleScrollUpdate();

/* 2. DAY / NIGHT TOGGLE & MOBILE DRAWER */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('day-mode');
  themeToggle.textContent = document.body.classList.contains('day-mode') ? '☾' : '☀';
  renderWidgetStudio();
});

const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
menuToggle.addEventListener('click', () => {
  mobileDrawer.classList.toggle('open');
});
function closeMobileDrawer() {
  mobileDrawer.classList.remove('open');
}

/* 3. OPTIMIZED 60FPS 3D TRUST PRISM (DPR=1 ON MOBILE FOR ZERO LAG) */
(function initTrustPrism3D() {
  const canvas = document.getElementById('webgl-stage');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  let w = 0, h = 0, dpr = 1;
  let pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const vertices = [
    [0, -1.65, 0], [1.25, 0, 1.25], [1.25, 0, -1.25],
    [-1.25, 0, -1.25], [-1.25, 0, 1.25], [0, 1.65, 0],
    [0, -0.75, 0], [0, 0.75, 0]
  ];

  const edges = [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [5, 1], [5, 2], [5, 3], [5, 4],
    [1, 2], [2, 3], [3, 4], [4, 1],
    [6, 1], [6, 2], [6, 3], [6, 4],
    [7, 1], [7, 2], [7, 3], [7, 4]
  ];

  const satCount = window.innerWidth < 768 ? 14 : 24;
  const satellites = Array.from({ length: satCount }, (_, i) => ({
    angle: (i / satCount) * Math.PI * 2,
    radius: 1.85 + (i % 3) * 0.45,
    yOffset: ((i % 5) - 2) * 0.35,
    speed: 0.004 + (i % 3) * 0.0015,
    isEmerald: i % 3 !== 0
  }));

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = w < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('mousemove', (e) => {
    pointer.tx = (e.clientX / w - 0.5) * 0.7;
    pointer.ty = (e.clientY / h - 0.5) * 0.7;
  }, { passive: true });

  function project([x, y, z], cosY, sinY, cosX, sinX, scale) {
    const x1 = x * cosY - z * sinY;
    const z1 = z * cosY + x * sinY;
    const y2 = y * cosX - z1 * sinX;
    const z2 = z1 * cosX + y * sinX;
    const depth = 5.2 / (7.6 + z2);
    return {
      px: w * 0.5 + x1 * scale * depth,
      py: h * 0.46 + y2 * scale * depth,
      depth
    };
  }

  let t = 0;
  function animate() {
    if (!document.hidden) {
      t += 0.007;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const scrollFactor = Math.min(1, window.scrollY / (h * 1.4));
      const rotY = t + pointer.x + scrollFactor * 1.8;
      const rotX = 0.28 + pointer.y + scrollFactor * 0.45;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const baseScale = Math.min(w, h) * (w < 640 ? 0.34 : 0.27);
      const alphaFade = Math.max(0.16, 1 - scrollFactor * 0.65);

      ctx.clearRect(0, 0, w, h);

      const isDay = document.body.classList.contains('day-mode');
      ctx.strokeStyle = isDay
        ? `rgba(5, 150, 105, ${0.26 * alphaFade})`
        : `rgba(16, 185, 129, ${0.34 * alphaFade})`;
      ctx.lineWidth = 1.15;

      const projected = vertices.map(v => project(v, cosY, sinY, cosX, sinX, baseScale));

      ctx.beginPath();
      for (let i = 0; i < edges.length; i++) {
        const pA = projected[edges[i][0]];
        const pB = projected[edges[i][1]];
        ctx.moveTo(pA.px, pA.py);
        ctx.lineTo(pB.px, pB.py);
      }
      ctx.stroke();

      ctx.fillStyle = isDay
        ? `rgba(5, 150, 105, ${0.65 * alphaFade})`
        : `rgba(52, 211, 153, ${0.8 * alphaFade})`;
      for (let i = 0; i < projected.length; i++) {
        ctx.beginPath();
        ctx.arc(projected[i].px, projected[i].py, 2.4, 0, 6.283);
        ctx.fill();
      }

      for (let i = 0; i < satellites.length; i++) {
        const s = satellites[i];
        s.angle += s.speed;
        const sp = project([Math.cos(s.angle) * s.radius, s.yOffset, Math.sin(s.angle) * s.radius], cosY, sinY, cosX, sinX, baseScale);
        ctx.beginPath();
        ctx.arc(sp.px, sp.py, 1.5 + sp.depth * 1.2, 0, 6.283);
        ctx.fillStyle = s.isEmerald
          ? `rgba(16, 185, 129, ${0.5 * sp.depth * alphaFade})`
          : `rgba(245, 158, 11, ${0.45 * sp.depth * alphaFade})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(animate);
  }

  resize();
  animate();
})();

/* 4. ORBITAL RING 3D CAROUSEL */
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
    if (Math.abs(delta) > 45) {
      current = delta < 0
        ? (current + 1) % cards.length
        : (current - 1 + cards.length) % cards.length;
      updateRing();
    }
  }, { passive: true });

  updateRing();
})();

/* 5. LIVE WIDGET STUDIO & EMBED COMPILER */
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

function setStudioTheme(theme) {
  widgetConfig.theme = theme;
  ['obsidian', 'light', 'emerald'].forEach(t => {
    document.getElementById(`th-${t}`).classList.toggle('active', t === theme);
  });
  renderWidgetStudio();
}

function setStudioLayout(layout) {
  widgetConfig.layout = layout;
  ['grid', 'case'].forEach(l => {
    document.getElementById(`ly-${l}`).classList.toggle('active', l === layout);
  });
  renderWidgetStudio();
}

function addLiveReview() {
  const author = document.getElementById('newAuthor').value.trim();
  const metric = document.getElementById('newMetric').value.trim() || '+3.0x ROI';
  const quote = document.getElementById('newQuote').value.trim();
  if (!author || !quote) return;

  widgetConfig.reviews.unshift({
    author,
    role: 'Verified Client',
    metric,
    quote
  });

  document.getElementById('newAuthor').value = '';
  document.getElementById('newMetric').value = '';
  document.getElementById('newQuote').value = '';
  renderWidgetStudio();
}

function renderWidgetStudio() {
  const biz = document.getElementById('ctrlBusiness').value.trim() || 'Your Business';
  const showVerified = document.getElementById('ctrlVerified').checked;
  const showBadge = document.getElementById('ctrlBadge').checked;
  const slug = biz.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'demo';

  document.getElementById('previewDomain').textContent = `vouchsky.sequencesky.com/v/${slug}`;

  const canvas = document.getElementById('previewCanvas');
  let bg = '#07080B', cardBg = '#0F1117', border = 'rgba(255,255,255,0.1)', fg = '#F4F6FA', sub = '#8E96AA';

  if (widgetConfig.theme === 'light') {
    bg = '#F8FAFC'; cardBg = '#FFFFFF'; border = 'rgba(15,23,42,0.12)'; fg = '#0B0F19'; sub = '#525D73';
  } else if (widgetConfig.theme === 'emerald') {
    bg = '#051913'; cardBg = '#0A261D'; border = 'rgba(16,185,129,0.28)'; fg = '#ECFDF5'; sub = '#A7F3D0';
  }

  canvas.style.background = bg;
  canvas.style.color = fg;

  let cardsHtml = '';
  if (widgetConfig.layout === 'case') {
    const top = widgetConfig.reviews[0];
    cardsHtml = `
      <div style="background:${cardBg};border:1px solid ${border};border-radius:16px;padding:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding-bottom:12px;border-bottom:1px solid ${border};">
          <div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#10B981;">VERIFIED CASE STUDY</div>
            <div style="font-weight:700;font-size:16px;margin-top:2px;">${top.author}</div>
          </div>
          <span style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:#10B981;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.35);padding:5px 10px;border-radius:8px;">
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
  } else {
    cardsHtml = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;">` +
      widgetConfig.reviews.slice(0, 4).map(r => `
        <div style="background:${cardBg};border:1px solid ${border};border-radius:14px;padding:15px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="color:#F59E0B;font-size:12px;">★★★★★</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#10B981;background:rgba(16,185,129,0.12);padding:2px 7px;border-radius:6px;">${r.metric}</span>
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
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <div>
        <div style="font-weight:800;font-size:15px;">${biz}</div>
        <div style="font-size:11.5px;color:${sub};">4.98 ★ Verified Client Score</div>
      </div>
      <span style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#10B981;background:rgba(16,185,129,0.12);padding:4px 9px;border-radius:7px;">VERIFIED</span>
    </div>
    ${cardsHtml}
    ${badgeHtml}
  `;

  document.getElementById('embedSnippet').textContent =
    `<script src="https://vouchsky.sequencesky.com/w/embed.js" data-slug="${slug}" data-theme="${widgetConfig.theme}" data-layout="${widgetConfig.layout}" async><\/script>`;
}

function copySnippet() {
  const code = document.getElementById('embedSnippet').textContent;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = 'Copied ✓';
    setTimeout(() => { btn.textContent = 'Copy Snippet'; }, 1800);
  });
}

/* 6. CLAIM MODAL & REAL WORKSPACE GENERATOR */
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
  renderWidgetStudio();
  document.getElementById('modalFormBody').style.display = 'none';
  document.getElementById('modalSuccessBody').style.display = 'block';
}

renderWidgetStudio();

