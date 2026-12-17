/* Theme & 3D Mobile Drawer */
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('day-mode');
    themeToggle.textContent = document.body.classList.contains('day-mode') ? '☾' : '☀';
    renderStudio();
  });
}
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
}
function closeDrawer() { if (mobileDrawer) mobileDrawer.classList.remove('open'); }
function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* Switch Between the 6 Interconnected Dashboards */
function switchModule(name) {
  if (name === 'overview') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.module-panel').forEach(p => p.classList.toggle('active', p.id === `mod-${name}`));
}

/* Live VouchSky® Studio — Zero Clipping on Mobile & Instant Feedback */
let sTheme = 'carbon', sLayout = 'grid';
const sampleReviews = [
  { author: 'Dr. Priya Nair', metric: '+3.1x Bookings', quote: 'Patients scan the QR and leave verified proof in 20 seconds.' },
  { author: 'Rohan Malhotra', metric: '5.0 ★ Verified', quote: 'Cleanest review wall we have embedded—loads instantaneously.' }
];

function addLiveReview() {
  const author = (document.getElementById('newAuthor')?.value || '').trim();
  const metric = (document.getElementById('newMetric')?.value || '').trim() || '+3.0x ROI';
  const quote = (document.getElementById('newQuote')?.value || '').trim();
  if (!author || !quote) return;
  sampleReviews.unshift({ author, metric, quote });
  document.getElementById('newAuthor').value = '';
  document.getElementById('newMetric').value = '';
  document.getElementById('newQuote').value = '';
  renderStudio();
}

function setStudioTheme(t) {
  sTheme = t;
  ['carbon', 'pearl', 'indigo'].forEach(k => {
    const el = document.getElementById(`th-${k}`);
    if (el) el.classList.toggle('active', k === t);
  });
  renderStudio();
}
function setStudioLayout(l) {
  sLayout = l;
  ['grid', 'carousel', 'case'].forEach(k => {
    const el = document.getElementById(`ly-${k}`);
    if (el) el.classList.toggle('active', k === l);
  });
  renderStudio();
}
function renderStudio() {
  const bizInput = document.getElementById('ctrlBusiness');
  const biz = bizInput ? (bizInput.value.trim() || 'Your Business') : 'Your Business';
  const slug = biz.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'demo';
  const baseDir = `${window.location.origin}${window.location.pathname.replace(/index\.html$/, '')}`;
  const collectUrl = `${baseDir}collect.html?biz=${encodeURIComponent(biz)}`;

  const previewUrl = document.getElementById('previewUrl');
  const collectOut = document.getElementById('collectLinkOut');
  const openBtn = document.getElementById('openCollectBtn');
  const embedOut = document.getElementById('embedSnippetOut');
  if (previewUrl) previewUrl.textContent = `vouchsky.sequencesky.com/v/${slug}`;
  if (collectOut) collectOut.textContent = collectUrl;
  if (openBtn) openBtn.href = collectUrl;
  if (embedOut) {
    embedOut.textContent = `<script src="${baseDir}embed.js" data-slug="${slug}" data-theme="${sTheme === 'pearl' ? 'light' : 'obsidian'}" data-layout="${sLayout}" async><\/script>`;
  }

  const box = document.getElementById('studioPreview');
  if (!box) return;
  const bg = sTheme === 'pearl' ? '#F8FAFC' : sTheme === 'indigo' ? '#0D1528' : '#040507';
  const card = sTheme === 'pearl' ? '#FFFFFF' : sTheme === 'indigo' ? '#14203C' : '#0D111A';
  const fg = sTheme === 'pearl' ? '#0A0D14' : '#F3F0EA';
  const bd = sTheme === 'pearl' ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.1)';

  box.style.background = bg;
  box.style.color = fg;
  const list = sLayout === 'case' ? [sampleReviews[0]] : sampleReviews;
  const wrapStyle = sLayout === 'carousel'
    ? 'display:flex;gap:10px;overflow-x:auto;padding-bottom:4px;scroll-snap-type:x mandatory;'
    : 'display:grid;grid-template-columns:1fr;gap:10px;';

  box.innerHTML = `<div style="${wrapStyle}">` + list.map(r => `
    <div style="${sLayout === 'carousel' ? 'min-width:85%;scroll-snap-align:start;' : 'width:100%;'}background:${card};border:1px solid ${bd};border-radius:14px;padding:13px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;font-size:11px;">
        <span style="color:#F59E0B;">★★★★★</span>
        <span style="color:#60A5FA;font-family:'JetBrains Mono',monospace;">${r.metric}</span>
      </div>
      <p style="font-size:12.5px;line-height:1.5;word-break:break-word;">“${r.quote}”</p>
      <div style="margin-top:8px;font-size:12px;font-weight:700;">${r.author} <span style="color:#10B981;">✓</span></div>
    </div>
  `).join('') + `</div>`;
}
function copyText(elId, btnId, label) {
  navigator.clipboard.writeText(document.getElementById(elId).textContent).then(() => {
    const b = document.getElementById(btnId);
    b.textContent = 'Copied ✓';
    setTimeout(() => { b.textContent = label; }, 1600);
  });
}

