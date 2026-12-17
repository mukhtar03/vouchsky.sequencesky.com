(function () {
  const currentScript = document.currentScript || (function () {
    const scripts = document.getElementsByTagName('script');
    return scripts[scripts.length - 1];
  })();

  if (!currentScript) return;
  const SUPABASE_URL = 'https://caudkmdabkisfonlxqdc.supabase.co/rest/v1/';
  const SUPABASE_KEY = 'sb_publishable_pmmRB8bO-Pwu3pBRXRD6dg_Rcjqt2d5';
  
  const slug = (currentScript.getAttribute('data-slug') || 'vouchsky-demo').trim();
  const theme = (currentScript.getAttribute('data-theme') || 'obsidian').toLowerCase();
  const layout = (currentScript.getAttribute('data-layout') || 'grid').toLowerCase();
  const hideBadge = currentScript.getAttribute('data-badge') === 'false';

  const brandTitle = slug
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());

  const homeUrl = currentScript.src
    ? currentScript.src.replace(/embed\.js(\?.*)?$/, '')
    : 'https://vouchsky.sequencesky.com/';

  const palettes = {
    obsidian: {
      bg: '#08090C',
      card: '#11131A',
      border: 'rgba(255, 255, 255, 0.11)',
      text: '#F8FAFC',
      muted: '#94A3B8',
      accent: '#FF5A1F',
      accentBg: 'rgba(255, 90, 31, 0.14)',
      emerald: '#10B981',
      emeraldBg: 'rgba(16, 185, 129, 0.14)'
    },
    light: {
      bg: '#F8FAFC',
      card: '#FFFFFF',
      border: 'rgba(15, 23, 42, 0.12)',
      text: '#0B0F19',
      muted: '#475569',
      accent: '#EA580C',
      accentBg: 'rgba(234, 88, 12, 0.1)',
      emerald: '#059669',
      emeraldBg: 'rgba(5, 150, 105, 0.12)'
    },
    signal: {
      bg: '#160D0A',
      card: '#22140F',
      border: 'rgba(255, 90, 31, 0.34)',
      text: '#FFF7ED',
      muted: '#FED7AA',
      accent: '#FF5A1F',
      accentBg: 'rgba(255, 90, 31, 0.18)',
      emerald: '#34D399',
      emeraldBg: 'rgba(52, 211, 153, 0.16)'
    }
  };

  const p = palettes[theme] || palettes.obsidian;

  const reviews = [
    {
      author: 'Priya Sharma',
      role: 'Verified Client',
      metric: 'Visible Results in 4 Wks',
      quote: 'Transparent process, zero waiting time, and measurable results right from week one.'
    },
    {
      author: 'Aditya Verma',
      role: 'Verified Buyer',
      metric: '5.0 ★ Verified Vouch',
      quote: 'Smooth onboarding and crystal-clear communication throughout. Easily the best team we have worked with.'
    },
    {
      author: 'Sneha Kulkarni',
      role: 'Founder',
      metric: '+3.1x Conversion Lift',
      quote: 'Everything delivered ahead of schedule with immediate ROI. Recommend them without hesitation.'
    }
  ];
  fetch(`${SUPABASE_URL}/rest/v1/reviews?slug=eq.${encodeURIComponent(slug)}&approved=eq.true&order=created_at.desc&limit=12`, {
    headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` }
  })
    .then((r) => (r.ok ? r.json() : []))
    .then((rows) => {
      if (Array.isArray(rows) && rows.length > 0) {
        const liveReviews = rows.map((row) => ({
          author: row.author,
          role: 'Verified Client',
          metric: row.metric || `${row.rating}.0 ★ Verified`,
          quote: row.quote
        }));
        const cards = shadow.querySelectorAll('.vs-card');
        liveReviews.forEach((rev, i) => {
          if (cards[i]) {
            const q = cards[i].querySelector('.vs-quote');
            const a = cards[i].querySelector('.vs-author');
            const m = cards[i].querySelector('.vs-metric');
            if (q) q.textContent = `“${rev.quote}”`;
            if (a) a.textContent = rev.author;
            if (m) m.textContent = rev.metric;
          }
        });
      }
    })
    .catch(() => {});

  const host = document.createElement('div');
  host.className = 'vouchsky-widget-host';
  currentScript.parentNode.insertBefore(host, currentScript);

  const shadow = host.attachShadow({ mode: 'open' });

  const styles = `
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      margin: 16px 0;
    }
    *, *::before, *::after {
      box-sizing: border-box;
    }
    .vs-shell {
      background: ${p.bg};
      color: ${p.text};
      border: 1px solid ${p.border};
      border-radius: 20px;
      padding: 20px;
      box-shadow: 0 20px 44px -18px rgba(0, 0, 0, 0.45);
    }
    .vs-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }
    .vs-title {
      font-size: 16px;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .vs-sub {
      font-size: 12px;
      color: ${p.muted};
      margin-top: 2px;
    }
    .vs-status {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: ${p.emerald};
      background: ${p.emeraldBg};
      padding: 4px 10px;
      border-radius: 8px;
    }


    .vs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 14px;
    }
    .vs-carousel {
      display: flex;
      gap: 14px;
      overflow-x: auto;
      padding-bottom: 6px;
      scroll-snap-type: x mandatory;
    }
    .vs-carousel .vs-card {
      min-width: 255px;
      flex: 1;
      scroll-snap-align: start;
    }
    .vs-card {
      background: ${p.card};
      border: 1px solid ${p.border};
      border-radius: 15px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 180ms ease, border-color 180ms ease;
    }
    .vs-card:hover {
      transform: translateY(-2px);
      border-color: ${p.accent};
    }
    .vs-card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 10px;
    }
    .vs-stars {
      color: #F59E0B;
      font-size: 13px;
      letter-spacing: 1px;
    }
    .vs-metric {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px;
      font-weight: 700;
      color: ${p.accent};
      background: ${p.accentBg};
      padding: 3px 8px;
      border-radius: 6px;
    }
    .vs-quote {
      font-size: 13.5px;
      line-height: 1.58;
      margin: 0;
      color: ${p.text};
    }
    .vs-foot {
      margin-top: 12px;
      padding-top: 10px;
      border-top: 1px solid ${p.border};
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .vs-author {
      font-size: 12.5px;
      font-weight: 700;
    }
    .vs-role {
      font-size: 11px;
      color: ${p.muted};
    }
    .vs-check {
      color: ${p.emerald};
      font-weight: 700;
    }
    .vs-badge-wrap {
      margin-top: 16px;
      text-align: center;
    }
    .vs-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      color: ${p.muted};
      text-decoration: none;
      border: 1px solid ${p.border};
      padding: 5px 12px;
      border-radius: 999px;
      transition: border-color 150ms ease, color 150ms ease;
    }
    .vs-badge:hover {
      border-color: ${p.accent};
      color: ${p.text};
    }
    .vs-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: ${p.emerald};
    }
  `;

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  let bodyHtml = '';
  if (layout === 'case') {
    const top = reviews[0];
    bodyHtml = `
      <div class="vs-card" style="padding:20px;">
        <div class="vs-card-head" style="padding-bottom:12px;border-bottom:1px solid ${p.border};">
          <div>
            <div style="font-family:ui-monospace,monospace;font-size:10.5px;color:${p.accent};font-weight:700;">VERIFIED CASE STUDY</div>
            <div style="font-size:16px;font-weight:800;margin-top:2px;">${escapeHtml(top.author)}</div>
          </div>
          <span class="vs-metric">${escapeHtml(top.metric)}</span>
        </div>
        <p class="vs-quote" style="font-size:14.5px;margin-top:12px;">“${escapeHtml(top.quote)}”</p>
        <div class="vs-foot">
          <span class="vs-stars">★★★★★ 5.0</span>
          <span class="vs-check" style="font-family:ui-monospace,monospace;font-size:11px;">✓ Token Verified</span>
        </div>
      </div>
    `;
  } else {
    const containerClass = layout === 'carousel' ? 'vs-carousel' : 'vs-grid';
    bodyHtml = `<div class="${containerClass}">` +
      reviews.map((r) => `
        <div class="vs-card">
          <div>
            <div class="vs-card-head">
              <span class="vs-stars">★★★★★</span>
              <span class="vs-metric">${escapeHtml(r.metric)}</span>
            </div>
            <p class="vs-quote">“${escapeHtml(r.quote)}”</p>
          </div>
          <div class="vs-foot">
            <div>
              <div class="vs-author">${escapeHtml(r.author)} <span class="vs-check">✓</span></div>
              <div class="vs-role">${escapeHtml(r.role)}</div>
            </div>
          </div>
        </div>
      `).join('') +
    `</div>`;
  }

  const badgeHtml = hideBadge ? '' : `
    <div class="vs-badge-wrap">
      <a class="vs-badge" href="${escapeHtml(homeUrl)}" target="_blank" rel="noopener">
        <span class="vs-dot"></span>
        Verified Proof by <strong style="color:${p.text};">VouchSky®</strong>
      </a>
    </div>
  `;

  shadow.innerHTML = `
    <style>${styles}</style>
    <div class="vs-shell">
      <div class="vs-top">
        <div>
          <div class="vs-title">${escapeHtml(brandTitle)}</div>
          <div class="vs-sub">4.98 ★ Verified Client Score</div>
        </div>
        <span class="vs-status">✓ VERIFIED</span>
      </div>
      ${bodyHtml}
      ${badgeHtml}
    </div>
  `;
})();
