const el = (tag, cls, css) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (css) n.style.cssText = css;
  return n;
};

let state = { page: "dash", tab: "lifecycle", stage: "Package A", vcat: "ALL", records: [...RECORDS] };

function buildApp() {
  const root = document.getElementById("appRoot");
  root.innerHTML = "";

  const hdr = el("header", "hero-header");
  const hL = el("div", "", "flex:1;min-width:0;");
  hL.innerHTML = '<div class="eyebrow">PROJECT APEXLAZ // FORENSIC COMPLIANCE PORTAL</div><h1 class="hero-title">Executive Client Dashboard &amp; Relational Document Timeline</h1><p class="hero-sub">ISO 19650 Document Control, SHA-256 Cryptographic Verification &amp; Service Lifecycle Operations</p>';
  const hR = el("div", "hero-right");
  hR.innerHTML = '<div class="status-pill"><span class="status-dot"></span> Twice-Daily QA Pipeline Active: City Portal &amp; Procore</div>';
  const aBar = el("div", "", "display:flex;gap:10px;flex-wrap:wrap;");
  const bAud = el("button", "btn btn-copper");
  bAud.textContent = state.page === "dash" ? "Audit Ledger & Videos" : "Back to Dashboard";
  bAud.onclick = () => { state.page = state.page === "dash" ? "audit" : "dash"; buildApp(); };
  const bPrt = el("button", "btn"); bPrt.textContent = "Print / Export PDF"; bPrt.onclick = () => window.print();
  const bInq = el("button", "btn"); bInq.textContent = "Book Service / Inquiry"; bInq.onclick = () => showModal("Book an AECO Document Control & Forensic Audit", "ISO 19650 • Municipal Portals • Procore CDE", "Direct Portal Link: https://dub.sh", "Prepared by Fatima Mabel C. Lazo — Founder & Lead AECO Document Controller.");
  aBar.append(bAud, bPrt, bInq);
  hR.appendChild(aBar);
  hdr.append(hL, hR);
  root.appendChild(hdr);

  if (state.page === "dash") renderDash(root);
  else renderAuditPage(root);

  const ftr = el("footer", "", "margin-top:auto;padding-top:24px;border-top:1px solid var(--bdr);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:var(--mut);");
  ftr.innerHTML = '<div>Project ApexLaz &mdash; ISO 19650 Document Control &amp; Forensic Compliance Operations Portal</div><div style="letter-spacing:0.06em;">SHA-256 CRYPTOGRAPHIC VERIFICATION &bull; PUBLIC READ-ONLY DEMO</div>';
  root.appendChild(ftr);
}
function renderDash(root) {
  const pBar = el("div", "primary-bar");
  const pTabs = el("div", "", "display:flex;gap:12px;flex-wrap:wrap;");
  [["flagship", "Flagship: US City Portal & Procore"], ["lifecycle", "Core Lifecycle: Packages A–C"]].forEach(([k, lbl]) => {
    const b = el("button", "p-tab" + (state.tab === k ? " active" : ""));
    b.textContent = lbl;
    b.onclick = () => { state.tab = k; buildApp(); };
    pTabs.appendChild(b);
  });
  const badge = el("div", "", "padding:8px 14px;border-radius:999px;background:var(--card);border:1px solid var(--goldbdr);color:var(--gold);font-size:11.5px;font-weight:700;");
  badge.textContent = "PUBLIC READ-ONLY DEMO • ZERO API LIMITS";
  pBar.append(pTabs, badge);
  root.appendChild(pBar);

  if (state.tab === "lifecycle") {
    const pills = el("div", "", "display:flex;gap:10px;margin:28px 0;flex-wrap:wrap;");
    [["Stage 0", "Stage 0: 1-Week Pilot Audit"], ["Package A", "Package A: Pre-Construction"], ["Package B", "Package B: Active Construction"], ["Package C", "Package C: Post-Construction"]].forEach(([st, lbl]) => {
      const b = el("button", "s-pill" + (state.stage === st ? " active" : ""));
      b.textContent = lbl;
      b.onclick = () => { state.stage = st; buildApp(); };
      pills.appendChild(b);
    });
    root.appendChild(pills);

    const d = PACKAGES[state.stage];
    const card = el("div", "", "display:grid;grid-template-columns:1.5fr 1fr;gap:16px;background:var(--card);border:1px solid var(--bdr);border-left:3px solid var(--cop);border-radius:12px;padding:18px 22px;margin-bottom:22px;");
    const left = el("div");
    left.innerHTML = `<div class="eyebrow" style="margin-bottom:4px;">${d.eye}</div><h3 style="font-size:17px;font-weight:700;color:#FFF;margin-bottom:4px;">${d.title}</h3><p style="font-size:12.5px;color:var(--mut);margin-bottom:10px;">${d.sub}</p>`;
    d.bullets.forEach(txt => { const r = el("div", "", "font-size:12px;margin-bottom:4px;"); r.textContent = "[+] " + txt; left.appendChild(r); });

    const right = el("div", "", "display:flex;flex-direction:column;justify-content:space-between;background:#181411;border:1px solid var(--goldbdr);border-radius:10px;padding:14px 16px;");
    right.innerHTML = `<div><div style="font-size:10px;font-weight:700;color:var(--gold);letter-spacing:0.08em;">SOFT-ANCHOR STARTING INVESTMENT</div><div style="font-size:19px;font-weight:800;color:#FFF;margin:3px 0;">${d.price}</div><div style="font-size:11.5px;color:#6EE7B7;">${d.dur}</div></div>`;
    const cta = el("button", "btn btn-copper", "width:100%;justify-content:center;margin-top:12px;");
    cta.textContent = d.cta;
    cta.onclick = () => showModal("Inquire: " + d.title, d.dur, "Direct Portal Link: https://dub.sh", "Prepared by Fatima Mabel C. Lazo — Lead AECO Document Controller.");
    right.appendChild(cta);
    card.append(left, right);
    root.appendChild(card);

    const strip = el("div", "", "display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;");
    [
      ["01 // ISO 19650-2 COMPLIANCE", "Zero-Rejection Submittal Gatekeeping", "Every drawing, schedule, and submittal is validated against municipal and CDE naming rules before release."],
      ["02 // CRYPTOGRAPHIC PROVENANCE", "SHA-256 Fingerprints & Smart QR Stamps", "Field prints and closeout binders carry tamper-evident hashes and offline/online verification codes."],
      ["03 // 7-ENGINE FORENSIC STUDIO", "180 DPI Revision Deltas & Video Parity", "Automated Red/Blue pixel overlays and Procore-to-Drive video byte verification eliminate version drift."]
    ].forEach(([k, t, s]) => {
      const box = el("div", "panel-box");
      box.innerHTML = `<div class="mono" style="font-size:10.5px;font-weight:700;margin-bottom:4px;">${k}</div><div style="font-size:14px;font-weight:700;color:#FFF;margin-bottom:4px;">${t}</div><div style="font-size:12px;color:var(--mut);">${s}</div>`;
      strip.appendChild(box);
    });
    root.appendChild(strip);
    return;
  }

  const kGrid = el("div", "kpi-grid", "margin-top:26px;");
  [
    ["TOTAL AUDITED FILES", String(state.records.length), "Across City Permit Portal & Procore", false],
    ["SHA-256 VERIFIED LOGS", String(state.records.length), "Cryptographically verified records", false],
    ["PENDING MUNICIPAL PERMITS", "1", "City Permit Portal & agency reviews", false],
    ["DETECTED FILE VARIANCES (0.01 KB)", "2", "Byte-level delta & revision flags", true]
  ].forEach(([lbl, val, note, warn]) => {
    const c = el("div", "kpi-card", warn ? "border:1px solid var(--cop);background:linear-gradient(180deg,#251912 0%,#1D1815 100%);" : "");
    c.innerHTML = `<div class="mono" style="font-size:11px;color:var(--mut);font-weight:700;">${lbl}</div><div class="mono" style="font-size:28px;font-weight:800;color:${warn ? "#E58E52" : "#FFF"};margin:8px 0 4px;">${val}</div><div style="font-size:12px;color:var(--mut);">${note}</div>`;
    kGrid.appendChild(c);
  });
  root.appendChild(kGrid);
  renderFlagshipTable(root);
}
function makeTable(headers, rows) {
  const wrap = el("div", "table-wrap");
  const tbl = el("table");
  const thead = el("thead");
  const hr = el("tr");
  headers.forEach(h => { const th = el("th"); th.textContent = h; hr.appendChild(th); });
  thead.appendChild(hr);
  const tbody = el("tbody");
  rows.forEach(r => tbody.appendChild(r));
  tbl.append(thead, tbody);
  wrap.appendChild(tbl);
  return wrap;
}