/* Reputation Reply Drafter */
function draftReputationReply() {
  const txt = document.getElementById('repInput').value.toLowerCase();
  const isNeg = /wait|slow|bad|late|rude|delay/.test(txt);
  document.getElementById('repSentiment').textContent = isNeg ? 'Sentiment: Friction Detected (Empathetic SEO Reply Ready)' : 'Sentiment: Positive (Boost & Thank-You Reply Ready)';
  document.getElementById('repReplyOut').textContent = isNeg
    ? '“Thank you for your honest feedback! We are glad parts of your visit went well, and we apologize for the delay. Our team is actively streamlining scheduling so your next experience is seamless.”'
    : '“Thank you so much for the kind review! We are thrilled you had a great experience and look forward to welcoming you back soon.”';
}

/* AI Proof-Closer Demo Chat */
function askDemoBot(q) {
  const feed = document.getElementById('chatFeed');
  feed.innerHTML += `<div class="chat-msg user">${q}</div>`;
  const reply = q.includes('pain')
    ? 'Most clients describe it as completely comfortable. Verified client Priya N. wrote: “Zero downtime and smooth experience from start to finish.” Want a WhatsApp slot?'
    : q.includes('fast')
      ? 'Many clients report visible improvements within 2–4 weeks. Verified review: “+3.1x faster results than we expected.”'
      : 'Yes! Drop your WhatsApp number inside your workspace and our Agent sends an instant booking confirmation.';
  setTimeout(() => {
    feed.innerHTML += `<div class="chat-msg bot">${reply}</div>`;
    feed.scrollTop = feed.scrollHeight;
  }, 220);
}

/* UGC Hook Studio */
function generateUgcHooks() {
  const prod = document.getElementById('ugcProduct').value.trim() || 'your service';
  const res = document.getElementById('ugcResult').value.trim() || 'faster verified results';
  document.getElementById('ugcOutput').innerHTML = `
    <div class="hook-card"><strong>Hook 1 (Problem):</strong> “Stop wasting budget on slow alternatives—here's how ${prod} delivered ${res}.”</div>
    <div class="hook-card"><strong>Hook 2 (Social Proof):</strong> “We put ${prod} to the test. Watch this real client's 5-star VouchSky® reaction...”</div>
    <div class="hook-card"><strong>Hook 3 (Direct CTA):</strong> “Want ${res}? Tap below to see verified proof and claim your slot today.”</div>
  `;
}

/* 1-Click Agent Toggle */
function toggleAgent(btn) { 
  const active = btn.classList.toggle('btn-primary');
  btn.classList.toggle('btn-secondary', !active);
  btn.textContent = active ? 'Agent Active ✓' : 'Activate Agent';
}

