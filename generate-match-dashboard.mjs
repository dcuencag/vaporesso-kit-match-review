import fs from "node:fs";

const base = JSON.parse(
  fs.readFileSync("base-matches-output.vaporesso-kit.corrected.json", "utf8"),
);
const variants = JSON.parse(
  fs.readFileSync("variant-matches-output.vaporesso-kit.corrected.json", "utf8"),
);

const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Revisión visual de matches Vaporesso</title>
  <style>
    :root {
      color-scheme: light;
      --ink: #16201c;
      --muted: #60706a;
      --paper: #f4f0e8;
      --panel: #fffaf0;
      --line: #ded5c5;
      --good: #197b55;
      --good-bg: #dff3e5;
      --warn: #a86200;
      --warn-bg: #ffe3b1;
      --bad: #b7352d;
      --bad-bg: #ffd9d4;
      --unknown: #4f5f70;
      --unknown-bg: #dde6ed;
      --accent: #176e86;
      --shadow: 0 18px 48px rgba(38, 33, 25, .12);
      --mono: "SFMono-Regular", "Cascadia Mono", "Liberation Mono", monospace;
      --serif: Georgia, "Times New Roman", serif;
      --sans: Avenir, "Gill Sans", "Trebuchet MS", Verdana, sans-serif;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      background:
        linear-gradient(90deg, rgba(22, 110, 134, .08) 1px, transparent 1px),
        linear-gradient(0deg, rgba(22, 110, 134, .08) 1px, transparent 1px),
        var(--paper);
      background-size: 28px 28px;
      color: var(--ink);
      font-family: var(--sans);
    }

    button,
    input,
    select {
      font: inherit;
    }

    button {
      border: 1px solid var(--line);
      background: #fff9ed;
      color: var(--ink);
      cursor: pointer;
    }

    button:hover { border-color: var(--accent); }

    .shell {
      min-height: 100vh;
      display: grid;
      grid-template-rows: auto auto 1fr;
    }

    header {
      padding: 26px clamp(18px, 3vw, 42px) 18px;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 20px;
      align-items: end;
      border-bottom: 1px solid rgba(22, 32, 28, .18);
      background: rgba(244, 240, 232, .86);
      backdrop-filter: blur(12px);
      position: sticky;
      top: 0;
      z-index: 20;
    }

    h1 {
      margin: 0;
      font-family: var(--serif);
      font-size: clamp(2rem, 5vw, 4.2rem);
      line-height: .92;
      letter-spacing: 0;
    }

    .subtitle {
      margin: 10px 0 0;
      color: var(--muted);
      max-width: 720px;
      line-height: 1.45;
    }

    .score {
      min-width: 220px;
      padding: 16px;
      border: 1px solid var(--line);
      background: var(--panel);
      box-shadow: var(--shadow);
    }

    .score strong {
      display: block;
      font-family: var(--serif);
      font-size: 3rem;
      line-height: .9;
      color: var(--bad);
    }

    .score span {
      display: block;
      margin-top: 8px;
      color: var(--muted);
      font-size: .9rem;
    }

    .stats {
      padding: 16px clamp(18px, 3vw, 42px);
      display: grid;
      grid-template-columns: repeat(6, minmax(120px, 1fr));
      gap: 10px;
      border-bottom: 1px solid rgba(22, 32, 28, .14);
      background: rgba(255, 250, 240, .62);
    }

    .stat {
      min-height: 92px;
      padding: 12px;
      border: 1px solid var(--line);
      background: rgba(255, 250, 240, .9);
      display: grid;
      align-content: space-between;
    }

    .stat b {
      font-family: var(--serif);
      font-size: 2.1rem;
      line-height: 1;
    }

    .stat span {
      color: var(--muted);
      font-size: .82rem;
      text-transform: uppercase;
      letter-spacing: .08em;
    }

    .toolbar {
      padding: 14px clamp(18px, 3vw, 42px);
      display: grid;
      grid-template-columns: minmax(220px, 1fr) auto auto;
      gap: 12px;
      align-items: center;
      border-bottom: 1px solid rgba(22, 32, 28, .14);
      background: rgba(244, 240, 232, .88);
      position: sticky;
      top: 111px;
      z-index: 15;
      backdrop-filter: blur(12px);
    }

    .search {
      width: 100%;
      min-height: 42px;
      border: 1px solid var(--line);
      background: #fffaf0;
      color: var(--ink);
      padding: 0 12px;
      outline: none;
    }

    .search:focus { border-color: var(--accent); }

    .segmented {
      display: grid;
      grid-auto-flow: column;
      gap: 0;
      border: 1px solid var(--line);
      background: var(--line);
    }

    .segmented button {
      min-height: 40px;
      border: 0;
      padding: 0 12px;
      background: #fffaf0;
      white-space: nowrap;
    }

    .segmented button.active {
      background: var(--ink);
      color: var(--panel);
    }

    select {
      min-height: 42px;
      border: 1px solid var(--line);
      background: #fffaf0;
      color: var(--ink);
      padding: 0 34px 0 10px;
      border-radius: 0;
    }

    main {
      display: grid;
      grid-template-columns: 360px minmax(0, 1fr);
      min-height: 0;
    }

    aside {
      border-right: 1px solid rgba(22, 32, 28, .16);
      background: rgba(255, 250, 240, .6);
      min-height: calc(100vh - 220px);
    }

    .side-head {
      padding: 16px 16px 10px;
      display: flex;
      justify-content: space-between;
      gap: 10px;
      align-items: center;
      position: sticky;
      top: 168px;
      background: rgba(255, 250, 240, .9);
      border-bottom: 1px solid rgba(22, 32, 28, .12);
      z-index: 10;
    }

    .side-head h2,
    .list-head h2 {
      margin: 0;
      font-family: var(--serif);
      font-size: 1.35rem;
    }

    .mini {
      color: var(--muted);
      font-size: .82rem;
    }

    .base-list {
      padding: 10px;
      display: grid;
      gap: 8px;
    }

    .base-card {
      width: 100%;
      text-align: left;
      padding: 12px;
      display: grid;
      gap: 8px;
      border-radius: 0;
      border: 1px solid var(--line);
      background: rgba(255, 250, 240, .86);
      transition: transform .15s ease, border-color .15s ease, background .15s ease;
    }

    .base-card:hover {
      transform: translateX(3px);
    }

    .base-card.active {
      border-color: var(--accent);
      background: #edf8f7;
    }

    .base-title {
      display: flex;
      align-items: start;
      justify-content: space-between;
      gap: 10px;
      font-weight: 700;
      line-height: 1.2;
    }

    .base-match {
      color: var(--muted);
      font-size: .86rem;
      line-height: 1.25;
    }

    .pill {
      display: inline-grid;
      place-items: center;
      min-width: 78px;
      height: 24px;
      padding: 0 8px;
      border: 1px solid currentColor;
      font-size: .72rem;
      text-transform: uppercase;
      letter-spacing: .06em;
      white-space: nowrap;
    }

    .pill.good { color: var(--good); background: var(--good-bg); }
    .pill.warn { color: var(--warn); background: var(--warn-bg); }
    .pill.bad { color: var(--bad); background: var(--bad-bg); }
    .pill.unknown { color: var(--unknown); background: var(--unknown-bg); }

    .content {
      min-width: 0;
      padding: 18px clamp(16px, 2.4vw, 36px) 34px;
    }

    .list-head {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 12px;
      align-items: end;
      margin-bottom: 14px;
    }

    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: end;
    }

    .variant-grid {
      display: grid;
      gap: 10px;
    }

    .variant-row {
      border: 1px solid var(--line);
      background: rgba(255, 250, 240, .92);
      display: grid;
      grid-template-columns: 1fr auto 1fr 126px;
      min-height: 118px;
      box-shadow: 0 6px 20px rgba(38, 33, 25, .06);
    }

    .variant-row.review {
      border-color: rgba(183, 53, 45, .55);
      background: linear-gradient(90deg, rgba(255, 217, 212, .72), rgba(255, 250, 240, .94) 32%);
    }

    .variant-row.possible_variant_match {
      border-color: rgba(168, 98, 0, .48);
      background: linear-gradient(90deg, rgba(255, 227, 177, .7), rgba(255, 250, 240, .94) 32%);
    }

    .product-side {
      padding: 14px;
      min-width: 0;
      display: grid;
      align-content: center;
      gap: 8px;
    }

    .source {
      font-family: var(--mono);
      font-size: .7rem;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: .08em;
    }

    .title {
      font-weight: 800;
      line-height: 1.2;
      overflow-wrap: anywhere;
    }

    .title a {
      color: inherit;
      text-decoration: none;
      border-bottom: 1px solid rgba(22, 32, 28, .25);
    }

    .title a:hover {
      color: var(--accent);
      border-bottom-color: var(--accent);
    }

    .variant-chip {
      display: inline-flex;
      width: fit-content;
      max-width: 100%;
      align-items: center;
      gap: 8px;
      min-height: 32px;
      padding: 5px 9px;
      border: 1px solid rgba(22, 32, 28, .18);
      background: #ffffff;
      font-family: var(--mono);
      font-size: .82rem;
      overflow-wrap: anywhere;
    }

    .swatch {
      flex: 0 0 auto;
      width: 18px;
      height: 18px;
      border: 1px solid rgba(22, 32, 28, .24);
      background: var(--swatch, #ece6dc);
      box-shadow: inset 0 0 0 2px rgba(255, 255, 255, .34);
    }

    .connector {
      display: grid;
      place-items: center;
      padding: 0 12px;
      border-left: 1px solid rgba(22, 32, 28, .1);
      border-right: 1px solid rgba(22, 32, 28, .1);
      background:
        linear-gradient(180deg, transparent calc(50% - 1px), rgba(22, 32, 28, .26) calc(50% - 1px), rgba(22, 32, 28, .26) calc(50% + 1px), transparent calc(50% + 1px));
    }

    .connector span {
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(22, 32, 28, .28);
      background: var(--panel);
      font-family: var(--serif);
      font-size: 1.4rem;
      line-height: 1;
    }

    .verdict {
      padding: 14px 12px;
      border-left: 1px solid rgba(22, 32, 28, .1);
      display: grid;
      align-content: center;
      gap: 8px;
      text-align: center;
    }

    .verdict .pill {
      margin: 0 auto;
      width: min-content;
      min-width: 104px;
    }

    .reason {
      color: var(--muted);
      font-size: .78rem;
      line-height: 1.25;
    }

    .empty {
      padding: 42px;
      border: 1px dashed var(--line);
      background: rgba(255, 250, 240, .7);
      color: var(--muted);
      text-align: center;
    }

    .confidence {
      height: 6px;
      background: rgba(22, 32, 28, .11);
      overflow: hidden;
    }

    .confidence i {
      display: block;
      height: 100%;
      background: var(--accent);
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      border: 0;
    }

    @media (max-width: 1060px) {
      header,
      .toolbar,
      .list-head {
        grid-template-columns: 1fr;
      }

      .stats {
        grid-template-columns: repeat(3, minmax(120px, 1fr));
      }

      main {
        grid-template-columns: 1fr;
      }

      aside {
        border-right: 0;
        border-bottom: 1px solid rgba(22, 32, 28, .16);
        min-height: 0;
      }

      .side-head {
        top: 0;
        position: relative;
      }

      .base-list {
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        max-height: 340px;
        overflow: auto;
      }

      .toolbar {
        position: relative;
        top: 0;
      }
    }

    @media (max-width: 760px) {
      header {
        position: relative;
      }

      .score {
        min-width: 0;
      }

      .stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .segmented {
        grid-auto-flow: row;
      }

      .variant-row {
        grid-template-columns: 1fr;
      }

      .connector {
        min-height: 48px;
        border: 0;
        border-top: 1px solid rgba(22, 32, 28, .1);
        border-bottom: 1px solid rgba(22, 32, 28, .1);
      }

      .verdict {
        border-left: 0;
        border-top: 1px solid rgba(22, 32, 28, .1);
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <div>
        <h1>Revisión visual de matches</h1>
        <p class="subtitle">Vaporesso kit data: producto base a la izquierda, variantes a la derecha, y los colores conflictivos resaltados para revisar primero.</p>
      </div>
      <div class="score">
        <strong id="reviewScore">0</strong>
        <span>variantes requieren revisión manual</span>
      </div>
    </header>

    <section class="stats" aria-label="Resumen">
      <div class="stat"><span>Productos base</span><b id="baseTotal">0</b></div>
      <div class="stat"><span>Base match</span><b id="baseMatches">0</b></div>
      <div class="stat"><span>Base sin match</span><b id="baseNoMatches">0</b></div>
      <div class="stat"><span>Variantes</span><b id="variantTotal">0</b></div>
      <div class="stat"><span>Posibles</span><b id="possibleTotal">0</b></div>
      <div class="stat"><span>Correctas</span><b id="variantGood">0</b></div>
    </section>

    <section class="toolbar" aria-label="Filtros">
      <label>
        <span class="sr-only">Buscar</span>
        <input id="search" class="search" type="search" placeholder="Buscar modelo, color, tienda o motivo">
      </label>
      <div class="segmented" role="group" aria-label="Estado">
        <button type="button" data-filter="all" class="active">Todo</button>
        <button type="button" data-filter="review">Revisar</button>
        <button type="button" data-filter="possible_variant_match">Posibles</button>
        <button type="button" data-filter="variant_match">OK</button>
      </div>
      <select id="sort" aria-label="Ordenar">
        <option value="priority">Prioridad</option>
        <option value="model">Modelo</option>
        <option value="aColor">Color origen</option>
        <option value="bColor">Color destino</option>
      </select>
    </section>

    <main>
      <aside>
        <div class="side-head">
          <h2>Productos</h2>
          <span class="mini" id="baseVisible">0 visibles</span>
        </div>
        <div id="baseList" class="base-list"></div>
      </aside>

      <section class="content">
        <div class="list-head">
          <div>
            <h2 id="variantTitle">Variantes</h2>
            <div class="mini" id="variantVisible">0 visibles</div>
          </div>
          <div class="legend">
            <span class="pill bad">Revisar</span>
            <span class="pill warn">Posible</span>
            <span class="pill good">OK</span>
          </div>
        </div>
        <div id="variantGrid" class="variant-grid"></div>
      </section>
    </main>
  </div>

  <script>
    const baseRows = ${JSON.stringify(base)};
    const variantRows = ${JSON.stringify(variants)};

    const state = {
      filter: "all",
      query: "",
      baseId: "all",
      sort: "priority",
    };

    const els = {
      reviewScore: document.querySelector("#reviewScore"),
      baseTotal: document.querySelector("#baseTotal"),
      baseMatches: document.querySelector("#baseMatches"),
      baseNoMatches: document.querySelector("#baseNoMatches"),
      variantTotal: document.querySelector("#variantTotal"),
      possibleTotal: document.querySelector("#possibleTotal"),
      variantGood: document.querySelector("#variantGood"),
      search: document.querySelector("#search"),
      sort: document.querySelector("#sort"),
      baseList: document.querySelector("#baseList"),
      baseVisible: document.querySelector("#baseVisible"),
      variantGrid: document.querySelector("#variantGrid"),
      variantVisible: document.querySelector("#variantVisible"),
      variantTitle: document.querySelector("#variantTitle"),
    };

    const variantCounts = variantRows.reduce((acc, row) => {
      acc[row.base_match_a_id] ??= { total: 0, review: 0, possible: 0, ok: 0 };
      acc[row.base_match_a_id].total += 1;
      if (row.variant_decision === "review") acc[row.base_match_a_id].review += 1;
      if (row.variant_decision === "possible_variant_match") acc[row.base_match_a_id].possible += 1;
      if (row.variant_decision === "variant_match") acc[row.base_match_a_id].ok += 1;
      return acc;
    }, {});

    const priority = { review: 0, possible_variant_match: 1, variant_match: 2 };

    function statusClass(decision) {
      if (decision === "review") return "bad";
      if (decision === "possible_variant_match") return "warn";
      if (decision === "variant_match" || decision === "match") return "good";
      return "unknown";
    }

    function statusLabel(decision) {
      return {
        review: "Revisar",
        possible_variant_match: "Posible",
        variant_match: "OK",
        match: "Match",
        no_match: "Sin match",
      }[decision] || decision;
    }

    function colorValue(text) {
      return String(text || "").replace(/^color:\\s*/i, "").trim();
    }

    function swatchStyle(text) {
      const value = colorValue(text).toLowerCase();
      const palette = [
        ["black", "#141414"], ["negro", "#141414"], ["fire", "#6f1618"],
        ["white", "#f8f3e8"], ["opal", "#efe9dd"], ["silver", "#c9ccd0"],
        ["grey", "#8b9294"], ["gray", "#8b9294"], ["gunmetal", "#4d5658"],
        ["blue", "#2f6fb6"], ["azul", "#25537a"], ["aqua", "#41b8c6"],
        ["green", "#2f8f5b"], ["jade", "#42a56e"], ["lime", "#9ccf35"],
        ["red", "#c83e35"], ["coral", "#e35f4f"], ["pink", "#ef85b8"],
        ["purple", "#8760b8"], ["violet", "#7551af"], ["lilac", "#b994d9"],
        ["gold", "#d3a23a"], ["dune", "#c7a169"], ["yellow", "#e0bd37"],
        ["amarillo", "#e0bd37"], ["brown", "#7a563c"], ["orange", "#e1752f"],
      ];
      const hits = palette.filter(([name]) => value.includes(name)).map(([, color]) => color);
      if (value.includes("gradient") || hits.length > 1) {
        const a = hits[0] || "#d6d0c5";
        const b = hits[1] || "#f7f1e6";
        return \`--swatch: linear-gradient(135deg, \${a}, \${b});\`;
      }
      return \`--swatch: \${hits[0] || "#ece6dc"};\`;
    }

    function linkedTitle(title, url) {
      if (!url) return title;
      return \`<a href="\${url}" target="_blank" rel="noreferrer">\${title}</a>\`;
    }

    function textBag(row) {
      return Object.values(row).join(" ").toLowerCase();
    }

    function matchesQuery(row) {
      if (!state.query) return true;
      return textBag(row).includes(state.query);
    }

    function currentVariants() {
      let rows = variantRows.filter(matchesQuery);
      if (state.filter !== "all") {
        rows = rows.filter((row) => row.variant_decision === state.filter);
      }
      if (state.baseId !== "all") {
        rows = rows.filter((row) => row.base_match_a_id === state.baseId);
      }

      rows.sort((a, b) => {
        if (state.sort === "model") return a.a_title.localeCompare(b.a_title, "es");
        if (state.sort === "aColor") return colorValue(a.a_variant).localeCompare(colorValue(b.a_variant), "es");
        if (state.sort === "bColor") return colorValue(a.b_variant).localeCompare(colorValue(b.b_variant), "es");
        return (priority[a.variant_decision] ?? 9) - (priority[b.variant_decision] ?? 9)
          || a.a_title.localeCompare(b.a_title, "es");
      });
      return rows;
    }

    function renderStats() {
      els.reviewScore.textContent = variantRows.filter((row) => row.variant_decision === "review").length;
      els.baseTotal.textContent = baseRows.length;
      els.baseMatches.textContent = baseRows.filter((row) => row.decision === "match").length;
      els.baseNoMatches.textContent = baseRows.filter((row) => row.decision === "no_match").length;
      els.variantTotal.textContent = variantRows.length;
      els.possibleTotal.textContent = variantRows.filter((row) => row.variant_decision === "possible_variant_match").length;
      els.variantGood.textContent = variantRows.filter((row) => row.variant_decision === "variant_match").length;
    }

    function renderBaseList() {
      const query = state.query;
      const rows = baseRows.filter((row) => {
        if (!query) return true;
        const counts = variantCounts[row.product_a_id];
        const extra = counts ? " review possible ok variantes" : "";
        return (textBag(row) + extra).includes(query);
      });

      els.baseVisible.textContent = rows.length + " visibles";
      els.baseList.innerHTML = "";

      const allButton = document.createElement("button");
      allButton.type = "button";
      allButton.className = "base-card" + (state.baseId === "all" ? " active" : "");
      allButton.innerHTML = \`
        <div class="base-title"><span>Todos los productos</span><span class="pill unknown">\${variantRows.length}</span></div>
        <div class="base-match">Vista completa de variantes y conflictos.</div>
      \`;
      allButton.addEventListener("click", () => {
        state.baseId = "all";
        render();
      });
      els.baseList.append(allButton);

      for (const row of rows) {
        const counts = variantCounts[row.product_a_id] || { total: 0, review: 0, possible: 0, ok: 0 };
        const card = document.createElement("button");
        card.type = "button";
        card.className = "base-card" + (state.baseId === row.product_a_id ? " active" : "");
        const badgeClass = row.decision === "match" ? "good" : "unknown";
        const alert = counts.review ? \`<span class="pill bad">\${counts.review} revisar</span>\`
          : counts.possible ? \`<span class="pill warn">\${counts.possible} posibles</span>\`
          : counts.total ? \`<span class="pill good">\${counts.ok} ok</span>\`
          : \`<span class="pill unknown">0 vars</span>\`;
        card.innerHTML = \`
          <div class="base-title">
            <span>\${row.product_a_title}</span>
            <span class="pill \${badgeClass}">\${statusLabel(row.decision)}</span>
          </div>
          <div class="base-match">\${row.best_match_b_title || "Sin candidato en Vaperalia"}</div>
          <div>\${alert}</div>
          <div class="confidence"><i style="width: \${Math.round((row.confidence || 0) * 100)}%"></i></div>
        \`;
        card.addEventListener("click", () => {
          state.baseId = row.product_a_id;
          render();
        });
        els.baseList.append(card);
      }
    }

    function renderVariants() {
      const rows = currentVariants();
      els.variantVisible.textContent = rows.length + " visibles";
      const selected = state.baseId === "all" ? "Variantes" : (baseRows.find((row) => row.product_a_id === state.baseId)?.product_a_title || "Variantes");
      els.variantTitle.textContent = selected;
      els.variantGrid.innerHTML = "";

      if (!rows.length) {
        els.variantGrid.innerHTML = '<div class="empty">No hay variantes con estos filtros.</div>';
        return;
      }

      for (const row of rows) {
        const article = document.createElement("article");
        article.className = "variant-row " + row.variant_decision;
        article.innerHTML = \`
          <div class="product-side">
            <div class="source">Eciglogistica</div>
            <div class="title">\${linkedTitle(row.a_title, row.a_url)}</div>
            <div class="variant-chip"><span class="swatch" style="\${swatchStyle(row.a_variant)}"></span>\${row.a_variant}</div>
          </div>
          <div class="connector" aria-hidden="true"><span>=</span></div>
          <div class="product-side">
            <div class="source">Vaperalia</div>
            <div class="title">\${linkedTitle(row.b_title, row.b_url)}</div>
            <div class="variant-chip"><span class="swatch" style="\${swatchStyle(row.b_variant)}"></span>\${row.b_variant}</div>
          </div>
          <div class="verdict">
            <span class="pill \${statusClass(row.variant_decision)}">\${statusLabel(row.variant_decision)}</span>
            <div class="reason">\${row.reason || ""}</div>
          </div>
        \`;
        els.variantGrid.append(article);
      }
    }

    function render() {
      renderStats();
      renderBaseList();
      renderVariants();
    }

    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        state.filter = button.dataset.filter;
        render();
      });
    });

    els.search.addEventListener("input", (event) => {
      state.query = event.target.value.trim().toLowerCase();
      render();
    });

    els.sort.addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderVariants();
    });

    render();
  </script>
</body>
</html>
`;

fs.writeFileSync("match-review-dashboard.html", html);
console.log("Created match-review-dashboard.html");