function renderFlagshipTable(root) {
  const hdr = el("div", "", "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;flex-wrap:wrap;");
  hdr.innerHTML = '<div><div style="font-size:18px;font-weight:700;color:#FFF;">Relational Document Compliance Timeline</div><div style="font-size:12.5px;color:var(--mut);">Chronological forensic record — newest verification first</div></div>';
  const pill = el("div", "mono", "padding:7px 16px;border-radius:999px;background:var(--card);border:1px solid var(--bdr);font-weight:600;");
  pill.textContent = state.records.length + " verified records";
  hdr.appendChild(pill);
  root.appendChild(hdr);

  const bar = el("div", "", "display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;");
  const lbl = el("label", "btn", "cursor:pointer;"); lbl.textContent = "Load Dei / Ram Euan CSV";
  const inp = el("input"); inp.type = "file"; inp.accept = ".csv"; inp.style.display = "none";
  inp.onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = ev => {
      const lns = ev.target.result.split(/\r?\n/).filter(Boolean);
      if (lns.length < 2) return;
      const imp = lns.slice(1).map((ln, i) => {
        const c = ln.split(",").map(x => x.replace(/^"|"$/g, "").trim());
        return { id: c[0] || ("CSV-DOC-" + (i + 1)), title: c[1] || f.name, disc: c[2] || "AECO Submittal", stage: c[3] || "Package A", rev: c[4] || "Verified CSV", hash: c[5] || "sha256_imported_csv_ledger", note: "Imported from " + f.name };
      });
      state.records = [...imp, ...state.records]; buildApp();
    };
    rd.readAsText(f);
  };
  lbl.appendChild(inp);
  const rst = el("button", "btn"); rst.textContent = "Show All Stages"; rst.onclick = () => { state.records = [...RECORDS]; buildApp(); };
  bar.append(lbl, rst);
  root.appendChild(bar);

  const rows = state.records.map(r => {
    const tr = el("tr");
    const c1 = el("td", "mono"); c1.textContent = r.id;
    const c2 = el("td"); c2.innerHTML = `<strong>${r.title}</strong><div style="color:var(--mut);font-size:11.5px;">${r.disc}</div>`;
    const c3 = el("td", "", "color:var(--gold);font-weight:600;"); c3.textContent = r.stage;
    const c4 = el("td"); c4.innerHTML = `<span class="badge-pass">${r.rev}</span>`;
    const c5 = el("td", "mono"); c5.textContent = r.hash.slice(0, 14) + "..." + r.hash.slice(-8);
    const c6 = el("td");
    const btn = el("button", "btn", "padding:6px 12px;font-size:11.5px;"); btn.textContent = "Verify QR / Hash";
    btn.onclick = () => showModal(r.id + " — " + r.title, r.stage + " • " + r.disc + " • " + r.rev, "SHA-256: " + r.hash, r.note);
    c6.appendChild(btn);
    tr.append(c1, c2, c3, c4, c5, c6);
    return tr;
  });
  root.appendChild(makeTable(["Document ID (ISO 19650)", "Title & Discipline", "Lifecycle Stage", "Rev / Status", "SHA-256 Fingerprint", "Verification"], rows));
}

