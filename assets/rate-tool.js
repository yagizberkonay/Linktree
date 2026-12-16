/* Freelance rate scale. Self-contained: needs only <section id="rate-tool"> in the page. */
(function () {
  const root = document.getElementById('rateToolRoot'); if (!root) return;
  // Reference rates (Dec 2026). Senior full-stack, positioned slightly above the market median.
  const RATE = { tr: 1400 /* TL/h */, global: 55 /* USD/h */ }, FX = 51.0; // FX: USD/TRY, update occasionally
  const S = [ // [id, hours small, medium, large, unit]
    ['landing', 16, 28, 44], ['webapp', 120, 220, 380], ['ecom', 140, 240, 400], ['mobile', 160, 280, 440],
    ['api', 40, 80, 150], ['integr', 16, 32, 64], ['auto', 12, 24, 48], ['ai', 40, 90, 170],
    ['devops', 12, 28, 60], ['improve', 8, 20, 40], ['consult', 1, 4, 8, 'h'], ['support', 10, 20, 40, 'm']
  ];
  const T = {
    tr: { title: 'Fiyat skalası', label: 'Freelance', svc: 'İş türü', size: 'Kapsam', mkt: 'Piyasa', opt: 'Ekler', s: ['Küçük', 'Orta', 'Büyük'],
      m: ['Yurt içi · TL', 'Yurt dışı · USD'], rush: 'Acil teslim +25%', design: 'UI tasarımı dahil +20%', est: 'Tahmini fiyat', hrs: 'saat', per: { h: '', m: ' / ay' },
      rate: 'Saatlik', cta: 'Bu işi konuşalım', note: 'Yalnızca freelance (bireysel) işler için geçerlidir. İndikatif fiyattır; kesin teklif kapsama göre verilir.',
      wa: (s, z, p) => `Merhaba Yağız, freelance fiyat aracında "${s}" (${z}) için ${p} görünüyor. Detayları konuşabilir miyiz?`,
      n: { landing: 'Landing page / kurumsal site', webapp: 'Web uygulaması (SaaS, panel, MVP)', ecom: 'E-ticaret (özel geliştirme)', mobile: 'Mobil uygulama (iOS + Android)', api: 'API / backend servis', integr: 'Entegrasyon (ödeme, ERP, 3. parti)', auto: 'Otomasyon / bot / veri toplama', ai: 'Yapay zeka / LLM entegrasyonu', devops: 'DevOps / bulut / CI-CD kurulumu', improve: 'Mevcut sisteme geliştirme / hata çözümü', consult: 'Teknik danışmanlık / kod inceleme', support: 'Bakım ve destek (aylık)' },
      u: { h: ['1 saat', '4 saat', '8 saat'], m: ['10 saat/ay', '20 saat/ay', '40 saat/ay'] } },
    en: { title: 'Rate scale', label: 'Freelance', svc: 'Work type', size: 'Scope', mkt: 'Market', opt: 'Add-ons', s: ['Small', 'Medium', 'Large'],
      m: ['Domestic · TL', 'International · USD'], rush: 'Rush delivery +25%', design: 'UI design included +20%', est: 'Estimated price', hrs: 'hours', per: { h: '', m: ' / month' },
      rate: 'Hourly', cta: 'Let’s talk about it', note: 'Valid for freelance (individual) work only. Indicative price; a firm quote depends on scope.',
      wa: (s, z, p) => `Hi Yağız, the freelance rate tool shows ${p} for "${s}" (${z}). Can we talk details?`,
      n: { landing: 'Landing page / company site', webapp: 'Web app (SaaS, dashboard, MVP)', ecom: 'E-commerce (custom build)', mobile: 'Mobile app (iOS + Android)', api: 'API / backend service', integr: 'Integration (payments, ERP, 3rd party)', auto: 'Automation / bot / scraping', ai: 'AI / LLM integration', devops: 'DevOps / cloud / CI-CD setup', improve: 'Feature work / bug fixing on existing system', consult: 'Technical consulting / code review', support: 'Maintenance & support (monthly)' },
      u: { h: ['1 hour', '4 hours', '8 hours'], m: ['10 h/month', '20 h/month', '40 h/month'] } }
  };
  const st = { svc: 'webapp', size: 1, mkt: 'tr', rush: false, design: false };
  const lang = () => (document.documentElement.lang || 'tr').toLowerCase().startsWith('en') ? 'en' : 'tr';
  const round = (v, tl) => { const q = tl ? (v < 10000 ? 250 : 500) : (v < 1000 ? 25 : 50); return Math.max(q, Math.round(v / q) * q); };
  const fmt = (v, tl) => tl ? new Intl.NumberFormat('tr-TR').format(v) + ' TL' : '$' + new Intl.NumberFormat('en-US').format(v);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function calc() {
    const row = S.find(r => r[0] === st.svc), unit = row[4] || '', tl = st.mkt === 'tr', rate = tl ? RATE.tr : RATE.global;
    let hours = row[1 + st.size]; const fixed = unit === 'h' || unit === 'm';
    let mult = 1; if (st.rush && !fixed) mult *= 1.25; if (st.design && !fixed) hours = Math.round(hours * 1.2);
    const price = unit === 'h' ? hours * rate : round(hours * rate * mult, tl); return { row, unit, tl, rate, hours, price, lo: round(price * .9, tl), hi: round(price * 1.15, tl), fixed };
  }
  function render() {
    const L = lang(), t = T[L], c = calc(), sizes = c.fixed ? t.u[c.unit] : t.s;
    const hd = document.getElementById('rt-heading'); if (hd) hd.textContent = t.title;
    const eq = !c.tl ? `<span class="rt-sub">≈ ${fmt(round(c.price * FX, true), true)} · ${L === 'tr' ? 'kur' : 'FX'} ${FX.toFixed(2).replace('.', L === 'tr' ? ',' : '.')}</span>` : '';
    const label = t.n[st.svc], zl = sizes[st.size], priceTxt = fmt(c.price, c.tl) + (t.per[c.unit] || '');
    const wa = 'https://wa.me/905442577760?text=' + encodeURIComponent(t.wa(label, zl, priceTxt));
    root.innerHTML = `<div class="rt-grid"><div class="rt-controls">
      <div class="rt-field"><label class="mono" for="rtSvc">${t.svc}</label><select id="rtSvc">${S.map(r => `<option value="${r[0]}"${r[0] === st.svc ? ' selected' : ''}>${esc(t.n[r[0]])}</option>`).join('')}</select></div>
      <div class="rt-field"><span class="mono">${t.size}</span><div class="rt-seg" role="group">${sizes.map((z, i) => `<button type="button" data-size="${i}" aria-pressed="${i === st.size}">${esc(z)}</button>`).join('')}</div></div>
      <div class="rt-field"><span class="mono">${t.mkt}</span><div class="rt-seg" role="group">${t.m.map((z, i) => `<button type="button" data-mkt="${i ? 'global' : 'tr'}" aria-pressed="${st.mkt === (i ? 'global' : 'tr')}">${z}</button>`).join('')}</div></div>
      ${c.fixed ? '' : `<div class="rt-field"><span class="mono">${t.opt}</span><div class="rt-chips"><button type="button" data-opt="rush" aria-pressed="${st.rush}">${t.rush}</button><button type="button" data-opt="design" aria-pressed="${st.design}">${t.design}</button></div></div>`}
    </div><div class="rt-out" aria-live="polite"><span class="mono">${t.est}</span><strong class="rt-price">${fmt(c.price, c.tl)}<small>${(t.per[c.unit] || '')}</small></strong>${eq}
      <span class="rt-meta mono">${c.fixed ? '' : `~${c.hours} ${t.hrs} · `}${t.rate} ${fmt(c.rate, c.tl)}</span>
      <span class="rt-range mono">${fmt(c.lo, c.tl)} – ${fmt(c.hi, c.tl)}</span>
      <a class="button button-dark rt-cta" href="${wa}" target="_blank" rel="noopener noreferrer" data-track="rate_tool_quote">${t.cta}</a></div></div><p class="rt-note mono">* ${t.note}</p>`;
  }
  root.addEventListener('change', e => { if (e.target.id === 'rtSvc') { st.svc = e.target.value; render(); root.querySelector('#rtSvc').focus(); } });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.size) st.size = +b.dataset.size; else if (b.dataset.mkt) st.mkt = b.dataset.mkt; else if (b.dataset.opt) st[b.dataset.opt] = !st[b.dataset.opt]; else return;
    const k = b.dataset.size ? 'size' : b.dataset.mkt ? 'mkt' : 'opt', v = b.dataset[k]; render(); root.querySelector(`[data-${k}="${v}"]`)?.focus();
  });
  root.addEventListener('click', e => { if (e.target.closest('.rt-cta') && typeof window.plausible === 'function') window.plausible('rate_tool_quote'); });
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();
})();
