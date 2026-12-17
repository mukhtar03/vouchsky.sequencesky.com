/* Theme & Mobile Drawer */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('day-mode');
  themeToggle.textContent = document.body.classList.contains('day-mode') ? '☾' : '☀';
  renderStudio();
});
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
menuToggle.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
function closeDrawer() { mobileDrawer.classList.remove('open'); }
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

/* Live VouchSky® Studio */
let sTheme = 'carbon', sLayout = 'grid';
const sampleReviews = [
  { author: 'Dr. Priya Nair', metric: '+3.1x Bookings', quote: 'Patients scan the QR and leave verified proof in 20 seconds.' },
  { author: 'Rohan Malhotra', metric: '5.0 ★ Verified', quote: 'Cleanest review wall we have embedded—loads instantaneously.' }
];
function setStudioTheme(t) {
  sTheme = t;
  ['carbon', 'pearl', 'indigo'].forEach(k => document.getElementById(`th-${k}`).classList.toggle('active', k === t));
  renderStudio();
}
function setStudioLayout(l) {
  sLayout = l;
  ['grid', 'carousel', 'case'].forEach(k => document.getElementById(`ly-${k}`).classList.toggle('active', k === l));
  renderStudio();
}
function renderStudio() {
  const biz = document.getElementById('ctrlBusiness').value.trim() || 'Your Business';
  const slug = biz.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'demo';
  const baseDir = `${window.location.origin}${window.location.pathname.replace(/index\.html$/, '')}`;
  const collectUrl = `${baseDir}collect.html?biz=${encodeURIComponent(biz)}`;

  document.getElementById('previewUrl').textContent = `vouchsky.sequencesky.com/v/${slug}`;
  document.getElementById('collectLinkOut').textContent = collectUrl;
  document.getElementById('openCollectBtn').href = collectUrl;
  document.getElementById('embedSnippetOut').textContent =
    `<script src="${baseDir}embed.js" data-slug="${slug}" data-theme="${sTheme === 'pearl' ? 'light' : 'obsidian'}" data-layout="${sLayout}" async><\/script>`;

  const box = document.getElementById('studioPreview');
  const bg = sTheme === 'pearl' ? '#F8FAFC' : sTheme === 'indigo' ? '#12152E' : '#06070B';
  const card = sTheme === 'pearl' ? '#FFFFFF' : sTheme === 'indigo' ? '#1B2044' : '#0D111A';
  const fg = sTheme === 'pearl' ? '#0B1020' : '#F8FAFC';
  const bd = sTheme === 'pearl' ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.1)';

  box.style.background = bg;
  box.style.color = fg;
  const list = sLayout === 'case' ? [sampleReviews[0]] : sampleReviews;
  const wrapStyle = sLayout === 'carousel' ? 'display:flex;gap:12px;overflow-x:auto;' : 'display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;';

  box.innerHTML = `<div style="${wrapStyle}">` + list.map(r => `
    <div style="min-width:210px;background:${card};border:1px solid ${bd};border-radius:14px;padding:14px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:11px;">
        <span style="color:#F59E0B;">★★★★★</span>
        <span style="color:#22D3EE;font-family:'JetBrains Mono',monospace;">${r.metric}</span>
      </div>
      <p style="font-size:12.5px;line-height:1.5;">“${r.quote}”</p>
      <div style="margin-top:10px;font-size:12px;font-weight:700;">${r.author} <span style="color:#10B981;">✓</span></div>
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
  const biz = e.target.querySelector('input').value.trim();
  if (biz) { document.getElementById('ctrlBusiness').value = biz; renderStudio(); }
  document.getElementById('modalForm').style.display = 'none';
  document.getElementById('modalDone').style.display = 'block';
}

/* 3D Interactive Indigo + Cyan Neural Stage */
(function initStage() {
  const c = document.getElementById('os-stage'), ctx = c.getContext('2d');
  let w = 0, h = 0, t = 0;
  const pts = Array.from({ length: 65 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), vx: (Math.random() - 0.5) * 0.0005, vy: (Math.random() - 0.5) * 0.0005 }));
  function resize() { w = c.width = window.innerWidth; h = c.height = window.innerHeight; }
  window.addEventListener('resize', resize, { passive: true });
  resize();
  function draw() {
    if (!document.hidden) {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w * 0.5, h * 0.28, 10, w * 0.5, h * 0.28, Math.max(w, h) * 0.55);
      g.addColorStop(0, 'rgba(99,102,241,0.16)');
      g.addColorStop(0.5, 'rgba(34,211,238,0.06)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      pts.forEach((p, i) => {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        const px = p.x * w, py = p.y * h;
        ctx.beginPath();
        ctx.arc(px, py, 1.4 + p.z * 1.4, 0, 6.283);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(99,102,241,0.55)' : 'rgba(34,211,238,0.5)';
        ctx.fill();
      });
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

renderStudio();