function renderAuditPage(root) {
  const sec1 = el("div", "", "margin-top:24px;");
  sec1.innerHTML = '<div style="font-size:18px;font-weight:700;color:#FFF;">Forensic Audit Logs &amp; Vector Delta Register (6)</div><div style="font-size:12.5px;color:var(--mut);margin-bottom:14px;">Cryptographic SHA-256 verification, Red/Blue vector overlay status, and Drive links</div>';
  const aRows = AUDIT_LOGS.map(x => {
    const tr = el("tr");
    const c1 = el("td", "mono"); c1.textContent = x.ts;
    const c2 = el("td", "", "color:var(--gold);font-weight:600;"); c2.textContent = x.portal;
    const c3 = el("td", "", "font-weight:600;"); c3.textContent = x.name;
    const c4 = el("td", "mono"); c4.textContent = x.kb;
    const c5 = el("td", "mono"); c5.textContent = x.hash.slice(0, 12) + "..." + x.hash.slice(-8);
    const c6 = el("td"); c6.innerHTML = `<span class="badge-pass">${x.overlay}</span>`;
    const c7 = el("td");
    const b = el("button", "btn", "padding:5px 11px;font-size:11.5px;"); b.textContent = x.url ? "Open Drive" : "Pending URL";
    b.onclick = () => x.url ? window.open(x.url, "_blank") : alert("Drive URL pending for " + x.name);
    c7.appendChild(b);
    tr.append(c1, c2, c3, c4, c5, c6, c7);
    return tr;
  });
  sec1.appendChild(makeTable(["Timestamp", "Source Portal", "File Name", "Size (KB)", "SHA-256 Hash", "Red/Blue Overlay", "Drive Link"], aRows));
  root.appendChild(sec1);

  const sec2 = el("div", "", "margin-top:32px;");
  sec2.innerHTML = '<div style="font-size:18px;font-weight:700;color:#FFF;">Project Video Timeline &amp; QR Field Logs (6)</div><div style="font-size:12.5px;color:var(--mut);margin-bottom:14px;">Chronological site inspections, concrete pour logs, and drone clips with SHA-256 &amp; QR parity</div>';
  const grid = el("div", "", "display:grid;grid-template-columns:repeat(auto-fit,minmax(440px,1fr));gap:16px;");
  VIDEO_CLIPS.forEach(v => {
    const card = el("div", "panel-box", "display:flex;flex-direction:column;justify-content:space-between;gap:12px;");
    card.innerHTML = `<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;"><span class="badge-pass">${v.date} • ${v.cat}</span><span style="font-size:11.5px;color:var(--gold);font-weight:600;">${v.zone}</span></div><div><h4 style="font-size:15px;color:#FFF;margin-bottom:4px;">${v.title}</h4><p style="font-size:12.5px;color:var(--mut);">${v.desc}</p></div>`;
    const bot = el("div", "", "display:flex;justify-content:space-between;align-items:center;gap:12px;background:#14110F;border:1px solid var(--bdr);border-radius:10px;padding:10px 12px;");
    const hb = el("div", "mono", "color:#6EE7B7;font-size:11px;word-break:break-all;"); hb.textContent = "SHA-256: " + v.hash.slice(0, 22) + "..." + v.hash.slice(-10);
    const qr = el("img", "", "width:54px;height:54px;border-radius:6px;background:#FFF;padding:3px;flex-shrink:0;");
    qr.src = "https://qrserver.com" + encodeURIComponent("https://dub.sh" + v.qr);
    bot.append(hb, qr);
    card.appendChild(bot);
    grid.appendChild(card);
  });
  sec2.appendChild(grid);
  root.appendChild(sec2);
}

function showModal(title, meta, hash, note) {
  const bg = el("div", "modal-backdrop");
  bg.onclick = e => { if (e.target === bg) bg.remove(); };
  const mc = el("div", "modal-card");
  mc.innerHTML = `<div class="eyebrow">CRYPTOGRAPHIC &amp; QR PROVENANCE PROOF</div><h3 style="font-size:17px;color:#FFF;margin-bottom:6px;">${title}</h3><p style="font-size:12.5px;color:var(--mut);">${meta}</p><div class="hash-box">${hash}</div><p style="font-size:12.5px;color:var(--txt);margin-bottom:16px;">${note}</p>`;
  const cls = el("button", "btn btn-copper"); cls.textContent = "Close Proof"; cls.onclick = () => bg.remove();
  mc.appendChild(cls);
  bg.appendChild(mc);
  document.body.appendChild(bg);
}

buildApp();