/* Modal Controls */
function openClaimModal(plan) {
  document.getElementById('modalPlan').textContent = plan.toUpperCase();
  document.getElementById('modalForm').style.display = 'block';
  document.getElementById('modalDone').style.display = 'none';
  document.getElementById('claimModal').classList.add('open');
}
function closeClaimModal() { document.getElementById('claimModal').classList.remove('open'); }
function submitClaim(e) {
  e.preventDefault();

  const bizInput = document.getElementById('claimBizName');
  const contactInput = document.getElementById('claimContact');
  const planEl = document.getElementById('modalPlan');

  const business_name = bizInput ? bizInput.value.trim() : '';
  const contact = contactInput ? contactInput.value.trim() : '';
  const plan = planEl ? planEl.textContent.trim() : 'STARTER FREE ($0)';

  const isEmail = contact.includes('@');

  fetch('https://caudkmdabkisfonlxqdc.supabase.co/rest/v1/leads', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
            'apikey': 'sb_publishable_pmmRB8bO-Pwu3pBRXRd6dg_Rcjqt2d5',
      'Authorization': 'Bearer sb_publishable_pmmRB8bO-Pwu3pBRXRd6dg_Rcjqt2d5',
      
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify({
      business_name: business_name,
      email: isEmail ? contact : 'whatsapp-lead@sequencesky.com',
      phone: isEmail ? null : contact,
      source: 'claim-modal (' + plan + ')'
    })
  }).then(async res => {
    if (!res.ok) {
      const err = await res.text();
      alert('Lead save error (' + res.status + '): ' + err);
    }
  }).catch(err => {
    alert('Network error: ' + err.message);
  });

  document.getElementById('modalForm').style.display = 'none';
  document.getElementById('modalDone').style.display = 'block';
}


/* FIX #1: HIGH-END 3D CONNECTED ECOSYSTEM SPHERE (Reviews -> AI Chat -> Automation) */
(function initEcosystem3D() {
  const c = document.getElementById('os-stage');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w = 0, h = 0, dpr = 1, t = 0, mx = 0, my = 0;

  const nodes = Array.from({ length: 42 }, (_, i) => {
    const phi = Math.acos(1 - 2 * (i + 0.5) / 42);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    return {
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta),
      verified: i % 4 === 0
    };
  });

  function resize() {
    w = window.innerWidth; h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('mousemove', (e) => { mx = (e.clientX / w - 0.5) * 0.6; my = (e.clientY / h - 0.5) * 0.6; }, { passive: true });
  resize();

  function draw() {
    if (!document.hidden) {
      t += 0.0045;
      const scrollRot = Math.min(1.5, window.scrollY / (h * 1.4));
      const ry = t + mx + scrollRot;
      const rx = 0.25 + my;
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const R = Math.min(w, h) * (w < 640 ? 0.38 : 0.32);

      ctx.clearRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w * 0.5, h * 0.38, 12, w * 0.5, h * 0.38, R * 1.7);
      glow.addColorStop(0, 'rgba(59, 130, 246, 0.16)');
      glow.addColorStop(0.55, 'rgba(16, 185, 129, 0.06)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const proj = nodes.map(n => {
        const x1 = n.x * cy - n.z * sy;
        const z1 = n.z * cy + n.x * sy;
        const y2 = n.y * cx - z1 * sx;
        const z2 = z1 * cx + n.y * sx;
        const d = 2.8 / (3.8 + z2);
        return { px: w * 0.5 + x1 * R * d, py: h * 0.42 + y2 * R * d, z: z2, d, v: n.verified };
      });

      /* Connecting Ecosystem Network Lines */
      ctx.lineWidth = 0.8;
      for (let i = 0; i < proj.length; i++) {
        for (let j = i + 1; j < proj.length; j++) {
          const dx = proj[i].px - proj[j].px, dy = proj[i].py - proj[j].py;
          const dist = dx * dx + dy * dy;
          if (dist < (w < 640 ? 6500 : 12000)) {
            ctx.beginPath();
            ctx.moveTo(proj[i].px, proj[i].py);
            ctx.lineTo(proj[j].px, proj[j].py);
            ctx.strokeStyle = `rgba(96, 165, 250, ${0.14 * (1 - dist / (w < 640 ? 6500 : 12000))})`;
            ctx.stroke();
          }
        }
      }

      /* Glowing Trust Nodes */
      proj.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.px, p.py, (p.v ? 3.2 : 1.9) * p.d, 0, 6.283);
        ctx.fillStyle = p.v ? `rgba(16, 185, 129, ${0.85 * p.d})` : `rgba(147, 197, 253, ${0.6 * p.d})`;
        ctx.fill();
      });
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

renderStudio();
