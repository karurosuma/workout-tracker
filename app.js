function appCss() {
    return `
    :root {
      --bg: #3a2e08;
      --bg-deep: #2a2208;
      --card: rgba(28, 28, 30, 0.62);
      --field: rgba(44, 44, 46, 0.78);
      --text: #fff;
      --muted: #aeaeb2;
      --accent: #ffd60a;
      --bg-top: #8a6c16;
      --bg-mid: #4a380c;
      --bg-bot: #2a2208;
      --bar: rgba(58, 46, 8, 0.55);
      --line: rgba(255, 255, 255, 0.12);
      --danger: #ff453a;
      --tab-h: 58px;
      --tab-gap: max(12px, calc(env(safe-area-inset-bottom, 0px) - 16px));
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    html, body {
      margin: 0;
      width: 100%;
      background-color: var(--bg-bot);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "PingFang TC", system-ui, sans-serif;
      overflow: hidden;
      overscroll-behavior: none;
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      -webkit-font-smoothing: antialiased;
    }
    html::before {
      content: "";
      position: fixed;
      z-index: 0;
      left: 0;
      right: 0;
      top: calc(-1 * env(safe-area-inset-top, 0px) - 20px);
      bottom: calc(-1 * env(safe-area-inset-bottom, 0px) - 80px);
      opacity: 0.99;
      pointer-events: none;
      background-color: var(--bg-bot);
      background-image: linear-gradient(180deg, var(--bg-top) 0%, var(--bg-mid) 42%, var(--bg-bot) 100%);
    }
    button, input, select { font-family: inherit; font-size: 16px; }
    button { cursor: pointer; }
    button:active { opacity: 0.72; }
    .btn:active { transform: scale(0.985); }
    ul, ol { margin: 0; padding: 0; list-style: none; }
    .top {
      position: fixed;
      top: 0; left: 0; right: 0;
      height: calc(48px + env(safe-area-inset-top));
      padding-top: env(safe-area-inset-top);
      display: flex; align-items: flex-end; justify-content: center;
      padding-bottom: 8px;
      background: rgba(42, 34, 8, 0.55);
      backdrop-filter: saturate(180%) blur(28px);
      -webkit-backdrop-filter: saturate(180%) blur(28px);
      border-bottom: 0.5px solid rgba(255, 255, 255, 0.08);
      z-index: 40;
    }
    .top h1 { margin: 0; font-size: 17px; font-weight: 650; letter-spacing: -0.02em; }
    .top-save {
      position: absolute;
      right: 8px;
      bottom: 4px;
      width: 40px;
      height: 36px;
      border: 0;
      background: transparent;
      color: var(--accent);
      font-size: 20px;
      padding: 0;
    }
    .pages {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      max-width: 480px;
      margin: 0 auto;
      overflow-y: auto;
      overscroll-behavior: none;
      -webkit-overflow-scrolling: touch;
      padding: calc(56px + env(safe-area-inset-top)) 16px calc(var(--tab-h) + var(--tab-gap) + 16px);
      z-index: 1;
      background: transparent;
    }
    .page { display: none; }
    .page.active { display: block; }
    .hidden { display: none !important; }
    .sheet {
      position: fixed; inset: 0; z-index: 60;
      background: rgba(0, 0, 0, 0.5);
      display: flex; align-items: flex-start; justify-content: center;
      padding: calc(64px + env(safe-area-inset-top)) 12px 12px;
    }
    .sheet-card {
      width: min(448px, 100%);
      background: #1c1c1e;
      border-radius: 22px;
      padding: 16px;
      border: 0.5px solid rgba(255,255,255,0.14);
      max-height: 80dvh;
      overflow-y: auto;
    }
    .sheet-card h2 { margin: 0 0 12px; font-size: 20px; }
    .area-chart { display: block; width: 100%; height: 220px; }
    .chart-slot { min-height: 220px; }
    .area-chart text { fill: #8e8e93; font-size: 11px; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang TC", sans-serif; }
    .card {
      background: var(--card);
      border-radius: 22px;
      padding: 16px;
      margin-bottom: 12px;
      border: 0.5px solid rgba(255, 255, 255, 0.14);
      box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.16);
      max-width: 100%;
      min-width: 0;
    }
    label { display: block; font-size: 13px; color: var(--muted); margin: 0 0 6px; font-weight: 560; }
    input, select {
      display: block;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      background: var(--field);
      color: var(--text);
      border: 0.5px solid rgba(255, 255, 255, 0.1);
      border-radius: 14px;
      padding: 12px 14px;
      margin: 0 0 12px;
    }
    input[type="date"] {
      display: block;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
      color: #fff;
      -webkit-text-fill-color: #fff;
      color-scheme: dark;
    }
    input[type="date"]::-webkit-date-and-time-value,
    input[type="date"]::-webkit-datetime-edit,
    input[type="date"]::-webkit-datetime-edit-fields-wrapper,
    input[type="date"]::-webkit-datetime-edit-text,
    input[type="date"]::-webkit-datetime-edit-month-field,
    input[type="date"]::-webkit-datetime-edit-day-field,
    input[type="date"]::-webkit-datetime-edit-year-field {
      color: #fff;
      -webkit-text-fill-color: #fff;
      text-align: center;
    }
    input[type="date"]::-webkit-datetime-edit { padding: 0; width: 100%; min-width: 100%; }
    input[type="date"], #perfDate, #recDate, #editDate { text-align: center; }
    .row { display: flex; gap: 8px; align-items: center; width: 100%; min-width: 0; max-width: 100%; margin-bottom: 12px; }
    .row > input { flex: 1 1 0; width: 0; margin: 0; min-width: 0; max-width: 100%; }
    .row > select { flex: 1 1 0; width: 0; margin: 0; min-width: 0; max-width: 100%; }
    .row > input[type="date"] { flex: 1 1 50%; width: auto !important; min-width: 9em !important; max-width: 100% !important; margin: 0; }
    .row .seg { flex: 0 0 132px; margin: 0; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center;
      background: var(--accent);
      color: #000;
      border: 0; border-radius: 16px;
      padding: 14px 16px; font-weight: 650;
      width: 100%;
      box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.55);
    }
    .btn-ghost { background: rgba(44, 44, 46, 0.85); color: var(--text); box-shadow: none; }
    .btn-danger { background: var(--danger); color: #fff; box-shadow: none; }
    .seg {
      display: flex;
      background: rgba(44, 44, 46, 0.72);
      border-radius: 12px;
      padding: 3px;
      margin-bottom: 12px;
      border: 0.5px solid rgba(255, 255, 255, 0.1);
    }
    .seg button { flex: 1; background: transparent; color: var(--muted); border: 0; border-radius: 9px; padding: 8px 6px; font-weight: 650; }
    .seg button.active { background: var(--accent); color: #000; }
    .ex-unit { flex: 0 0 132px; width: 132px; margin: 0; }
    .suggest-wrap { position: relative; }
    .ex-row { display: flex; gap: 8px; align-items: flex-start; }
    .ex-row .suggest-wrap { flex: 1; min-width: 0; }
    .ex-clear {
      flex: 0 0 46px;
      width: 46px;
      height: 46px;
      margin: 0 0 12px;
      border: 0.5px solid rgba(255,255,255,0.16);
      border-radius: 14px;
      background: rgba(44, 44, 46, 0.85);
      color: #d1d1d6;
      font-size: 22px;
      line-height: 1;
      padding: 0;
    }
    .suggest {
      position: absolute; left: 0; right: 0; top: calc(100% - 8px);
      background: #2c2c2e; border: 0.5px solid rgba(255,255,255,0.16);
      border-radius: 14px; z-index: 30; max-height: 196px; overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
      touch-action: pan-y;
      box-shadow: 0 10px 28px rgba(0,0,0,0.4);
    }
    .suggest button {
      display: block; width: 100%; text-align: left;
      background: transparent; color: var(--text); border: 0;
      border-bottom: 0.5px solid rgba(255,255,255,0.08);
      padding: 11px 14px; border-radius: 0;
    }
    .suggest button:last-child { border-bottom: 0; }
    .chip {
      background: rgba(44, 44, 46, 0.75);
      color: var(--text);
      border: 0.5px solid rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      padding: 7px 14px;
      font-size: 14px;
    }
    #chips { display: flex; flex-wrap: wrap; gap: 10px; margin: 6px 2px 12px; }
    .badge-new {
      display: inline-block;
      margin-left: 6px;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--accent);
      color: #000;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.03em;
      vertical-align: 1px;
    }
    #saveBtn { background: #30d158; color: #fff; border: 0; }
    .file-btn { position: relative; margin-bottom: 8px; }
    .file-btn .btn { margin: 0; pointer-events: none; }
    .file-btn input[type="file"] {
      position: absolute; inset: 0; width: 100%; height: 100%;
      margin: 0; opacity: 0.02; font-size: 16px; z-index: 2;
    }
    body::after {
      content: "";
      position: fixed;
      left: 0; right: 0; bottom: 0;
      height: var(--tab-gap);
      background: var(--bg-bot);
      z-index: 35;
      pointer-events: none;
    }
    .tabs {
      position: fixed;
      left: 50%;
      transform: translateX(-50%);
      width: min(448px, calc(100% - 20px));
      bottom: var(--tab-gap);
      height: var(--tab-h);
      display: flex;
      align-items: stretch;
      gap: 2px;
      padding: 4px;
      background: var(--bar);
      backdrop-filter: saturate(180%) blur(32px);
      -webkit-backdrop-filter: saturate(180%) blur(32px);
      border: 0.5px solid color-mix(in srgb, var(--accent) 45%, transparent);
      border-radius: 29px;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28), inset 0 0.5px 0 rgba(255, 255, 255, 0.28);
      z-index: 40;
    }
    .tabs button {
      flex: 1;
      height: auto;
      background: transparent;
      color: #d1d1d6;
      border: 0;
      padding: 2px 2px 1px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      font-size: 10px;
      font-weight: 650;
      line-height: 1;
      border-radius: 24px;
    }
    .tabs button i { font-size: 20px; line-height: 1; }
    .tabs button.active { color: #000; background: var(--accent); }
    .set { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 0.5px solid var(--line); }
    .sched-row { justify-content: flex-start; }
    .sched-name { flex: 1; min-width: 0; }
    .sched-last { margin-left: auto; white-space: nowrap; }
    .list-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
    .list-count { color: var(--muted); font-weight: 650; font-variant-numeric: tabular-nums; }
    #page-lists .btn { width: auto; flex: 0 0 auto; white-space: nowrap; }
    #page-lists > .back-settings { padding: 8px 14px; border-radius: 12px; }
    #sched .row > .btn { align-self: stretch; min-height: 46px; padding: 0 16px; }
    #sched .list-del { margin-left: auto; padding: 8px 12px; border-radius: 12px; }
    #sched .ex-del {
      flex: 0 0 32px; width: 32px; height: 32px; padding: 0;
      border-radius: 10px; font-size: 18px; line-height: 1;
    }
    .drag-handle {
      width: 28px;
      height: 28px;
      flex: 0 0 auto;
      border: 0;
      padding: 0;
      background:
        linear-gradient(currentColor, currentColor) 6px 7px / 14px 2px no-repeat,
        linear-gradient(currentColor, currentColor) 6px 13px / 14px 2px no-repeat,
        linear-gradient(currentColor, currentColor) 6px 19px / 14px 2px no-repeat;
      color: var(--muted);
      touch-action: none;
    }
    .sched-row.dragging { opacity: 0.45; }
    .set:last-child { border-bottom: 0; }
    .set .btn-ghost { width: auto; padding: 8px 12px; border-radius: 10px; border: 0.5px solid rgba(255,255,255,0.16); }
    .set .icon-btn {
      width: 36px;
      min-width: 36px;
      height: 36px;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
    }
    .ex-group { border-bottom: 0.5px solid var(--line); }
    .ex-group:last-child { border-bottom: 0; }
    .ex-toggle {
      display: flex;
      width: 100%;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 10px 0 2px;
      margin: 0;
      background: transparent;
      border: 0;
      color: inherit;
      text-align: left;
    }
    .ex-meta { display: inline-flex; align-items: center; gap: 8px; }
    .ex-name-row { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1 1 auto; flex-wrap: nowrap; }
    .ex-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ex-now { display: inline-flex; align-items: center; gap: 10px; flex: 0 0 auto; font-weight: 650; font-size: 14px; white-space: nowrap; }
    .ex-chevron {
      width: 8px;
      height: 8px;
      flex: 0 0 auto;
      border-right: 2px solid var(--muted);
      border-bottom: 2px solid var(--muted);
      transform: rotate(45deg);
    }
    .ex-group.open .ex-chevron { transform: rotate(-135deg); margin-top: 4px; }
    .ex-stat { display: block; text-align: left; padding: 1px 0 1px; }
    .ex-delta { display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; padding: 0 0 8px; font-weight: 700; font-size: 15px; }
    .ex-delta-label { color: var(--muted); font-weight: 560; font-size: 13px; }
    .ex-delta .up { color: #30d158; }
    .ex-delta .down { color: #ff453a; }
    .ex-body { display: none; }
    .ex-group.open .ex-body { display: block; }
    #fromList .accordion {
      border: 0.5px solid rgba(255, 255, 255, 0.14);
      border-radius: 12px;
      overflow: hidden;
    }
    #fromList .accordion .ex-group { border-bottom: 0.5px solid rgba(255, 255, 255, 0.14); background: transparent; }
    #fromList .accordion .ex-group:last-child { border-bottom: 0; }
    #fromList .accordion .ex-toggle {
      padding: 14px 16px;
      background: rgba(28, 28, 30, 0.35);
    }
    #fromList .accordion .ex-group.open > .ex-toggle {
      background: rgba(255, 255, 255, 0.06);
      box-shadow: inset 0 -0.5px 0 rgba(255, 255, 255, 0.1);
    }
    #fromList .accordion .ex-body { padding: 12px 16px 4px; }
    #fromList .accordion .ex-toggle > span:first-child {
      flex: 1 1 auto;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    #fromList .accordion .ex-meta { flex: 0 0 auto; max-width: 58%; }
    #fromList .accordion .ex-meta .muted {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .muted { color: var(--muted); font-size: 13px; }
    .body-tabs {
      display: flex;
      width: 100%;
      gap: 0;
      background: rgba(44, 44, 46, 0.8);
      border-radius: 12px;
      padding: 3px;
      margin: 0 0 12px;
    }
    .body-tabs .nav-item { flex: 1 1 0; display: flex; min-width: 0; }
    .body-tabs .nav-link {
      flex: 1;
      width: 100%;
      display: block;
      text-align: center;
      background: transparent;
      color: var(--muted);
      border: 0;
      border-radius: 9px;
      padding: 8px 4px;
      font-weight: 650;
    }
    .body-tabs .nav-link.active { background: var(--accent); color: #000; }
    .body-figure {
      position: relative;
      width: min(100%, 280px);
      margin: 0 auto;
      min-height: 80px;
    }
    .spin {
      width: 28px;
      height: 28px;
      margin: 48px auto;
      border: 3px solid rgba(255,255,255,0.18);
      border-top-color: var(--accent);
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .body-svg { width: 100%; height: auto; display: block; overflow: hidden; }
    .body-svg.is-off { display: none !important; }
    .body-region { stroke: none; pointer-events: none; fill: #8e8e93; fill-opacity: 0.92; }
    .body-region.hot { fill-opacity: 0.8; }
    .tab-pane { display: none !important; }
    .tab-pane.active { display: block !important; }
    .body-map, .body-col, .body-stage { position: relative; width: 100%; max-width: 100%; }
    .body-region.hot { fill-opacity: 0.78; }
    .swatches { display: flex; gap: 14px; align-items: center; margin: 0 0 16px; }
    .swatches button {
      width: 36px; height: 36px; border-radius: 50%;
      border: 2px solid transparent; padding: 0; flex: none;
      box-shadow: inset 0 0 0 1px rgba(255,255,255,0.25);
    }
    .swatches button[data-theme="red"] { background: #ff453a; }
    .swatches button[data-theme="green"] { background: #30d158; }
    .swatches button[data-theme="yellow"] { background: #ffd60a; }
    .swatches button[data-theme="blue"] { background: #0a84ff; }
    .swatches button[data-theme="orange"] { background: #ff9f0a; }
    .swatches button.active { border-color: #fff; box-shadow: 0 0 0 3px rgba(255,255,255,0.35); }
    .chip.on { background: var(--accent); color: #000; }
    .cmp-table { width: 100%; border-collapse: collapse; }
    .cmp-table td { padding: 10px 0; border-bottom: 0.5px solid var(--line); vertical-align: middle; }
    .cmp-table tr:last-child td { border-bottom: 0; }
    .cmp-table td:first-child { font-weight: 650; }
    .cmp-table td:last-child { text-align: right; }
    .cmp-val {
      display: block; margin-left: auto; width: auto;
      background: transparent; border: 0; padding: 2px 0;
      color: var(--accent); font-weight: 650; text-align: right;
    }
    .cmp-val.up { color: #30d158; }
    .cmp-val.down { color: #ff453a; }
    .body-lines { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .body-pct {
      position: absolute;
      width: 76px;
      padding: 4px 6px;
      border-radius: 8px;
      background: rgba(28, 28, 30, 0.9);
      border: 1px solid var(--line);
      color: var(--muted);
      font-size: 11px;
      font-weight: 700;
      text-align: center;
      line-height: 1.15;
    }
    .body-pct b, .body-pct small { display: block; }
    .body-pct small { font-size: 10px; font-weight: 600; margin-top: 1px; }
    .body-pct[data-side="left"] { left: 0; }
    .body-pct[data-side="right"] { right: 0; }
    .section-head { margin: 8px 4px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .section-head h2 { margin: 0; font-size: 20px; font-weight: 700; }
    .fold summary { cursor: pointer; list-style: none; }
    .fold summary::-webkit-details-marker { display: none; }
    .fold summary::after {
      content: "";
      width: 8px;
      height: 8px;
      border-right: 2px solid var(--muted);
      border-bottom: 2px solid var(--muted);
      transform: rotate(45deg);
    }
    .fold[open] summary::after { transform: rotate(-135deg); margin-top: 6px; }
    .link-btn {
      width: auto;
      border: 0;
      background: transparent;
      color: var(--accent);
      font-weight: 650;
      font-size: 14px;
      padding: 4px 0;
    }
    #perfDays {
      display: flex;
      flex-wrap: nowrap;
      gap: 8px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      margin: 0 0 12px;
    }
    #perfDays::-webkit-scrollbar { display: none; }
    #perfDays .chip { flex: 0 0 auto; }
    .toast {
      position: fixed;
      left: 50%;
      top: calc(62px + env(safe-area-inset-top));
      transform: translateX(-50%);
      z-index: 80;
      max-width: calc(100% - 32px);
      background: rgba(28, 28, 30, 0.94);
      color: #fff;
      border: 0.5px solid rgba(255,255,255,0.16);
      border-radius: 14px;
      padding: 10px 16px;
      font-weight: 650;
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }
    #chartRange, #chartMode { flex-wrap: wrap; }
    #chartRange button { flex: 1 1 18%; min-width: 56px; }
    #chartMode button { flex: 1; min-width: 0; padding-left: 4px; padding-right: 4px; }
    .chart-title { font-weight: 650; margin-bottom: 8px; }
    .muscle-table { width: 100%; border-collapse: collapse; }
    .muscle-table td { padding: 8px 0; border-bottom: 0.5px solid var(--line); }
    .muscle-table tr:last-child td { border-bottom: 0; }
    .muscle-table td:last-child { text-align: right; color: var(--accent); font-weight: 650; }
    .muscle-row { cursor: pointer; }
    .muscle-row.open td:first-child { color: var(--accent); }
    .muscle-detail td { text-align: left !important; color: var(--text) !important; font-weight: 500; padding-top: 0; }
    .muscle-ex { display: flex; justify-content: space-between; gap: 8px; padding: 4px 0 4px 10px; color: var(--muted); font-size: 13px; font-weight: 550; }
    .photo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .photo-card {
      display: flex; flex-direction: column; padding: 0; overflow: hidden;
      background: #1c1c1e; color: var(--text); text-align: left;
      border-radius: 16px; border: 2px solid transparent;
    }
    .photo-card.on { border-color: var(--accent); }
    .photo-card img { width: 100%; aspect-ratio: 1; object-fit: cover; background: #e4e4e8; display: block; }
    .photo-card b { display: block; padding: 8px 10px 10px; font-size: 14px; font-weight: 700; }
    .chart-groups { display: flex; gap: 8px; overflow-x: auto; margin: 0 0 12px; }
    .chart-groups .chip { flex: 0 0 auto; }
    .chart-dock { position: sticky; bottom: 8px; margin-top: 12px; z-index: 4; }
    .photo-picked { display: flex; gap: 12px; align-items: center; margin-bottom: 10px; }
    .photo-picked img { width: 64px; height: 64px; border-radius: 12px; object-fit: cover; background: #e4e4e8; }
    #logMode button { font-size: 14px; padding: 8px 4px; }

  `;
}
function appShell() {
    return `<header class="top"><h1 id="title">記錄</h1><button type="button" class="top-save" id="titleSave" aria-label="Save"><i class="bi bi-floppy"></i></button></header>
  <main class="pages">
    <section class="page active" id="page-log">
      <div class="seg" id="logMode">
        <button type="button" class="active" data-mode="add">新增</button>
        <button type="button" data-mode="list">從清單</button>
        <button type="button" data-mode="chart">圖表</button>
      </div>
      <div id="pane-add">
        <div class="card">
          <label data-i18n-key="date">訓練日期</label>
          <input id="sessionDate" type="date" />
          <label data-i18n-key="exercise">動作</label>
          <div class="ex-row">
            <div class="suggest-wrap">
              <input id="exercise" list="exerciseList" placeholder="臥推" autocomplete="off" />
              <div id="exerciseSuggest" class="suggest hidden"></div>
            </div>
            <button type="button" class="ex-clear" id="clearExercise" aria-label="Clear">×</button>
          </div>
          <datalist id="exerciseList"></datalist>
          <label><span data-i18n="weight">重量</span> <span class="muted" id="lastWeightHint"></span></label>
          <div class="row">
            <input id="weight" inputmode="decimal" placeholder="60" />
            <div class="seg" id="unitSeg" style="margin:0">
              <button type="button" class="active" data-unit="kg">kg</button>
              <button type="button" data-unit="lbs">lbs</button>
            </div>
          </div>
          <label data-i18n-key="reps">次數</label>
          <input id="reps" inputmode="numeric" placeholder="8" />
          <button type="button" class="btn" id="addBtn">新增組數</button>
        </div>
        <div class="muted" data-i18n-key="recent" style="margin-bottom:8px">常用動作</div>
        <div class="chips" id="chips"></div>
      </div>
      <div id="pane-list" class="hidden">
        <div class="card" id="fromList"></div>
      </div>
      <div id="pane-chart" class="hidden">
        <div class="chart-groups" id="chartGroups"></div>
        <div class="photo-grid" id="photoGrid"></div>
        <div class="card chart-dock hidden" id="chartDock">
          <div class="photo-picked">
            <img id="chartPreview" alt="" />
            <div>
              <b id="chartName"></b>
              <div class="muted" id="chartLast"></div>
            </div>
          </div>
          <div class="row">
            <input id="chartWeight" inputmode="decimal" placeholder="60" />
            <input id="chartReps" inputmode="numeric" placeholder="8" />
          </div>
          <button type="button" class="btn" id="chartAdd">新增組數</button>
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="muted" data-i18n-key="log" style="margin-bottom:8px">訓練日誌</div>
        <div id="logList"></div>
      </div>
    </section>
    <section class="page" id="page-perf">
      <div class="card" id="perfBodyMap"><section class="card-panel p-3 mb-4" id="perfBodyMapInner">
          <ul class="nav nav-pills body-tabs mb-3" id="perfBodyTabs" role="tablist">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" id="perf-body-front-btn" data-bs-toggle="pill" data-bs-target="#perf-body-front" type="button" role="tab" aria-controls="perf-body-front" aria-selected="true" data-i18n="bodyFront">正面</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="perf-body-back-btn" data-bs-toggle="pill" data-bs-target="#perf-body-back" type="button" role="tab" aria-controls="perf-body-back" aria-selected="false" data-i18n="bodyBack">背面</button>
            </li>
          </ul>
          <div class="tab-content">
            <div class="tab-pane fade show active" id="perf-body-front" role="tabpanel">
              <div class="body-map"><div class="body-col">
                <div class="body-stage" data-view="front">
                <div class="body-figure" data-src="bodies/map-perf-front.svg"></div>
                <span class="body-pct" data-side="left" data-part="shoulders"><b>0%</b><small data-i18n="partShoulders">肩</small></span>
                <span class="body-pct" data-side="left" data-part="biceps"><b>0%</b><small data-i18n="partBiceps">二頭</small></span>
                <span class="body-pct" data-side="left" data-part="quads"><b>0%</b><small data-i18n="partQuads">股四</small></span>
                <span class="body-pct" data-side="right" data-part="chest"><b>0%</b><small data-i18n="partChest">胸</small></span>
                <span class="body-pct" data-side="right" data-part="core"><b>0%</b><small data-i18n="partCore">核心</small></span>
                <span class="body-pct" data-side="right" data-part="calves"><b>0%</b><small data-i18n="partCalves">小腿</small></span>
                <svg class="body-lines" aria-hidden="true"></svg>
              </div>
            </div>
              </div></div>
            <div class="tab-pane fade" id="perf-body-back" role="tabpanel">
              <div class="body-map"><div class="body-col">
                <div class="body-stage" data-view="back">
                <div class="body-figure" data-src="bodies/map-perf-back.svg"></div>
                <span class="body-pct" data-side="left" data-part="traps"><b>0%</b><small data-i18n="partTraps">上背</small></span>
                <span class="body-pct" data-side="left" data-part="triceps"><b>0%</b><small data-i18n="partTriceps">三頭</small></span>
                <span class="body-pct" data-side="left" data-part="hamstrings"><b>0%</b><small data-i18n="partHamstrings">腿後</small></span>
                <span class="body-pct" data-side="right" data-part="shoulders"><b>0%</b><small data-i18n="partShoulders">肩</small></span>
                <span class="body-pct" data-side="right" data-part="back"><b>0%</b><small data-i18n="partBack">背</small></span>
                <span class="body-pct" data-side="right" data-part="glutes"><b>0%</b><small data-i18n="partGlutes">臀</small></span>
                <span class="body-pct" data-side="right" data-part="calves"><b>0%</b><small data-i18n="partCalves">小腿</small></span>
                <svg class="body-lines" aria-hidden="true"></svg>
              </div>
            </div>
              </div></div>
          </div>
          <div class="body-unmatched" id="perfBodyUnmatched"></div>
        </section>
      </div>
      <div class="card">
        <label data-i18n="date">日期</label>
        <div class="row">
          <button type="button" class="btn btn-ghost" id="perfPrev" style="flex:0 0 48px;width:48px;padding:12px 0">◀</button>
          <select id="perfDate"></select>
          <button type="button" class="btn btn-ghost" id="perfNext" style="flex:0 0 48px;width:48px;padding:12px 0">▶</button>
        </div>
        <div id="perfList"></div>
      </div>
    </section>
    <section class="page" id="page-charts">
      <div class="card" id="chartsBodyWrap"><section class="card-panel p-3 mb-4" id="chartsBodyMap">
          <ul class="nav nav-pills body-tabs mb-3" id="chartsBodyTabs" role="tablist">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" id="charts-body-front-btn" data-bs-toggle="pill" data-bs-target="#charts-body-front" type="button" role="tab" aria-controls="charts-body-front" aria-selected="true" data-i18n="bodyFront">正面</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="charts-body-back-btn" data-bs-toggle="pill" data-bs-target="#charts-body-back" type="button" role="tab" aria-controls="charts-body-back" aria-selected="false" data-i18n="bodyBack">背面</button>
            </li>
          </ul>
          <div class="tab-content">
            <div class="tab-pane fade show active" id="charts-body-front" role="tabpanel">
              <div class="body-map"><div class="body-col">
                <div class="body-stage" data-view="front">
                <div class="body-figure" data-src="bodies/map-charts-front.svg"></div>
                <span class="body-pct" data-side="left" data-part="shoulders"><b>0%</b><small data-i18n="partShoulders">肩</small></span>
                <span class="body-pct" data-side="left" data-part="biceps"><b>0%</b><small data-i18n="partBiceps">二頭</small></span>
                <span class="body-pct" data-side="left" data-part="quads"><b>0%</b><small data-i18n="partQuads">股四</small></span>
                <span class="body-pct" data-side="right" data-part="chest"><b>0%</b><small data-i18n="partChest">胸</small></span>
                <span class="body-pct" data-side="right" data-part="core"><b>0%</b><small data-i18n="partCore">核心</small></span>
                <span class="body-pct" data-side="right" data-part="calves"><b>0%</b><small data-i18n="partCalves">小腿</small></span>
                <svg class="body-lines" aria-hidden="true"></svg>
              </div>
            </div>
              </div></div>
            <div class="tab-pane fade" id="charts-body-back" role="tabpanel">
              <div class="body-map"><div class="body-col">
                <div class="body-stage" data-view="back">
                <div class="body-figure" data-src="bodies/map-charts-back.svg"></div>
                <span class="body-pct" data-side="left" data-part="traps"><b>0%</b><small data-i18n="partTraps">上背</small></span>
                <span class="body-pct" data-side="left" data-part="triceps"><b>0%</b><small data-i18n="partTriceps">三頭</small></span>
                <span class="body-pct" data-side="left" data-part="hamstrings"><b>0%</b><small data-i18n="partHamstrings">腿後</small></span>
                <span class="body-pct" data-side="right" data-part="shoulders"><b>0%</b><small data-i18n="partShoulders">肩</small></span>
                <span class="body-pct" data-side="right" data-part="back"><b>0%</b><small data-i18n="partBack">背</small></span>
                <span class="body-pct" data-side="right" data-part="glutes"><b>0%</b><small data-i18n="partGlutes">臀</small></span>
                <span class="body-pct" data-side="right" data-part="calves"><b>0%</b><small data-i18n="partCalves">小腿</small></span>
                <svg class="body-lines" aria-hidden="true"></svg>
              </div>
            </div>
              </div></div>
          </div>
          <div class="body-unmatched" id="chartsBodyUnmatched"></div>
        </section>
      </div>
      <div class="seg" id="chartRange">
        <button type="button" class="active" data-range="7" data-i18n="range7">7天</button>
        <button type="button" data-range="14" data-i18n="range14">14天</button>
        <button type="button" data-range="30" data-i18n="range30">30天</button>
        <button type="button" data-range="custom" data-i18n="rangeCustom">自訂</button>
      </div>
      <div class="card hidden" id="chartDates">
        <div class="row">
          <input id="chartFrom" type="date" />
          <input id="chartTo" type="date" />
        </div>
      </div>
      <div class="section-head"><h2 data-i18n="muscleSets">肌群組數</h2></div>
      <div class="card" id="muscleSets"></div>
      <div class="seg" id="chartMode">
        <button type="button" class="active" data-mode="weight" data-i18n="bestWeight">最高重量</button>
        <button type="button" data-mode="volume" data-i18n="volume">容量</button>
        <button type="button" data-mode="sets" data-i18n="setsChart">組數</button>
      </div>
      <div class="section-head"><h2 id="chartsHead">最高重量</h2></div>
      <div id="charts"></div>
    </section>
    <section class="page" id="page-set">
      <div class="section-head"><h2 data-i18n="secGeneral">一般</h2></div>
      <div class="card">
        <label data-i18n="lang">語言</label>
        <div class="seg" id="langSeg">
          <button type="button" class="active" data-lang="zh">繁中</button>
          <button type="button" data-lang="en">EN</button>
        </div>
        <label data-i18n="unit">單位</label>
        <div class="seg" id="setUnit">
          <button type="button" class="active" data-unit="kg">kg</button>
          <button type="button" data-unit="lbs">lbs</button>
        </div>
        <label data-i18n="gender">性別</label>
        <div class="seg" id="genderSeg">
          <button type="button" class="active" data-gender="male" data-i18n="male">男</button>
          <button type="button" data-gender="female" data-i18n="female">女</button>
        </div>
        <label data-i18n="theme">主題色</label>
        <div class="swatches" id="themeSeg">
          <button type="button" data-theme="red" aria-label="Red"></button>
          <button type="button" data-theme="green" aria-label="Green"></button>
          <button type="button" class="active" data-theme="yellow" aria-label="Yellow"></button>
          <button type="button" data-theme="blue" aria-label="Blue"></button>
          <button type="button" data-theme="orange" aria-label="Orange"></button>
        </div>
      </div>
      <div class="section-head"><h2 data-i18n="secData">資料</h2></div>
      <div class="card">
        <label data-i18n="file">檔案</label>
        <div class="seg" id="fileKind">
          <button type="button" class="active" data-kind="sqlite">SQLite</button>
          <button type="button" data-kind="json">JSON</button>
        </div>
        <div class="file-btn">
          <button type="button" class="btn btn-ghost" id="loadBtn">Load</button>
          <input id="importFile" type="file" />
        </div>
        <button type="button" class="btn btn-ghost" id="saveBtn">Save</button>
        <button type="button" class="btn btn-ghost" id="openRename" data-i18n="renameTitle" style="margin-top:8px">改動作名稱</button>
        <button type="button" class="btn btn-ghost" id="openRecords" data-i18n="editLog" style="margin-top:8px">編輯紀錄</button>
      </div>
      <div class="section-head"><h2 data-i18n="updateTitle">更新</h2></div>
      <div class="card">
        <button type="button" class="btn" id="updateBtn" data-i18n="updateBtn" style="margin:0">檢查更新</button>
      </div>
      <div class="section-head"><h2 data-i18n="lists">課表</h2></div>
      <div class="card">
        <button type="button" class="btn btn-ghost" id="openLists" data-i18n="lists" style="margin:0">課表</button>
      </div>
      <details class="fold">
        <summary class="section-head"><h2 data-i18n="secReset">重設</h2></summary>
        <div class="card">
          <button type="button" class="btn btn-danger" id="clearBtn" style="margin:0">全部重設</button>
        </div>
      </details>
    </section>
    <section class="page" id="page-rename">
      <button type="button" class="btn btn-ghost back-settings" data-i18n="back" style="margin-bottom:12px">返回</button>
      <div class="card">
        <label data-i18n="renameFrom">目前名稱</label>
        <select id="renameFrom"></select>
        <label data-i18n="renameTo">新名稱</label>
        <input id="renameTo" autocomplete="off" />
        <button type="button" class="btn" id="renameBtn" data-i18n="renameBtn">全部更改</button>
      </div>
    </section>
    <section class="page" id="page-records">
      <button type="button" class="btn btn-ghost back-settings" data-i18n="back" style="margin-bottom:12px">返回</button>
      <div class="card">
        <label data-i18n="date">日期</label>
        <div class="row">
          <button type="button" class="btn btn-ghost" id="recPrev" style="flex:0 0 48px;width:48px;padding:12px 0">◀</button>
          <select id="recDate"></select>
          <button type="button" class="btn btn-ghost" id="recNext" style="flex:0 0 48px;width:48px;padding:12px 0">▶</button>
        </div>
      </div>
      <div class="card" id="recordList" style="margin-top:12px"></div>
    </section>
    <section class="page" id="page-lists">
      <button type="button" class="btn btn-ghost back-settings" data-i18n="back" style="margin-bottom:12px">返回</button>
      <div class="card" id="sched"></div>
    </section>
  </main>
  <div id="editSheet" class="sheet hidden">
    <div class="sheet-card">
      <h2 data-i18n="edit">編輯</h2>
      <label data-i18n="date">日期</label>
      <input id="editDate" type="date" />
      <label data-i18n="exercise">動作</label>
      <input id="editExercise" list="exerciseList" autocomplete="off" />
      <label data-i18n="weight">重量</label>
      <input id="editWeight" inputmode="decimal" />
      <label data-i18n="reps">次數</label>
      <input id="editReps" inputmode="numeric" />
      <div class="row" style="margin:0">
        <button type="button" class="btn btn-ghost" id="editCancel" data-i18n="cancel">取消</button>
        <button type="button" class="btn" id="editSave" data-i18n="save">儲存</button>
      </div>
    </div>
  </div>
  <div id="toast" class="toast" hidden></div>
  <nav class="tabs">
    <button type="button" class="active" data-page="log"><i class="bi bi-plus-circle"></i>記錄</button>
    <button type="button" data-page="perf"><i class="bi bi-speedometer2"></i>表現</button>
    <button type="button" data-page="charts"><i class="bi bi-bar-chart"></i>圖表</button>
    <button type="button" data-page="set"><i class="bi bi-gear"></i>設定</button>
  </nav>
`;
}
function mountApp() {
    if (!document.getElementById("app-css")) {
        var style = document.createElement("style");
        style.id = "app-css";
        style.textContent = appCss();
        document.head.appendChild(style);
    }
    if (!document.getElementById("page-log")) {
        document.body.insertAdjacentHTML("afterbegin", appShell());
    }
}
(function () {
    mountApp();
    var gender = localStorage.getItem("workout-tracker-web-app.gender") || "male";
    var theme = localStorage.getItem("workout-tracker-web-app.theme") || "yellow";
    var THEMES = {
        red: { accent: "#ff453a", top: "#6b2418", mid: "#3a120c", bot: "#1c0a08", bar: "rgba(80, 24, 16, 0.62)" },
        green: { accent: "#30d158", top: "#1c5a28", mid: "#0e3016", bot: "#08180c", bar: "rgba(16, 60, 28, 0.62)" },
        yellow: { accent: "#ffd60a", top: "#8a6c16", mid: "#4a380c", bot: "#2a2208", bar: "rgba(58, 46, 8, 0.62)" },
        blue: { accent: "#0a84ff", top: "#1a3f7a", mid: "#0e2244", bot: "#081018", bar: "rgba(16, 36, 72, 0.62)" },
        orange: { accent: "#ff9f0a", top: "#7a4010", mid: "#3e2008", bot: "#1c1006", bar: "rgba(80, 40, 8, 0.62)" }
    };
    var chartRange = "7";
    var sqlDb = null;
    var SQL_LIB = null;
    var memoryStore = { sets: [] };
    var IDB_NAME = "workout-tracker-web-app";
    var IDB_STORE = "sqlite";
    var IDB_KEY = "sets";
    var SCHED = "workout-tracker-web-app.schedule.v1";
    var unit = localStorage.getItem("workout-tracker-web-app.unit") || "kg";
    var locale = localStorage.getItem("workout-tracker-web-app.locale") || "zh";
    var I18N = {
        zh: { title: "記錄", perf: "表現", charts: "圖表", set: "設定", add: "新增", fromList: "從清單", chartPick: "圖表", chartArms: "手臂", chartLegs: "腿", date: "訓練日期", exercise: "動作", weight: "重量", reps: "次數", addSet: "新增組數", recent: "常用動作", log: "訓練日誌", empty: "尚無紀錄", noList: "尚無課表", noExercises: "尚無動作", noData: "尚無資料", gender: "性別", male: "男", female: "女", lang: "語言", unit: "單位", clear: "全部重設", lists: "課表", load: "Load", save: "Save", bestWeight: "最高重量", volume: "容量", range7: "7天", range14: "14天", range30: "30天", range90: "90天", rangeAll: "全部", rangeCustom: "自訂", todaySummaryTitle: "動作摘要", todaySummaryHint: "點一下看變化", compareLast: "上次", bodyFront: "正面", bodyBack: "背面", muscleSets: "肌群組數", setsWord: "組", partChest: "胸", partBack: "背", partTraps: "上背", partShoulders: "肩", partBiceps: "二頭", partTriceps: "三頭", partCore: "核心", partQuads: "股四", partHamstrings: "腿後", partGlutes: "臀", partCalves: "小腿", bodyUnmatched: "未對應：{names}", other: "其他", vol: "容量", sets: "組", chartsEmptyRange: "無資料", chartsFail: "圖表失敗", todayPieEmpty: "無資料", theme: "主題色", red: "紅", green: "綠", yellow: "黃", blue: "藍", orange: "橙", edit: "編輯", del: "刪", noDay: "這天沒有紀錄", exportJson: "匯出 JSON", back: "返回", deleteList: "刪清單", addItem: "加", create: "建立", logOne: "記", lastTime: "上次", justNow: "剛剛", minAgo: "{n} 分鐘前", hourAgo: "{n} 小時前", dayAgo: "{n} 天前", confirmClear: "重設全部紀錄？", phExercise: "臥推", phWeight: "重量", phReps: "次數", phList: "清單名稱", cancel: "取消", secGeneral: "一般", secData: "資料", secReset: "重設", file: "檔案", setsChart: "組數", loaded: "已載入", saved: "已儲存", added: "已新增一組", loadFail: "無法載入", pullUpdate: "下拉更新", releaseUpdate: "放開以更新", updating: "更新中", newBadge: "新", renameTitle: "改動作名稱", renameFrom: "目前名稱", renameTo: "新名稱", renameBtn: "全部更改", renamed: "已更改", updateTitle: "更新", updateBtn: "檢查更新", editLog: "編輯紀錄", expandAll: "全部展開", collapseAll: "全部收合" },
        en: { title: "Log", perf: "Performance", charts: "Charts", set: "Settings", add: "Add", fromList: "From list", chartPick: "Chart", chartArms: "Arms", chartLegs: "Legs", date: "Session date", exercise: "Exercise", weight: "Weight", reps: "Reps", addSet: "Add set", recent: "Recent", log: "Workout log", empty: "No records", noList: "No lists", noExercises: "No exercises", noData: "No data", gender: "Gender", male: "Male", female: "Female", lang: "Language", unit: "Units", clear: "Reset all", lists: "Lists", load: "Load", save: "Save", bestWeight: "Best weight", volume: "Volume", range7: "7 days", range14: "14 days", range30: "30 days", range90: "90 days", rangeAll: "All", rangeCustom: "Custom", todaySummaryTitle: "Exercise summary", todaySummaryHint: "Tap to see the change", compareLast: "vs last", bodyFront: "Front", bodyBack: "Back", muscleSets: "Sets by muscle", setsWord: "sets", partChest: "Chest", partBack: "Back", partTraps: "Traps", partShoulders: "Shoulders", partBiceps: "Biceps", partTriceps: "Triceps", partCore: "Core", partQuads: "Quads", partHamstrings: "Hamstrings", partGlutes: "Glutes", partCalves: "Calves", bodyUnmatched: "Unmatched: {names}", other: "Other", vol: "Volume", sets: "sets", chartsEmptyRange: "No data", chartsFail: "Chart failed", todayPieEmpty: "No data", theme: "Theme", red: "Red", green: "Green", yellow: "Yellow", blue: "Blue", orange: "Orange", edit: "Edit", del: "Delete", noDay: "No records this day", exportJson: "Export JSON", back: "Back", deleteList: "Delete list", addItem: "Add", create: "Create", logOne: "Log", lastTime: "Last", justNow: "Just now", minAgo: "{n} min ago", hourAgo: "{n} hr ago", dayAgo: "{n} days ago", confirmClear: "Reset all records?", phExercise: "Bench press", phWeight: "Weight", phReps: "Reps", phList: "List name", cancel: "Cancel", secGeneral: "General", secData: "Data", secReset: "Reset", file: "File", setsChart: "Sets", loaded: "Loaded", saved: "Saved", added: "Set added", loadFail: "Could not load", pullUpdate: "Pull to update", releaseUpdate: "Release to update", updating: "Updating", newBadge: "NEW", renameTitle: "Rename exercise", renameFrom: "Current name", renameTo: "New name", renameBtn: "Rename all", renamed: "Renamed", updateTitle: "Update", updateBtn: "Check for updates", editLog: "Edit log", expandAll: "Expand all", collapseAll: "Collapse all" }
    };
    function syncChrome() {
        var pack = I18N[locale] || I18N.zh;
        var active = document.querySelector(".page.active");
        var pageId = active ? active.id.replace("page-", "") : "log";
        var titles = { log: pack.title, perf: pack.perf, charts: pack.charts, set: pack.set, lists: pack.lists, rename: pack.renameTitle, records: pack.editLog };
        var title = document.getElementById("title");
        if (title)
            title.textContent = titles[pageId] || pack.title;
        var saveIcon = document.getElementById("titleSave");
        if (saveIcon) {
            saveIcon.classList.toggle("hidden", pageId !== "log");
            saveIcon.setAttribute("aria-label", pack.save);
        }
    }
    function applyLang() {
        var t = I18N[locale] || I18N.zh;
        var set = function (id, text) { var el = document.getElementById(id); if (el)
            el.textContent = text; };
        syncChrome();
        document.querySelectorAll("#logMode button").forEach(function (b) {
            var mode = b.getAttribute("data-mode");
            b.textContent = mode === "list" ? t.fromList : mode === "chart" ? t.chartPick : t.add;
        });
        document.querySelectorAll(".tabs button").forEach(function (b) {
            var map = { log: t.title, perf: t.perf, charts: t.charts, set: t.set };
            var label = b.querySelector("span") || b;
            if (b.getAttribute("data-page") && map[b.getAttribute("data-page")]) {
                var icon = b.querySelector("i");
                b.innerHTML = "";
                if (icon)
                    b.appendChild(icon);
                b.appendChild(document.createTextNode(map[b.getAttribute("data-page")]));
            }
        });
        var saveIcon = document.getElementById("titleSave");
        if (saveIcon)
            saveIcon.setAttribute("aria-label", t.save);
        set("addBtn", t.addSet);
        set("chartAdd", t.addSet);
        if (document.getElementById("photoGrid"))
            renderPhotoChart();
        set("loadBtn", t.load);
        set("saveBtn", t.save);
        set("clearBtn", t.clear);
        var ex = document.getElementById("exercise");
        if (ex)
            ex.placeholder = t.phExercise;
        document.querySelectorAll("[data-i18n], [data-i18n-key]").forEach(function (el) {
            if (el.children && el.children.length)
                return;
            var k = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-key");
            if (k && t[k] != null)
                el.textContent = t[k];
        });
        document.querySelectorAll("#langSeg button").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-lang") === locale);
        });
    }
    var chartMode = "weight";
    var logMode = "add";
    var MUSCLE_DATA = { "exercises": { "直腿硬舉": ["back", "hamstrings", "glutes"], "高位划船": ["back", "traps"], "坐姿腿伸展": ["quads"], "cable hammer curl": ["biceps"], "槓桿划船": ["back"], "坐姿勾腳": ["calves"], "羅馬尼亞硬拉": ["back", "hamstrings", "glutes"], "3D 臀外展機": ["glutes"], "biceps curl": ["biceps"], "二頭肌彎舉": ["biceps"], "上胸推": ["chest", "shoulders"], "上斜推胸機": ["chest", "shoulders"], "坐姿胸推": ["chest"], "蝴蝶機夾胸": ["chest"], "坐姿捲腹": ["core"], "啞鈴二頭肌彎舉": ["biceps"], "啞鈴跨身錘式彎舉": ["biceps"], "啞鈴側飛鳥": ["shoulders"], "啞鈴肩推": ["shoulders"], "super high row": ["back", "traps"], "seated leg extension": ["quads"], "側平舉夾胸機": ["shoulders", "chest"], "二頭肌上拉": ["biceps"], "面拉": ["traps", "shoulders"], "坐式蹬腿機": ["quads", "glutes"], "腰部旋轉機": ["core"], "lying leg curl machine": ["hamstrings"], "肩推": ["shoulders"], "isolated front lat pulldown machine": ["back"], "3d multi abductor machine": ["glutes"], "上斜槓鈴划船": ["back"], "壺鈴擺盪": ["glutes", "hamstrings", "core"], "seated leg curl": ["hamstrings"], "坐姿划船": ["back"], "三頭肌下壓": ["triceps"], "滑輪下拉": ["back"], "過頭三頭肌伸展": ["triceps"], "bench press": ["chest", "shoulders", "triceps"], "barbell bench press": ["chest", "shoulders", "triceps"], "dumbbell bench press": ["chest", "shoulders", "triceps"], "incline bench press": ["chest", "shoulders"], "decline bench press": ["chest"], "chest press": ["chest", "shoulders", "triceps"], "incline chest press": ["chest", "shoulders"], "pec deck": ["chest"], "cable fly": ["chest"], "dumbbell fly": ["chest"], "push up": ["chest", "shoulders", "triceps"], "dip": ["chest", "triceps"], "chest dip": ["chest", "triceps"], "pull up": ["back", "biceps"], "chin up": ["back", "biceps"], "lat pulldown": ["back", "biceps"], "wide grip lat pulldown": ["back"], "close grip lat pulldown": ["back", "biceps"], "seated row": ["back", "biceps"], "cable row": ["back"], "barbell row": ["back", "biceps"], "bent over row": ["back", "biceps"], "dumbbell row": ["back", "biceps"], "one arm row": ["back", "biceps"], "t bar row": ["back"], "deadlift": ["back", "glutes", "hamstrings"], "romanian deadlift": ["back", "hamstrings", "glutes"], "straight leg deadlift": ["back", "hamstrings", "glutes"], "good morning": ["back", "hamstrings", "glutes"], "shrug": ["traps"], "face pull": ["traps", "shoulders"], "pullover": ["back", "chest"], "overhead press": ["shoulders", "triceps"], "military press": ["shoulders", "triceps"], "shoulder press": ["shoulders", "triceps"], "dumbbell shoulder press": ["shoulders", "triceps"], "arnold press": ["shoulders"], "lateral raise": ["shoulders"], "front raise": ["shoulders"], "rear delt fly": ["shoulders", "traps"], "reverse fly": ["shoulders", "traps"], "upright row": ["shoulders", "traps"], "bicep curl": ["biceps"], "barbell curl": ["biceps"], "dumbbell curl": ["biceps"], "hammer curl": ["biceps"], "preacher curl": ["biceps"], "concentration curl": ["biceps"], "cable curl": ["biceps"], "incline curl": ["biceps"], "tricep pushdown": ["triceps"], "tricep extension": ["triceps"], "overhead tricep extension": ["triceps"], "skull crusher": ["triceps"], "close grip bench press": ["triceps", "chest"], "tricep dip": ["triceps", "chest"], "kickback": ["triceps"], "squat": ["quads", "glutes"], "back squat": ["quads", "glutes"], "front squat": ["quads", "glutes", "core"], "goblet squat": ["quads", "glutes"], "hack squat": ["quads", "glutes"], "leg press": ["quads", "glutes"], "leg extension": ["quads"], "lunge": ["quads", "glutes"], "walking lunge": ["quads", "glutes"], "bulgarian split squat": ["quads", "glutes"], "step up": ["quads", "glutes"], "leg curl": ["hamstrings"], "lying leg curl": ["hamstrings"], "hip thrust": ["glutes", "hamstrings"], "glute bridge": ["glutes"], "cable kickback": ["glutes"], "hip abduction": ["glutes"], "hip adduction": ["glutes"], "calf raise": ["calves"], "seated calf raise": ["calves"], "standing calf raise": ["calves"], "plank": ["core"], "crunch": ["core"], "sit up": ["core"], "leg raise": ["core"], "hanging leg raise": ["core"], "russian twist": ["core"], "ab wheel": ["core"], "cable crunch": ["core"], "woodchop": ["core"], "kettlebell swing": ["glutes", "hamstrings", "core"], "臥推": ["chest", "shoulders", "triceps"], "槓鈴臥推": ["chest", "shoulders", "triceps"], "啞鈴臥推": ["chest", "shoulders", "triceps"], "上斜臥推": ["chest", "shoulders"], "下斜臥推": ["chest"], "胸推": ["chest", "shoulders", "triceps"], "上斜胸推": ["chest", "shoulders"], "夾胸": ["chest"], "滑輪夾胸": ["chest"], "啞鈴飛鳥": ["chest"], "伏地挺身": ["chest", "shoulders", "triceps"], "雙槓": ["chest", "triceps"], "引體向上": ["back", "biceps"], "反手引體": ["back", "biceps"], "寬握下拉": ["back"], "窄握下拉": ["back", "biceps"], "滑輪划船": ["back"], "槓鈴划船": ["back", "biceps"], "俯身划船": ["back", "biceps"], "啞鈴划船": ["back", "biceps"], "單臂划船": ["back", "biceps"], "硬舉": ["back", "glutes", "hamstrings"], "羅馬尼亞硬舉": ["back", "hamstrings", "glutes"], "早安式": ["back", "hamstrings", "glutes"], "聳肩": ["traps"], "上拉": ["back", "chest"], "軍事推舉": ["shoulders", "triceps"], "阿諾肩推": ["shoulders"], "側平舉": ["shoulders"], "前平舉": ["shoulders"], "後束飛鳥": ["shoulders", "traps"], "反向飛鳥": ["shoulders", "traps"], "直立划船": ["shoulders", "traps"], "二頭彎舉": ["biceps"], "槓鈴彎舉": ["biceps"], "啞鈴彎舉": ["biceps"], "錘式彎舉": ["biceps"], "牧師椅彎舉": ["biceps"], "集中彎舉": ["biceps"], "滑輪彎舉": ["biceps"], "上斜彎舉": ["biceps"], "三頭下壓": ["triceps"], "三頭伸展": ["triceps"], "過頭三頭伸展": ["triceps"], "窄握臥推": ["triceps", "chest"], "三頭屈伸": ["triceps"], "深蹲": ["quads", "glutes"], "背蹲": ["quads", "glutes"], "前蹲": ["quads", "glutes", "core"], "高腳杯深蹲": ["quads", "glutes"], "哈克深蹲": ["quads", "glutes"], "腿推": ["quads", "glutes"], "蹬腿": ["quads", "glutes"], "腿伸展": ["quads"], "弓步": ["quads", "glutes"], "行走弓步": ["quads", "glutes"], "保加利亞分腿蹲": ["quads", "glutes"], "登階": ["quads", "glutes"], "腿彎舉": ["hamstrings"], "俯臥腿彎舉": ["hamstrings"], "臀推": ["glutes", "hamstrings"], "臀橋": ["glutes"], "滑輪後踢": ["glutes"], "髖外展": ["glutes"], "髖內收": ["glutes"], "提踵": ["calves"], "坐姿提踵": ["calves"], "站姿提踵": ["calves"], "平板支撐": ["core"], "捲腹": ["core"], "仰臥起坐": ["core"], "抬腿": ["core"], "懸垂抬腿": ["core"], "俄羅斯轉體": ["core"], "健腹輪": ["core"], "滑輪捲腹": ["core"], "伐木": ["core"], "二頭肌彎舉機": ["biceps"] }, "keywords": { "chest": ["bench", "chest press", "chest", "pec", "pec deck", "flye", "fly", "push-up", "pushup", "push up", "dip", "臥推", "胸推", "夾胸", "上胸", "伏地挺身", "飛鳥"], "back": ["row", "pull-up", "pullup", "pull up", "pulldown", "lat", "deadlift", "划船", "引體", "引体", "下拉", "硬舉", "硬拉", "pullover", "high row", "上拉"], "traps": ["face pull", "facepull", "face-pull", "shrug", "trap", "面拉", "臉拉", "聳肩", "斜方", "upright row"], "shoulders": ["shoulder", "ohp", "overhead press", "lateral", "側飛", "側平舉", "front raise", "rear delt", "reverse fly", "military", "upright", "肩推", "推舉", "前平舉", "後束", "面拉", "臉拉", "upright row", "側飛鳥"], "biceps": ["bicep", "biceps", "hammer curl", "preacher", "curl", "彎舉", "二頭", "二頭上拉"], "triceps": ["tricep", "triceps", "skull", "pushdown", "overhead extension", "三頭", "臂屈伸", "下壓", "過頭", "伸展"], "core": ["plank", "crunch", "abs", "core", "sit-up", "situp", "腹", "核心", "仰臥", "平板", "捲腹", "卷腹", "twist", "旋轉", "擺盪", "swing", "健腹", "leg raise", "woodchop"], "quads": ["squat", "lunge", "leg press", "leg extension", "hack", "bulgarian", "深蹲", "弓步", "腿推", "股四", "腿伸", "蹬腿", "登階", "腿伸展"], "hamstrings": ["leg curl", "hamstring", "rdl", "romanian", "good morning", "腿彎", "腿後", "腿后", "硬舉", "硬拉"], "glutes": ["hip thrust", "glute", "kickback", "abductor", "臀", "橋式", "深蹲", "硬舉", "硬拉", "蹬腿", "擺盪", "swing", "髖", "abduction", "adduction"], "calves": ["calf", "calves", "小腿", "提踵"] } };
    var BODY_PARTS = [
        { id: "chest", label: "partChest" },
        { id: "back", label: "partBack" },
        { id: "traps", label: "partTraps" },
        { id: "shoulders", label: "partShoulders" },
        { id: "biceps", label: "partBiceps" },
        { id: "triceps", label: "partTriceps" },
        { id: "core", label: "partCore" },
        { id: "quads", label: "partQuads" },
        { id: "hamstrings", label: "partHamstrings" },
        { id: "glutes", label: "partGlutes" },
        { id: "calves", label: "partCalves" }
    ];
    function loadMuscleData() {
        return fetch("muscles.json", { cache: "no-store" }).then(function (res) {
            if (!res.ok)
                throw new Error("muscles");
            return res.json();
        }).then(function (data) {
            if (data && (data.exercises || data.keywords))
                MUSCLE_DATA = data;
        }).catch(function () {
            return fetch("./muscles.json", { cache: "reload" }).then(function (res) {
                if (!res.ok)
                    throw new Error("muscles");
                return res.json();
            }).then(function (data) {
                if (data && (data.exercises || data.keywords))
                    MUSCLE_DATA = data;
            });
        }).catch(function () { });
    }
    function normName(value) {
        return String(value || "").trim().toLowerCase()
            .replace(/[\uFF01-\uFF5E]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0); })
            .replace(/\([^)]*\)|（[^）]*）/g, " ")
            .replace(/[_./,+]+/g, " ")
            .replace(/[-–—]+/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }
    function stemName(value) {
        return normName(value).replace(/(?:\s+(?:machine|器械|機器|機))$/g, "").trim();
    }
    function foldPlural(value, vocab) {
        return normName(value).split(" ").map(function (word) {
            if (word.length > 2 && word.charAt(word.length - 1) === "s" && vocab[word.slice(0, -1)])
                return word.slice(0, -1);
            return word;
        }).join(" ");
    }
    function indexOfPhrase(text, word) {
        if (!text || !word)
            return -1;
        if (/[\u3400-\u9fff]/.test(word))
            return text.indexOf(word);
        var safe = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        var found = new RegExp("(^|[^a-z0-9])" + safe + "(?![a-z0-9])", "i").exec(text);
        return found ? found.index + found[1].length : -1;
    }
    function muscleIndex() {
        if (muscleIndex.cache && muscleIndex.token === MUSCLE_DATA)
            return muscleIndex.cache;
        var exact = {};
        var vocab = {};
        Object.keys(MUSCLE_DATA.exercises || {}).forEach(function (key) {
            var name = normName(key);
            if (!name || exact[name])
                return;
            exact[name] = (MUSCLE_DATA.exercises[key] || []).slice();
            name.split(" ").forEach(function (word) { if (word)
                vocab[word] = 1; });
        });
        var phrases = [];
        Object.keys(MUSCLE_DATA.keywords || {}).forEach(function (id) {
            (MUSCLE_DATA.keywords[id] || []).forEach(function (word) {
                var name = normName(word);
                if (!name)
                    return;
                phrases.push({ id: id, word: name });
                name.split(" ").forEach(function (part) { if (part)
                    vocab[part] = 1; });
            });
        });
        var exactPhrases = Object.keys(exact).sort(function (a, b) { return b.length - a.length; });
        muscleIndex.cache = { exact: exact, phrases: phrases, exactPhrases: exactPhrases, vocab: vocab };
        muscleIndex.token = MUSCLE_DATA;
        return muscleIndex.cache;
    }
    function lookupExact(text) {
        var idx = muscleIndex();
        var folded = foldPlural(text, idx.vocab);
        return idx.exact[text] || idx.exact[stemName(text)] || idx.exact[folded] || idx.exact[stemName(folded)] || null;
    }
    function matchSpans(text) {
        var idx = muscleIndex();
        var spans = [];
        idx.exactPhrases.forEach(function (phrase) {
            if (phrase.length < 2)
                return;
            var at = indexOfPhrase(text, phrase);
            if (at < 0)
                return;
            spans.push({ start: at, end: at + phrase.length, len: phrase.length, parts: idx.exact[phrase] });
        });
        idx.phrases.forEach(function (phrase) {
            var at = indexOfPhrase(text, phrase.word);
            if (at < 0)
                return;
            spans.push({ start: at, end: at + phrase.word.length, len: phrase.word.length, parts: [phrase.id] });
        });
        spans.sort(function (a, b) { return b.len - a.len || a.start - b.start; });
        var chosen = [];
        spans.forEach(function (span) {
            if (chosen.some(function (kept) { return span.start < kept.end && kept.start < span.end; }))
                return;
            chosen.push(span);
        });
        var hits = [];
        chosen.forEach(function (span) {
            span.parts.forEach(function (id) { if (hits.indexOf(id) === -1)
                hits.push(id); });
        });
        return hits;
    }
    function classifyBodyParts(name) {
        var text = normName(name);
        if (!classifyBodyParts.cache || classifyBodyParts.token !== MUSCLE_DATA) {
            classifyBodyParts.cache = {};
            classifyBodyParts.token = MUSCLE_DATA;
        }
        if (Object.prototype.hasOwnProperty.call(classifyBodyParts.cache, text))
            return classifyBodyParts.cache[text];
        var exact = lookupExact(text);
        var hits = exact ? exact.slice() : matchSpans(text);
        if (!hits.length) {
            var folded = foldPlural(text, muscleIndex().vocab);
            if (folded !== text)
                hits = matchSpans(folded);
        }
        classifyBodyParts.cache[text] = hits;
        return hits;
    }
    function muscleWeights(count) {
        if (count <= 1)
            return [1];
        if (count === 2)
            return [0.7, 0.3];
        if (count === 3)
            return [0.6, 0.25, 0.15];
        if (count === 4)
            return [0.5, 0.24, 0.16, 0.1];
        var rest = 0.5 / (count - 1);
        var weights = [0.5];
        for (var i = 1; i < count; i++)
            weights.push(rest);
        return weights;
    }
    function bodyColor(amount, max) {
        if (!amount || !max)
            return "#8e8e93";
        var t = Math.max(0.12, Math.min(1, amount / max));
        var light = [255, 186, 176];
        var dark = [92, 8, 8];
        var r = Math.round(light[0] + (dark[0] - light[0]) * t);
        var g = Math.round(light[1] + (dark[1] - light[1]) * t);
        var b = Math.round(light[2] + (dark[2] - light[2]) * t);
        return "rgb(" + r + "," + g + "," + b + ")";
    }
    function renderBodyMap(sets, root) {
        var scope = root || document;
        var totals = {};
        var unmatched = {};
        var grand = 0;
        BODY_PARTS.forEach(function (part) { totals[part.id] = 0; });
        sets.forEach(function (set) {
            var volume = (Number(set.weight) || 0) * (Number(set.reps) || 0);
            if (volume <= 0)
                volume = Number(set.reps) || 1;
            var parts = classifyBodyParts(set.exercise);
            if (!parts.length) {
                unmatched[String(set.exercise || "").trim()] = true;
                return;
            }
            var weights = muscleWeights(parts.length);
            var weightSum = 0;
            weights.forEach(function (weight) { weightSum += weight; });
            parts.forEach(function (id, index) { totals[id] += volume * (weights[index] / weightSum); });
            grand += volume;
        });
        var pct = {};
        var maxVol = 0;
        BODY_PARTS.forEach(function (part) { if (totals[part.id] > maxVol)
            maxVol = totals[part.id]; });
        BODY_PARTS.forEach(function (part) { pct[part.id] = grand > 0 ? Math.round((totals[part.id] / grand) * 100) : 0; });
        var names = Object.keys(unmatched).filter(Boolean);
        var stampParts = [];
        BODY_PARTS.forEach(function (part) { stampParts.push(part.id + ":" + Math.round(totals[part.id] || 0)); });
        var stamp = gender + "|" + stampParts.join(",") + "|" + names.join(",");
        if (scope.getAttribute && scope.getAttribute("data-stamp") === stamp && scope.querySelector(".body-lines path")) {
            layoutBodyLines(scope, stamp);
            return;
        }
        BODY_PARTS.forEach(function (part) {
            scope.querySelectorAll('.body-region[data-part="' + part.id + '"]').forEach(function (node) {
                var color = bodyColor(totals[part.id], maxVol);
                node.setAttribute("fill", color);
                node.style.fill = color;
                node.style.fillOpacity = totals[part.id] > 0 ? "0.86" : "0.92";
                node.classList.toggle("hot", totals[part.id] > 0);
            });
        });
        scope.querySelectorAll(".body-glow").forEach(function (el) {
            var id = el.getAttribute("data-glow");
            el.classList.toggle("on", (pct[id] || 0) > 0);
        });
        scope.querySelectorAll(".body-pct").forEach(function (el) {
            var id = el.getAttribute("data-part");
            var value = pct[id] || 0;
            var strong = el.querySelector("b");
            if (strong)
                strong.textContent = value + "%";
            else
                el.textContent = value + "%";
            el.classList.toggle("on", value > 0);
        });
        var box = scope.querySelector(".body-unmatched");
        if (box) {
            box.textContent = names.length ? t("bodyUnmatched", { names: names.join(", ") }) : "";
        }
        layoutBodyLines(scope, stamp);
        if (scope.setAttribute && scope.querySelector(".body-lines path"))
            scope.setAttribute("data-stamp", stamp);
    }
    function layoutBodyLines(root, stamp) {
        var scope = root || document;
        scope.querySelectorAll(".body-stage").forEach(function (stage) {
            var svg = stage.querySelector(".body-lines");
            var art = stage.querySelector(".body-svg:not(.is-off)");
            if (!svg || !art)
                return;
            var sr = stage.getBoundingClientRect();
            if (!sr.width || !sr.height)
                return;
            var laid = (stamp || "") + "|" + (stage.getAttribute("data-view") || "") + "|" + Math.round(sr.width);
            if (stage.getAttribute("data-laid") === laid && svg.querySelector("path"))
                return;
            svg.setAttribute("viewBox", "0 0 " + sr.width + " " + sr.height);
            var regions = {};
            art.querySelectorAll(".body-region").forEach(function (node) {
                var id = node.getAttribute("data-part");
                var r = node.getBoundingClientRect();
                if (!r.width || !r.height)
                    return;
                var box = { left: r.left - sr.left, right: r.right - sr.left, top: r.top - sr.top, bottom: r.bottom - sr.top };
                if (!regions[id])
                    regions[id] = [];
                regions[id].push(box);
            });
            var sides = { left: [], right: [] };
            stage.querySelectorAll(".body-pct").forEach(function (label) {
                var id = label.getAttribute("data-part");
                var boxes = regions[id];
                if (!boxes)
                    return;
                var side = label.getAttribute("data-side") === "left" ? "left" : "right";
                var cy = 0;
                boxes.forEach(function (b) { cy += (b.top + b.bottom) / 2; });
                sides[side].push({ label: label, id: id, y: cy / boxes.length });
            });
            ["left", "right"].forEach(function (side) {
                var items = sides[side].sort(function (a, b) { return a.y - b.y; });
                var gap = 8;
                items.forEach(function (item) {
                    item.h = item.label.offsetHeight || 44;
                    item.y = item.y - item.h / 2;
                });
                for (var i = 1; i < items.length; i++) {
                    var need = items[i - 1].y + items[i - 1].h + gap;
                    if (items[i].y < need)
                        items[i].y = need;
                }
                var last = items[items.length - 1];
                if (last && last.y + last.h > sr.height - 4) {
                    var shift = last.y + last.h - (sr.height - 4);
                    for (var j = items.length - 1; j >= 0; j--) {
                        items[j].y -= shift;
                        if (j > 0 && items[j].y < items[j - 1].y + items[j - 1].h + gap)
                            items[j - 1].y = items[j].y - items[j - 1].h - gap;
                    }
                }
                if (items.length && items[0].y < 4) {
                    var down = 4 - items[0].y;
                    items.forEach(function (item) { item.y += down; });
                }
                items.forEach(function (item) { item.label.style.top = Math.round(item.y) + "px"; });
            });
            var markup = "";
            stage.querySelectorAll(".body-pct").forEach(function (label) {
                var id = label.getAttribute("data-part");
                var boxes = regions[id];
                if (!boxes)
                    return;
                var lr = label.getBoundingClientRect();
                var onLeft = label.getAttribute("data-side") === "left";
                var lx = onLeft ? (lr.right - sr.left) : (lr.left - sr.left);
                var ly = lr.top - sr.top + lr.height / 2;
                var best = null;
                boxes.forEach(function (b) {
                    var edgeX = onLeft ? b.left : b.right;
                    var edgeY = Math.max(b.top, Math.min(b.bottom, ly));
                    var dist = Math.abs(edgeX - lx);
                    if (!best || dist < best.dist)
                        best = { x: edgeX, y: edgeY, dist: dist };
                });
                if (!best)
                    return;
                var elbow = onLeft ? Math.min(best.x - 6, lx + 10) : Math.max(best.x + 6, lx - 10);
                var on = label.classList.contains("on");
                var stroke = on ? "rgba(255,255,255,0.72)" : "#6d6d72";
                var fill = on ? "rgba(255,255,255,0.85)" : "#6d6d72";
                markup += "<path d=\"M" + best.x + " " + best.y + " L" + elbow + " " + best.y + " L" + lx + " " + ly + "\" fill=\"none\" stroke=\"" + stroke + "\" stroke-width=\"1.4\"/>";
                markup += "<circle cx=\"" + best.x + "\" cy=\"" + best.y + "\" r=\"3.5\" fill=\"" + fill + "\"/>";
            });
            svg.innerHTML = markup;
            stage.setAttribute("data-laid", laid);
        });
    }
    function todayPieSeries(sets, index) {
        var day = viewDate();
        var byName = {};
        sets.forEach(function (set) {
            if (set.date !== day)
                return;
            var name = String(set.exercise || "").trim();
            if (!name)
                return;
            var key = name.toLowerCase();
            if (!byName[key])
                byName[key] = { name: name, volume: 0, sets: 0 };
            byName[key].volume += (Number(set.weight) || 0) * (Number(set.reps) || 0);
            byName[key].sets += 1;
        });
        var lookup = index || sessionIndex(sets);
        return Object.keys(byName).sort(function (a, b) {
            return byName[b].volume - byName[a].volume;
        }).map(function (key) {
            var row = byName[key];
            var prev = previousFromIndex(lookup, row.name, day);
            row.prevVolume = prev ? prev.volume : null;
            row.prevSets = prev ? prev.sets : null;
            row.changePct = volumeChangePct(row.volume, row.prevVolume);
            row.setsChangePct = volumeChangePct(row.sets, row.prevSets);
            return row;
        });
    }
    function pieRows(rows) {
        if (rows.length <= 10)
            return rows;
        var head = rows.slice(0, 10);
        var rest = rows.slice(10);
        var other = rest.reduce(function (acc, row) {
            acc.volume += row.volume;
            acc.sets += row.sets;
            return acc;
        }, { name: t("other"), volume: 0, sets: 0 });
        head.push(other);
        return head;
    }
    function pieOptions(rows) {
        var series = rows.map(function (row) {
            var volume = Number(row.volume) || 0;
            if (volume > 0)
                return Number(round1(fromKg(volume))) || volume;
            return Number(row.sets) || 1;
        });
        return {
            chart: {
                type: "pie",
                height: 280,
                width: "100%",
                background: "transparent",
                toolbar: { show: false },
                fontFamily: "Noto Sans TC, PingFang TC, Microsoft JhengHei, Segoe UI, sans-serif",
                animations: { enabled: false }
            },
            theme: { mode: "dark" },
            colors: ["#3dff9a", "#2bd4ff", "#ffc857", "#ff5d73", "#c084fc", "#fb923c", "#67e8f9", "#f472b6"],
            labels: rows.map(function (row) { return row.name; }),
            series: series,
            legend: {
                position: "bottom",
                labels: { colors: "#8b9bb0" }
            },
            stroke: { width: 1, colors: ["#0b0f14"] },
            dataLabels: {
                enabled: true,
                style: { fontSize: "12px", fontWeight: 700 }
            },
            tooltip: {
                theme: "dark",
                y: {
                    formatter: function (value, opts) {
                        var row = rows[opts.seriesIndex];
                        return formatVolume(row.volume) + " " + t("vol") + " · " + row.sets + " " + t("sets");
                    }
                }
            }
        };
    }
    function rangePieSeries(sets) {
        var byName = {};
        sets.forEach(function (set) {
            var name = String(set.exercise || "").trim();
            if (!name)
                return;
            var key = name.toLowerCase();
            if (!byName[key])
                byName[key] = { name: name, volume: 0, sets: 0 };
            byName[key].volume += (Number(set.weight) || 0) * (Number(set.reps) || 0);
            byName[key].sets += 1;
        });
        return Object.keys(byName).sort(function (a, b) {
            return byName[b].volume - byName[a].volume;
        }).map(function (key) { return byName[key]; });
    }
    function renderRangePie(sets) {
        var mount = document.getElementById("rangePieMount");
        if (!mount)
            return;
        var rows = pieRows(rangePieSeries(sets));
        if (!rows.length) {
            mount.innerHTML = "<div class=\"empty-state\">" + escapeHtml(t("chartsEmptyRange")) + "</div>";
            return;
        }
        if (typeof ApexCharts === "undefined") {
            mount.innerHTML = "<div class=\"empty-state\">" + escapeHtml(t("chartsFail")) + "</div>";
            return;
        }
        mount.innerHTML = "";
        var chart = new ApexCharts(mount, pieOptions(rows));
        chart.render();
        chartInstances.push(chart);
    }
    function renderTodayPie(sets) {
        var mount = document.getElementById("todayPieMount");
        if (!mount)
            return;
        destroyCharts();
        var rows = pieRows(todayPieSeries(sets)).filter(function (row) {
            return (Number(row.volume) || 0) > 0 || (Number(row.sets) || 0) > 0;
        });
        if (!rows.length) {
            mount.innerHTML = "<div class=\"empty-state\">" + escapeHtml(t("todayPieEmpty")) + "</div>";
            todayDirty = false;
            return;
        }
        if (typeof ApexCharts === "undefined") {
            mount.innerHTML = "<div class=\"empty-state\">" + escapeHtml(t("chartsFail")) + "</div>";
            todayDirty = false;
            return;
        }
        mount.innerHTML = "";
        var chart = new ApexCharts(mount, pieOptions(rows));
        chart.render().then(function () {
            try {
                chart.resize();
            }
            catch (err) { }
        });
        chartInstances.push(chart);
        todayDirty = false;
    }
    function t(key, vars) {
        var pack = ((typeof I18N !== "undefined" && (I18N[locale] || I18N.zh)) || {});
        var s = pack[key] != null ? pack[key] : key;
        if (vars)
            Object.keys(vars).forEach(function (k) { s = String(s).replace("{" + k + "}", String(vars[k])); });
        return s;
    }
    function escapeHtml(s) {
        return String(s || "").replace(/[&<>\"]/g, function (c) {
            if (c === "&")
                return "\u0026amp;";
            if (c === "<")
                return "\u003c";
            if (c === ">")
                return "\u003e";
            return "\u0022";
        });
    }
    function updateBodyMaps() {
        var page = document.querySelector(".page.active");
        var id = page ? page.id : "";
        var sets = memoryStore.sets;
        if (id === "page-perf") {
            var perfDate = document.getElementById("perfDate").value || today();
            var perfSets = [];
            for (var i = 0; i < sets.length; i++)
                if (sets[i].date === perfDate)
                    perfSets.push(sets[i]);
            renderBodyMap(perfSets, document.getElementById("perfBodyMap"));
        }
        else if (id === "page-charts") {
            var ranged = [];
            for (var j = 0; j < sets.length; j++)
                if (inRange(sets[j].date))
                    ranged.push(sets[j]);
            renderBodyMap(ranged, document.getElementById("chartsBodyMap"));
        }
    }
    function idbOpen() {
        return new Promise(function (resolve, reject) {
            var req = indexedDB.open(IDB_NAME, 1);
            req.onupgradeneeded = function () {
                if (!req.result.objectStoreNames.contains(IDB_STORE))
                    req.result.createObjectStore(IDB_STORE);
            };
            req.onsuccess = function () { resolve(req.result); };
            req.onerror = function () { reject(req.error); };
        });
    }
    function idbGet() {
        return idbOpen().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(IDB_STORE, "readonly");
                var req = tx.objectStore(IDB_STORE).get(IDB_KEY);
                req.onsuccess = function () { resolve(req.result || null); };
                req.onerror = function () { reject(req.error); };
            });
        });
    }
    function idbPut(bytes) {
        return idbOpen().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction(IDB_STORE, "readwrite");
                tx.objectStore(IDB_STORE).put(bytes, IDB_KEY);
                tx.oncomplete = function () { resolve(); };
                tx.onerror = function () { reject(tx.error); };
            });
        });
    }
    function ensureSchema() {
        sqlDb.run("CREATE TABLE IF NOT EXISTS sets (id TEXT PRIMARY KEY, exercise TEXT NOT NULL, weight REAL NOT NULL, reps INTEGER NOT NULL, date TEXT NOT NULL, created_at INTEGER NOT NULL)");
        sqlDb.run("CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
    }
    function normalizeLists(raw) {
        if (!Array.isArray(raw))
            return [];
        return raw.map(function (item) {
            if (!item || typeof item !== "object")
                return null;
            var exercises = Array.isArray(item.exercises) ? item.exercises.map(function (n) { return String(n || "").trim(); }).filter(Boolean) : [];
            return { name: String(item.name || "List"), exercises: exercises };
        }).filter(Boolean);
    }
    function writeListsSql(lists) {
        if (!sqlDb)
            return;
        ensureSchema();
        sqlDb.run("INSERT OR REPLACE INTO meta (key, value) VALUES ('lists', ?)", [JSON.stringify(normalizeLists(lists))]);
    }
    function readListsSql() {
        if (!sqlDb)
            return null;
        try {
            var stmt = sqlDb.prepare("SELECT value FROM meta WHERE key = 'lists'");
            var found = stmt.step();
            var value = found ? stmt.getAsObject().value : null;
            stmt.free();
            if (value == null)
                return null;
            var data = JSON.parse(String(value));
            return Array.isArray(data) ? normalizeLists(data) : null;
        }
        catch (e) {
            return null;
        }
    }
    function rowsFromSql() {
        if (!sqlDb)
            return [];
        var stmt = sqlDb.prepare("SELECT id, exercise, weight, reps, date, created_at FROM sets");
        var rows = [];
        while (stmt.step()) {
            var row = stmt.getAsObject();
            rows.push({ id: String(row.id), exercise: String(row.exercise || ""), weight: Number(row.weight) || 0, reps: Number(row.reps) || 0, date: String(row.date || ""), createdAt: Number(row.created_at) || 0 });
        }
        stmt.free();
        return rows;
    }
    function replaceSqlSets(sets) {
        if (!sqlDb)
            return false;
        sqlDb.run("BEGIN");
        sqlDb.run("DELETE FROM sets");
        var stmt = sqlDb.prepare("INSERT INTO sets (id, exercise, weight, reps, date, created_at) VALUES (?, ?, ?, ?, ?, ?)");
        sets.forEach(function (set) {
            stmt.run([String(set.id), String(set.exercise || ""), Number(set.weight) || 0, Math.floor(Number(set.reps) || 0), String(set.date || ""), Number(set.createdAt) || Date.now()]);
        });
        stmt.free();
        sqlDb.run("COMMIT");
        return true;
    }
    var persistTimer = 0;
    function flushSql() {
        if (!sqlDb)
            return;
        clearTimeout(persistTimer);
        persistTimer = 0;
        try {
            replaceSqlSets(memoryStore.sets);
            writeListsSql(loadSched());
            idbPut(sqlDb.export());
        }
        catch (e) { }
    }
    function persistSql() {
        if (!sqlDb)
            return;
        clearTimeout(persistTimer);
        persistTimer = setTimeout(flushSql, 400);
    }
    function loadSets() { return memoryStore.sets.slice(); }
    var setIndex = null;
    var setIndexRev = 0;
    function invalidateSets() {
        setIndex = null;
        setIndexRev++;
    }
    function rememberSets(sets) {
        memoryStore.sets = (sets || []).slice();
        invalidateSets();
    }
    function indexSets() {
        if (setIndex)
            return setIndex;
        var sets = memoryStore.sets;
        var byDate = {};
        var first = {};
        var bucket = {};
        var named = {};
        var latest = [];
        for (var i = 0; i < sets.length; i++) {
            var s = sets[i];
            var date = s.date || "";
            if (date) {
                if (!byDate[date])
                    byDate[date] = [];
                byDate[date].push(s);
            }
            var raw = String(s.exercise || "").trim();
            var key = raw.toLowerCase();
            if (!key)
                continue;
            if (!named[key])
                named[key] = raw;
            if (!first[key] || (date && date < first[key]))
                first[key] = date;
            if (date) {
                if (!bucket[key])
                    bucket[key] = {};
                if (!bucket[key][date])
                    bucket[key][date] = { date: date, sets: 0, vol: 0, best: 0 };
                var stat = bucket[key][date];
                var weight = Number(s.weight) || 0;
                stat.sets++;
                stat.vol += weight * (Number(s.reps) || 0);
                if (weight > stat.best)
                    stat.best = weight;
            }
            latest.push({ name: raw, at: Number(s.createdAt) || 0, date: date });
        }
        var history = {};
        Object.keys(bucket).forEach(function (key) {
            history[key] = Object.keys(bucket[key]).sort().map(function (day) { return bucket[key][day]; });
        });
        latest.sort(function (a, b) {
            if (b.at !== a.at)
                return b.at - a.at;
            return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
        });
        var recent = [];
        var seenRecent = {};
        latest.forEach(function (row) {
            var key = row.name.toLowerCase();
            if (!seenRecent[key]) {
                seenRecent[key] = 1;
                recent.push(row.name);
            }
        });
        setIndex = {
            byDate: byDate,
            dates: Object.keys(byDate).sort(),
            first: first,
            history: history,
            recent: recent,
            names: Object.keys(named).map(function (key) { return named[key]; })
        };
        return setIndex;
    }
    function saveSets(sets) {
        rememberSets(sets);
        if (sqlDb)
            persistSql();
        else {
            try {
                localStorage.setItem("workout-tracker-web-app.sets.v1", JSON.stringify(sets));
            }
            catch (e) { }
        }
    }
    function loadScript(src) {
        if (!loadScript.cache)
            loadScript.cache = {};
        if (loadScript.cache[src])
            return loadScript.cache[src];
        loadScript.cache[src] = new Promise(function (resolve, reject) {
            var s = document.createElement("script");
            s.src = src;
            s.async = true;
            s.onload = function () { resolve(); };
            s.onerror = function () { loadScript.cache[src] = null; reject(new Error(src)); };
            document.head.appendChild(s);
        });
        return loadScript.cache[src];
    }
    function ensureMaps(root) {
        if (!root)
            return Promise.resolve();
        var figures = root.querySelectorAll(".body-figure[data-src]");
        var pending = [];
        figures.forEach(function (fig) {
            if (fig.getAttribute("data-loaded") === "done")
                return;
            if (fig._promise) {
                pending.push(fig._promise);
                return;
            }
            fig.innerHTML = '<div class="spin"></div>';
            var p = fetch(fig.getAttribute("data-src")).then(function (r) {
                if (!r.ok)
                    throw new Error("map");
                return r.text();
            }).then(function (html) {
                var parsed = new DOMParser().parseFromString("<div id=\"map-root\">" + html + "</div>", "text/html");
                var root = parsed.getElementById("map-root");
                fig.innerHTML = "";
                if (root)
                    while (root.firstChild)
                        fig.appendChild(root.firstChild);
                fig.setAttribute("data-loaded", "done");
                applyGender();
            }).catch(function () {
                fig.innerHTML = "";
                fig.removeAttribute("data-loaded");
                fig._promise = null;
            });
            fig._promise = p;
            pending.push(p);
        });
        return Promise.all(pending);
    }
    function hideBoot() {
        var boot = document.getElementById("boot");
        if (boot)
            boot.classList.add("hidden");
    }
    function initSql() {
        if (typeof initSqlJs !== "function")
            return Promise.resolve();
        return initSqlJs({ locateFile: function (f) { return "vendor/" + f; } }).then(function (SQL) {
            SQL_LIB = SQL;
            return idbGet().catch(function () { return null; }).then(function (saved) {
                sqlDb = saved ? new SQL.Database(new Uint8Array(saved)) : new SQL.Database();
                ensureSchema();
                var rows = rowsFromSql();
                if (rows.length)
                    rememberSets(rows);
                else {
                    try {
                        var legacy = JSON.parse(localStorage.getItem("workout-tracker-web-app.sets.v1") || "[]");
                        if (Array.isArray(legacy) && legacy.length) {
                            rememberSets(legacy);
                            replaceSqlSets(legacy);
                            persistSql();
                        }
                    }
                    catch (e) { }
                }
            });
        }).catch(function () { sqlDb = null; });
    }
    function loadSched() {
        try {
            var raw = JSON.parse(localStorage.getItem(SCHED) || "[]");
            if (Array.isArray(raw) && raw.length && typeof raw[0] === "string") {
                return [{ name: "List", exercises: raw }];
            }
            return Array.isArray(raw) ? raw : [];
        }
        catch (e) {
            return [];
        }
    }
    function saveSched(lists) {
        var clean = normalizeLists(lists);
        localStorage.setItem(SCHED, JSON.stringify(clean));
        try {
            writeListsSql(clean);
            persistSql();
        }
        catch (e) { }
    }
    function applyRenames() {
        function renamed(name) {
            var raw = String(name || "").trim();
            var lower = raw.toLowerCase();
            if (raw === "二頭肌彎舉" || lower === "biceps curl")
                return "二頭肌彎舉機";
            if (raw === "上胸推" || lower === "incline chest press")
                return "上斜推胸機";
            return "";
        }
        var sets = memoryStore.sets;
        var setChanged = false;
        for (var i = 0; i < sets.length; i++) {
            var next = renamed(sets[i].exercise);
            if (next) {
                sets[i].exercise = next;
                setChanged = true;
            }
        }
        if (setChanged)
            saveSets(sets);
        var lists = loadSched();
        var listChanged = false;
        lists.forEach(function (list) {
            (list.exercises || []).forEach(function (name, index) {
                var next = renamed(name);
                if (next) {
                    list.exercises[index] = next;
                    listChanged = true;
                }
            });
        });
        if (listChanged)
            saveSched(lists);
    }
    function today() {
        var d = new Date();
        var m = String(d.getMonth() + 1).padStart(2, "0");
        var day = String(d.getDate()).padStart(2, "0");
        return d.getFullYear() + "-" + m + "-" + day;
    }
    function toKg(v) { return unit === "lbs" ? Number(v) / 2.20462 : Number(v); }
    function fromKg(v) { return unit === "lbs" ? Number(v) * 2.20462 : Number(v); }
    function fmt(v) { return (Math.round(fromKg(v) * 10) / 10) + " " + unit; }
    function lastSession(exercise, beforeDate) {
        var name = String(exercise || "").trim().toLowerCase();
        if (!name || !beforeDate)
            return null;
        var rows = indexSets().history[name];
        if (!rows || !rows.length)
            return null;
        var lo = 0;
        var hi = rows.length - 1;
        var found = -1;
        while (lo <= hi) {
            var mid = (lo + hi) >> 1;
            if (rows[mid].date < beforeDate) {
                found = mid;
                lo = mid + 1;
            }
            else
                hi = mid - 1;
        }
        return found < 0 ? null : rows[found];
    }
    function deltaLine(sets, vol, prev) {
        if (!prev || !prev.sets)
            return "";
        var setDiff = sets - prev.sets;
        var volPct = prev.vol ? Math.round(((vol - prev.vol) / prev.vol) * 100) : 0;
        function bit(n, suffix) {
            var cls = n > 0 ? "up" : n < 0 ? "down" : "";
            return "<span class=\"" + cls + "\">" + (n > 0 ? "+" : "") + n + (suffix || "") + "</span>";
        }
        return "<div class=\"ex-delta\"><span class=\"ex-delta-label\">" + t("compareLast") + "</span>" + bit(setDiff) + bit(volPct, "%") + "</div>";
    }
    function lastWeightFor(exercise, excludeDate) {
        var name = String(exercise || "").trim().toLowerCase();
        if (!name)
            return null;
        var rows = indexSets().history[name];
        if (!rows)
            return null;
        var best = null;
        var bestDate = "";
        for (var i = 0; i < rows.length; i++) {
            var row = rows[i];
            if (!row.date || (excludeDate && row.date >= excludeDate))
                continue;
            if (!bestDate || row.date > bestDate) {
                bestDate = row.date;
                best = row.best;
            }
        }
        return best;
    }
    function showSuggest() {
        var box = document.getElementById("exerciseSuggest");
        var input = document.getElementById("exercise");
        if (!box || !input)
            return;
        var q = input.value.trim().toLowerCase();
        var hits = unique(loadSets()).filter(function (n) {
            return !q || n.toLowerCase().indexOf(q) !== -1;
        }).slice(0, 30);
        if (!hits.length) {
            box.classList.add("hidden");
            box.innerHTML = "";
            return;
        }
        box.innerHTML = hits.map(function (n) {
            return "<button type=\"button\" data-pick=\"" + escapeHtml(n) + "\">" + escapeHtml(n) + "</button>";
        }).join("");
        box.classList.remove("hidden");
    }
    function hideSuggest() {
        var box = document.getElementById("exerciseSuggest");
        if (box)
            box.classList.add("hidden");
    }
    function updateLastHint() {
        var hint = document.getElementById("lastWeightHint");
        if (!hint)
            return;
        var w = lastWeightFor(document.getElementById("exercise").value, document.getElementById("sessionDate").value);
        hint.textContent = w == null ? "" : t("lastTime") + " " + fmt(w);
    }
    function timeAgo(ts) {
        var d = Date.now() - (Number(ts) || 0);
        var m = Math.floor(d / 60000);
        if (m < 1)
            return t("justNow");
        if (m < 60)
            return t("minAgo", { n: m });
        var h = Math.floor(m / 60);
        if (h < 24)
            return t("hourAgo", { n: h });
        return t("dayAgo", { n: Math.floor(h / 24) });
    }
    function applyGender() {
        document.querySelectorAll(".body-svg").forEach(function (el) {
            var g = el.getAttribute("data-gender");
            var hide = !!g && g !== gender;
            el.classList.toggle("is-off", hide);
            el.style.display = hide ? "none" : "block";
        });
        document.querySelectorAll("#genderSeg button").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-gender") === gender);
        });
    }
    function applyTheme() {
        var pack = THEMES[theme] || THEMES.yellow;
        var root = document.documentElement.style;
        root.setProperty("--accent", pack.accent);
        root.setProperty("--bg-top", pack.top);
        root.setProperty("--bg-mid", pack.mid);
        root.setProperty("--bg-bot", pack.bot);
        root.setProperty("--bar", pack.bar);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta)
            meta.setAttribute("content", pack.bot);
        document.querySelectorAll("#themeSeg button").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-theme") === theme);
        });
    }
    function inRange(date) {
        var day = String(date || "").slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day))
            return false;
        if (chartRange === "custom") {
            var fromEl = document.getElementById("chartFrom");
            var toEl = document.getElementById("chartTo");
            var from = fromEl && fromEl.value;
            var to = toEl && toEl.value;
            if (from && day < from)
                return false;
            if (to && day > to)
                return false;
            return true;
        }
        var days = Number(chartRange) || 7;
        var now = new Date();
        var cut = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1));
        var m = String(cut.getMonth() + 1).padStart(2, "0");
        var d = String(cut.getDate()).padStart(2, "0");
        return day >= cut.getFullYear() + "-" + m + "-" + d;
    }
    function localDay(d) {
        var m = String(d.getMonth() + 1).padStart(2, "0");
        var day = String(d.getDate()).padStart(2, "0");
        return d.getFullYear() + "-" + m + "-" + day;
    }
    function recentNames(sets) {
        if (!sets || sets.length === memoryStore.sets.length)
            return indexSets().recent.slice();
        var ordered = sets.slice().sort(function (a, b) {
            var ta = Number(a.createdAt) || 0;
            var tb = Number(b.createdAt) || 0;
            if (tb !== ta)
                return tb - ta;
            return String(b.date || "").localeCompare(String(a.date || ""));
        });
        var seen = {}, out = [];
        ordered.forEach(function (s) {
            var n = String(s.exercise || "").trim();
            if (n && !seen[n.toLowerCase()]) {
                seen[n.toLowerCase()] = 1;
                out.push(n);
            }
        });
        return out;
    }
    function unique(sets) {
        if (!sets || sets.length === memoryStore.sets.length)
            return indexSets().names.slice();
        var seen = {}, out = [];
        sets.forEach(function (s) {
            var n = String(s.exercise || "").trim();
            if (n && !seen[n.toLowerCase()]) {
                seen[n.toLowerCase()] = 1;
                out.push(n);
            }
        });
        return out;
    }
    function renderRenameList() {
        var sel = document.getElementById("renameFrom");
        if (!sel)
            return;
        var current = sel.value;
        var names = unique(loadSets());
        sel.innerHTML = names.length
            ? names.map(function (n) { return "<option value=\"" + escapeHtml(n) + "\">" + escapeHtml(n) + "</option>"; }).join("")
            : "<option value=\"\">" + escapeHtml(t("noData")) + "</option>";
        if (current && names.indexOf(current) !== -1)
            sel.value = current;
    }
    function newMark(map, exercise, date) {
        var name = String(exercise || "").trim().toLowerCase();
        if (!name || !date)
            return "";
        return map[name] && map[name] < date ? "" : "<span class=\"badge-new\">" + escapeHtml(t("newBadge")) + "</span>";
    }
    function firstDates(sets) {
        if (!sets || sets.length === memoryStore.sets.length)
            return indexSets().first;
        var map = {};
        sets.forEach(function (s) {
            var n = String(s.exercise || "").trim().toLowerCase();
            if (!n || !s.date)
                return;
            if (!map[n] || s.date < map[n])
                map[n] = s.date;
        });
        return map;
    }
    function activePage() {
        var page = document.querySelector(".page.active");
        return page ? page.id : "page-log";
    }
    function paint(el, stamp, html) {
        if (!el || el.getAttribute("data-stamp") === stamp)
            return;
        el.innerHTML = html;
        el.setAttribute("data-stamp", stamp);
    }
    function renderLog() {
        var idx = indexSets();
        var date = document.getElementById("sessionDate").value || today();
        var stamp = setIndexRev + "|" + date + "|" + unit + "|" + locale;
        var day = idx.byDate[date] || [];
        paint(document.getElementById("logList"), stamp, day.length
            ? groupedLog(day, date, idx.first, { openLatest: true, time: true, desc: true })
            : "<div class=\"muted\">" + t("empty") + "</div>");
        var names = idx.recent;
        paint(document.getElementById("chips"), stamp, names.slice(0, 12).map(function (n) {
            return "<button class=\"chip\" data-chip=\"" + escapeHtml(n) + "\">" + escapeHtml(n) + "</button>";
        }).join(""));
        paint(document.getElementById("exerciseList"), stamp, names.map(function (n) {
            return "<option value=\"" + escapeHtml(n) + "\">";
        }).join(""));
        updateLastHint();
        if (logMode === "list")
            renderFromList();
    }
    function render() {
        safe(function () {
            var pageId = activePage();
            if (pageId === "page-log")
                renderLog();
            else if (pageId === "page-perf") {
                safe(renderPerf);
                ensureMaps(document.getElementById("perfBodyMap")).then(function () { safe(updateBodyMaps); });
            }
            else if (pageId === "page-charts") {
                ensureMaps(document.getElementById("chartsBodyMap")).then(function () { safe(updateBodyMaps); });
                safe(renderCharts);
            }
            else if (pageId === "page-set" || pageId === "page-lists")
                safe(renderSched);
            else if (pageId === "page-rename")
                safe(renderRenameList);
            else if (pageId === "page-records")
                safe(renderRecords);
        });
    }
    var perfReady = false;
    function trainedDates() {
        return indexSets().dates.slice();
    }
    function groupedLog(list, date, first, opts) {
        opts = opts || {};
        var groups = {};
        var order = [];
        var latestKey = "";
        var latestAt = -1;
        list.forEach(function (s) {
            var k = s.exercise || "";
            if (!groups[k]) {
                groups[k] = [];
                order.push(k);
            }
            groups[k].push(s);
            var at = Number(s.createdAt) || 0;
            if (at >= latestAt) {
                latestAt = at;
                latestKey = k;
            }
        });
        if (opts.desc) {
            order.sort(function (a, b) {
                var aa = 0, bb = 0;
                groups[a].forEach(function (s) { aa = Math.max(aa, Number(s.createdAt) || 0); });
                groups[b].forEach(function (s) { bb = Math.max(bb, Number(s.createdAt) || 0); });
                return bb - aa;
            });
        }
        var html = order.map(function (k) {
            var rows = groups[k].slice();
            if (opts.desc)
                rows.sort(function (a, b) { return (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0); });
            var open = opts.openLatest ? k === latestKey : false;
            var vol = 0;
            rows.forEach(function (s) { vol += (Number(s.weight) || 0) * (Number(s.reps) || 0); });
            var body = rows.map(function (s) {
                if (!opts.time)
                    return "<div class=\"set\"><div class=\"muted\">" + fmt(s.weight) + " × " + s.reps + "</div></div>";
                return "<div class=\"set\"><div class=\"muted\">" + fmt(s.weight) + " × " + s.reps + "</div><span class=\"muted\" data-ago=\"" + (s.createdAt || 0) + "\">" + timeAgo(s.createdAt) + "</span></div>";
            }).join("");
            var name = "<b>" + escapeHtml(k) + "</b>" + newMark(first, k, date);
            var openCls = open ? " open" : "";
            if (opts.compare) {
                var prev = lastSession(k, date);
                return "<div class=\"ex-group" + openCls + "\"><div class=\"ex-head\">" +
                    "<button type=\"button\" class=\"ex-toggle\"><span>" + name + "</span><span class=\"ex-chevron\"></span></button>" +
                    deltaLine(rows.length, vol, prev) +
                    "</div><div class=\"ex-body\">" + body + "</div></div>";
            }
            return "<div class=\"ex-group" + openCls + "\">" +
                "<button type=\"button\" class=\"ex-toggle\"><span>" + name + "</span><span class=\"ex-meta\"><span class=\"muted\">" + rows.length + " " + t("setsWord") + "</span><span class=\"ex-chevron\"></span></span></button>" +
                "<div class=\"ex-body\">" + body + "</div></div>";
        }).join("");
        return opts.accordion ? "<div class=\"accordion\">" + html + "</div>" : html;
    }
    function renderPerf() {
        var el = document.getElementById("perfDate");
        var dates = trainedDates();
        if (!perfReady) {
            perfReady = true;
            if (dates.length)
                el.value = dates[dates.length - 1];
        }
        var date = (el && el.value) || (dates.length ? dates[dates.length - 1] : today());
        if (dates.length && dates.indexOf(date) === -1)
            date = dates[dates.length - 1];
        if (el) {
            var options = dates.slice().reverse();
            var dateKey = dates.join(",");
            if (el.getAttribute("data-stamp") !== dateKey) {
                el.innerHTML = (options.length ? options : [date]).map(function (d) {
                    return "<option value=\"" + d + "\">" + d + "</option>";
                }).join("");
                el.setAttribute("data-stamp", dateKey);
            }
            el.value = date;
        }
        var sets = indexSets().byDate[date] || [];
        paint(document.getElementById("perfList"), setIndexRev + "|" + date + "|" + unit + "|" + locale, sets.length
            ? groupedLog(sets, date, indexSets().first, { compare: true })
            : "<div class=\"muted\">" + t("noDay") + "</div>");
    }
    function shiftPerf(dir) {
        var dates = trainedDates();
        var el = document.getElementById("perfDate");
        var cur = el.value || today();
        var next = "";
        if (dir < 0) {
            for (var i = dates.length - 1; i >= 0; i--)
                if (dates[i] < cur) {
                    next = dates[i];
                    break;
                }
        }
        else {
            for (var j = 0; j < dates.length; j++)
                if (dates[j] > cur) {
                    next = dates[j];
                    break;
                }
        }
        if (!next)
            return;
        el.value = next;
        renderPerf();
        updateBodyMaps();
    }
    var editingId = null;
    function closeEdit() {
        editingId = null;
        var sheet = document.getElementById("editSheet");
        if (sheet)
            sheet.classList.add("hidden");
    }
    function editSet(id) {
        var s = loadSets().filter(function (x) { return x.id === id; })[0];
        if (!s)
            return;
        editingId = id;
        document.getElementById("editDate").value = s.date || today();
        document.getElementById("editExercise").value = s.exercise || "";
        document.getElementById("editWeight").value = String(Math.round(fromKg(s.weight) * 10) / 10);
        document.getElementById("editReps").value = String(s.reps);
        document.getElementById("editSheet").classList.remove("hidden");
    }
    function htmlEscape(s) {
        return String(s || "").replace(/[&<>\"]/g, function (c) {
            if (c === "&")
                return "\u0026amp;";
            if (c === "<")
                return "\u003c";
            if (c === ">")
                return "\u003e";
            return "\u0022";
        });
    }
    var exUnits = {};
    try {
        exUnits = JSON.parse(localStorage.getItem("workout-tracker-web-app.exUnit") || "{}") || {};
    }
    catch (e) {
        exUnits = {};
    }
    function unitFor(name) {
        var key = String(name || "").trim().toLowerCase();
        var saved = exUnits[key];
        return saved === "lbs" || saved === "kg" ? saved : unit;
    }
    function setExerciseUnit(name, next) {
        if (next !== "kg" && next !== "lbs")
            return;
        var key = String(name || "").trim().toLowerCase();
        exUnits[key] = next;
        localStorage.setItem("workout-tracker-web-app.exUnit", JSON.stringify(exUnits));
        document.querySelectorAll("[data-xn]").forEach(function (b) {
            if (String(b.getAttribute("data-xn") || "").trim().toLowerCase() !== key)
                return;
            b.classList.toggle("active", b.getAttribute("data-xu") === next);
        });
        document.querySelectorAll("[data-last-for]").forEach(function (el) {
            if (String(el.getAttribute("data-last-for") || "").trim().toLowerCase() !== key)
                return;
            el.textContent = lastWeightText(name);
        });
    }
    function fmtAs(kg, u) {
        var n = u === "lbs" ? Number(kg) * 2.20462 : Number(kg);
        return (Math.round(n * 10) / 10) + " " + u;
    }
    function toKgAs(v, u) {
        return u === "lbs" ? Number(v) / 2.20462 : Number(v);
    }
    function exerciseUnitSwitch(name) {
        var u = unitFor(name);
        var enc = htmlEscape(name);
        return "<div class=\"seg ex-unit\"><button type=\"button\" data-xu=\"kg\" data-xn=\"" + enc + "\"" + (u === "kg" ? " class=\"active\"" : "") + ">kg</button><button type=\"button\" data-xu=\"lbs\" data-xn=\"" + enc + "\"" + (u === "lbs" ? " class=\"active\"" : "") + ">lbs</button></div>";
    }
    function lastWeightText(name) {
        var dateEl = document.getElementById("sessionDate");
        var day = (dateEl && dateEl.value) || today();
        var w = lastWeightFor(name, day);
        return w == null ? "" : t("lastTime") + " " + fmtAs(w, unitFor(name));
    }
    function showListSuggest(input) {
        var box = input.parentNode && input.parentNode.querySelector(".list-suggest");
        if (!box)
            return;
        document.querySelectorAll(".list-suggest").forEach(function (el) {
            if (el !== box) {
                el.classList.add("hidden");
                el.innerHTML = "";
            }
        });
        var q = input.value.trim().toLowerCase();
        var hits = unique(loadSets()).filter(function (n) {
            return !q || n.toLowerCase().indexOf(q) !== -1;
        }).slice(0, 30);
        if (!hits.length) {
            box.classList.add("hidden");
            box.innerHTML = "";
            return;
        }
        box.innerHTML = hits.map(function (n) {
            return "<button type=\"button\" data-list-pick=\"" + htmlEscape(n) + "\">" + htmlEscape(n) + "</button>";
        }).join("");
        box.classList.remove("hidden");
    }
    function renderSched() {
        var lists = loadSched();
        var html = lists.map(function (item, i) {
            var rows = (item.exercises || []).map(function (n, j) {
                var label = htmlEscape(n);
                var last = lastWeightText(n);
                return "<div class=\"set sched-row\" data-list=\"" + i + "\"><button type=\"button\" class=\"drag-handle\" aria-label=\"Move\"></button><span class=\"sched-name\">" + label + "</span>" +
                    (last ? "<span class=\"muted sched-last\" data-last-for=\"" + label + "\">" + htmlEscape(last) + "</span>" : "") +
                    exerciseUnitSwitch(n) +
                    "<button type=\"button\" class=\"btn btn-ghost ex-del\" data-sx=\"" + i + ":" + j + "\">×</button></div>";
            }).join("") || "<div class=\"muted\">" + t("noExercises") + "</div>";
            var count = (item.exercises || []).length;
            return "<div style=\"margin-bottom:16px\"><div class=\"list-head\"><b>" + htmlEscape(item.name) + "</b><span class=\"list-count\">" + count + "</span>" +
                "<button type=\"button\" class=\"btn btn-ghost list-del\" data-sl=\"" + i + "\">" + t("deleteList") + "</button></div>" + rows +
                "<div class=\"row\"><div class=\"suggest-wrap\" style=\"flex:1;min-width:0\"><input data-se=\"" + i + "\" placeholder=\"" + t("phExercise") + "\" autocomplete=\"off\" /><div class=\"suggest list-suggest hidden\"></div></div><button type=\"button\" class=\"btn\" data-sa=\"" + i + "\">" + t("addItem") + "</button></div></div>";
        }).join("");
        document.getElementById("sched").innerHTML = html +
            "<div class=\"row\"><input id=\"newList\" placeholder=\"" + t("phList") + "\" /><button type=\"button\" class=\"btn\" id=\"addList\">" + t("create") + "</button></div>";
    }
    function renderFromList() {
        var host = document.getElementById("fromList");
        if (!host)
            return;
        var lists = loadSched();
        var idx = window.__li || 0;
        if (!lists[idx])
            idx = 0;
        var chosen = lists[idx];
        var dateEl = document.getElementById("sessionDate");
        var stamp = setIndexRev + "|" + ((dateEl && dateEl.value) || "") + "|" + unit + "|" + locale + "|" + idx + "|" + (chosen ? (chosen.exercises || []).join("\n") : "") + "|" + JSON.stringify(exUnits);
        if (host.getAttribute("data-stamp") === stamp)
            return;
        var savedOpen = {};
        var savedW = {};
        var savedR = {};
        var hadRows = !!host.querySelector(".ex-group");
        host.querySelectorAll(".ex-group").forEach(function (g) {
            var btn = g.querySelector("[data-ln]");
            var key = btn ? btn.getAttribute("data-ln") : "";
            if (!key)
                return;
            if (g.classList.contains("open"))
                savedOpen[key] = 1;
            var w = g.querySelector("[data-lw]");
            var r = g.querySelector("[data-lr]");
            if (w)
                savedW[key] = w.value;
            if (r)
                savedR[key] = r.value;
        });
        if (!lists.length) {
            host.innerHTML = "<div class=\"muted\">" + (I18N[locale] || I18N.zh).noList + "</div>";
            host.setAttribute("data-stamp", stamp);
            return;
        }
        window.__li = idx;
        var opts = lists.map(function (l, i) {
            return "<option value=\"" + i + "\"" + (i === idx ? " selected" : "") + ">" + l.name + "</option>";
        }).join("");
        var rows = (lists[idx].exercises || []).map(function (n, i) {
            var last = lastWeightText(n);
            var open = hadRows ? !!savedOpen[n] : i === 0;
            var wv = Object.prototype.hasOwnProperty.call(savedW, n) ? savedW[n] : "";
            var rv = Object.prototype.hasOwnProperty.call(savedR, n) ? savedR[n] : "";
            return { n: n, i: i, last: last, open: open, wv: wv, rv: rv };
        });
        if (rows.length && !rows.some(function (row) { return row.open; }))
            rows[0].open = true;
        var htmlRows = rows.map(function (row) {
            return "<div class=\"ex-group" + (row.open ? " open" : "") + "\">" +
                "<button type=\"button\" class=\"ex-toggle from-acc\"><span><b>" + htmlEscape(row.n) + "</b></span>" +
                "<span class=\"ex-meta\"><span class=\"muted\" data-last-for=\"" + htmlEscape(row.n) + "\">" + htmlEscape(row.last) + "</span><span class=\"ex-chevron\"></span></span></button>" +
                "<div class=\"ex-body\"><div class=\"row\">" +
                "<input data-lw=\"" + row.i + "\" value=\"" + htmlEscape(row.wv) + "\" placeholder=\"" + t("phWeight") + "\" inputmode=\"decimal\" />" +
                exerciseUnitSwitch(row.n) +
                "</div><div class=\"row\">" +
                "<input data-lr=\"" + row.i + "\" value=\"" + htmlEscape(row.rv) + "\" placeholder=\"" + t("phReps") + "\" inputmode=\"numeric\" />" +
                "<button type=\"button\" class=\"btn\" data-ll=\"" + row.i + "\" data-ln=\"" + htmlEscape(row.n) + "\" style=\"width:auto\">" + t("logOne") + "</button></div></div></div>";
        }).join("");
        host.innerHTML = "<select id=\"listPick\">" + opts + "</select>" +
            (htmlRows ? "<div class=\"accordion\">" + htmlRows + "</div>" : "<div class=\"muted\">" + t("noExercises") + "</div>");
        host.setAttribute("data-stamp", stamp);
    }
    var chartList = [];
    function clearCharts() {
        chartList.forEach(function (c) { try {
            c.destroy();
        }
        catch (err) { } });
        chartList = [];
    }
    var openMuscles = {};
    function renderMuscleTable(sets) {
        var el = document.getElementById("muscleSets");
        if (!el)
            return;
        var counts = {};
        BODY_PARTS.forEach(function (part) { counts[part.id] = 0; });
        sets.forEach(function (set) {
            var parts = classifyBodyParts(set.exercise) || [];
            var seen = {};
            parts.forEach(function (id) {
                if (counts[id] == null || seen[id])
                    return;
                seen[id] = 1;
                counts[id] += 1;
            });
        });
        var rows = BODY_PARTS.filter(function (part) { return counts[part.id] > 0; });
        if (!rows.length) {
            el.innerHTML = "<div class=\"muted\">" + t("noData") + "</div>";
            syncMuscleToggle();
            return;
        }
        function exercisesFor(partId) {
            var names = {};
            var tally = {};
            sets.forEach(function (set) {
                var parts = classifyBodyParts(set.exercise) || [];
                if (parts.indexOf(partId) === -1)
                    return;
                var name = String(set.exercise || "").trim();
                if (!name)
                    return;
                var key = name.toLowerCase();
                names[key] = name;
                tally[key] = (tally[key] || 0) + 1;
            });
            return Object.keys(tally).map(function (key) {
                return { name: names[key], sets: tally[key] };
            }).sort(function (a, b) { return b.sets - a.sets || a.name.localeCompare(b.name); });
        }
        el.innerHTML = "<table class=\"muscle-table\"><tbody>" + rows.map(function (part) {
            var open = !!openMuscles[part.id];
            var detail = "";
            if (open) {
                detail = "<tr class=\"muscle-detail\"><td colspan=\"2\">" + exercisesFor(part.id).map(function (ex) {
                    return "<div class=\"muscle-ex\"><span>" + escapeHtml(ex.name) + "</span><b>" + ex.sets + " " + t("setsWord") + "</b></div>";
                }).join("") + "</td></tr>";
            }
            return "<tr class=\"muscle-row" + (open ? " open" : "") + "\" data-part=\"" + part.id + "\"><td>" + t(part.label) + "</td><td>" + counts[part.id] + " " + t("setsWord") + "</td></tr>" + detail;
        }).join("") + "</tbody></table>";
        syncMuscleToggle();
    }
    function syncMuscleToggle() {
        var btn = document.getElementById("muscleToggle");
        if (!btn)
            return;
        var rows = document.querySelectorAll("#muscleSets [data-part]");
        var allOpen = rows.length > 0;
        rows.forEach(function (row) { if (!openMuscles[row.getAttribute("data-part")])
            allOpen = false; });
        var key = allOpen ? "collapseAll" : "expandAll";
        btn.setAttribute("data-i18n", key);
        btn.textContent = t(key);
    }
    function seriesFor(pts, mode) {
        var bucket = {};
        pts.forEach(function (s) {
            var day = s.date;
            if (!day)
                return;
            if (!bucket[day])
                bucket[day] = { best: 0, sets: 0, vol: 0 };
            var weight = Number(s.weight) || 0;
            if (weight > bucket[day].best)
                bucket[day].best = weight;
            bucket[day].sets += 1;
            bucket[day].vol += weight * (Number(s.reps) || 0);
        });
        var keys = Object.keys(bucket).sort();
        var values = keys.map(function (day) {
            if (mode === "weight")
                return Math.round(fromKg(bucket[day].best) * 10) / 10;
            if (mode === "sets")
                return bucket[day].sets;
            return Math.round(fromKg(bucket[day].vol) * 10) / 10;
        });
        return { keys: keys, values: values };
    }
    function areaSvg(pack, gid) {
        var keys = pack.keys || [];
        var values = pack.values || [];
        var n = values.length;
        if (!n)
            return "";
        var W = 360, H = 220, L = 40, R = 12, T = 14, B = 64;
        var iw = W - L - R, ih = H - T - B;
        var max = 0;
        for (var i = 0; i < n; i++)
            if (values[i] > max)
                max = values[i];
        if (max <= 0)
            max = 1;
        function X(i) { return n === 1 ? L + iw / 2 : L + (i / (n - 1)) * iw; }
        function Y(v) { return T + ih - (v / max) * ih; }
        var line = "";
        var dots = "";
        for (var p = 0; p < n; p++) {
            var x = X(p);
            var y = Y(values[p]);
            line += (p ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
            dots += "<circle cx=\"" + x.toFixed(1) + "\" cy=\"" + y.toFixed(1) + "\" r=\"3.2\"><title>" + keys[p].slice(5) + " · " + values[p] + "</title></circle>";
        }
        var base = T + ih;
        var area = line + "L" + X(n - 1).toFixed(1) + " " + base.toFixed(1) + "L" + X(0).toFixed(1) + " " + base.toFixed(1) + "Z";
        var grid = "";
        for (var g = 0; g < 3; g++) {
            var val = max * (1 - g / 2);
            var gy = Y(val);
            var label = (Math.round(val * 10) / 10).toString();
            grid += "<line x1=\"" + L + "\" y1=\"" + gy.toFixed(1) + "\" x2=\"" + (W - R) + "\" y2=\"" + gy.toFixed(1) + "\" stroke=\"rgba(255,255,255,0.08)\"/>";
            grid += "<text x=\"" + (L - 6) + "\" y=\"" + (gy + 4).toFixed(1) + "\" text-anchor=\"end\">" + label + "</text>";
        }
        var ticks = "";
        for (var t = 0; t < n; t++) {
            var tx = X(t).toFixed(1);
            ticks += "<line x1=\"" + tx + "\" y1=\"" + base.toFixed(1) + "\" x2=\"" + tx + "\" y2=\"" + (base + 5).toFixed(1) + "\" stroke=\"rgba(255,255,255,0.35)\"/>";
        }
        var marks = [];
        var step = n <= 8 ? 1 : Math.ceil((n - 1) / 6);
        for (var k = 0; k < n; k += step)
            marks.push(k);
        if (marks[marks.length - 1] !== n - 1)
            marks.push(n - 1);
        var labels = "";
        for (var m = 0; m < marks.length; m++) {
            var lx = X(marks[m]);
            var ly = base + 14;
            var xPos = lx.toFixed(1);
            var yPos = ly.toFixed(1);
            labels += "<text x=\"" + xPos + "\" y=\"" + yPos + "\" text-anchor=\"middle\" transform=\"rotate(-40 " + xPos + " " + yPos + ")\">" + keys[marks[m]].slice(5) + "</text>";
        }
        var grad = "ag" + gid;
        return "<svg class=\"area-chart\" viewBox=\"0 0 " + W + " " + H + "\" role=\"img\">" +
            "<defs><linearGradient id=\"" + grad + "\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"var(--accent)\" stop-opacity=\"0.55\"/><stop offset=\"1\" stop-color=\"var(--accent)\" stop-opacity=\"0.02\"/></linearGradient></defs>" +
            grid + ticks +
            "<path d=\"" + area + "\" fill=\"url(#" + grad + ")\"/>" +
            "<path d=\"" + line + "\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/>" +
            "<g fill=\"var(--accent)\">" + dots + "</g>" +
            labels + "</svg>";
    }
    var chartBy = {};
    var chartView = "";
    var chartObs = null;
    function drawSlot(slot) {
        if (!slot || slot.getAttribute("data-drawn") === chartView)
            return;
        var name = slot.getAttribute("data-ex");
        var pts = chartBy[name];
        if (!pts)
            return;
        slot.innerHTML = areaSvg(seriesFor(pts, chartMode), slot.getAttribute("data-i"));
        slot.setAttribute("data-drawn", chartView);
    }
    function drawVisibleSlots(rootEl) {
        var scroller = document.querySelector(".pages");
        var sr = scroller ? scroller.getBoundingClientRect() : null;
        var limitTop = sr ? sr.top - 700 : -700;
        var limitBot = sr ? sr.bottom + 700 : window.innerHeight + 700;
        var slots = rootEl.querySelectorAll(".chart-slot");
        for (var i = 0; i < slots.length; i++) {
            var box = slots[i].getBoundingClientRect();
            if (box.bottom >= limitTop && box.top <= limitBot)
                drawSlot(slots[i]);
        }
    }
    function watchCharts(rootEl) {
        if (!chartObs && typeof IntersectionObserver === "function") {
            var scroller = document.querySelector(".pages");
            chartObs = new IntersectionObserver(function (entries) {
                for (var i = 0; i < entries.length; i++)
                    if (entries[i].isIntersecting)
                        drawSlot(entries[i].target);
            }, { root: scroller, rootMargin: "700px 0px" });
        }
        if (!chartObs) {
            drawVisibleSlots(rootEl);
            return;
        }
        var slots = rootEl.querySelectorAll(".chart-slot");
        for (var i = 0; i < slots.length; i++)
            chartObs.observe(slots[i]);
    }
    function renderCharts() {
        var el = document.getElementById("charts");
        if (!el)
            return;
        var fromEl = document.getElementById("chartFrom");
        var toEl = document.getElementById("chartTo");
        var dataKey = setIndexRev + "|" + chartRange + "|" + ((fromEl && fromEl.value) || "") + "|" + ((toEl && toEl.value) || "") + "|" + unit;
        var viewKey = dataKey + "|" + chartMode + "|" + locale;
        var muscle = document.getElementById("muscleSets");
        if (el.getAttribute("data-stamp") === viewKey)
            return;
        var sets = [];
        var all = memoryStore.sets;
        for (var i = 0; i < all.length; i++)
            if (inRange(all[i].date))
                sets.push(all[i]);
        var by = {};
        var order = [];
        for (var j = 0; j < sets.length; j++) {
            var name = sets[j].exercise;
            if (!by[name]) {
                by[name] = [];
                order.push(name);
            }
            by[name].push(sets[j]);
        }
        order.sort();
        chartBy = by;
        chartView = viewKey;
        var head = document.getElementById("chartsHead");
        if (head)
            head.textContent = t(chartMode === "volume" ? "volume" : chartMode === "sets" ? "setsChart" : "bestWeight");
        var namesKey = order.join("\n");
        if (!order.length) {
            if (chartObs)
                chartObs.disconnect();
            el.innerHTML = "<div class=\"card\"><div class=\"muted\">" + t("noData") + "</div></div>";
            el.setAttribute("data-names", "");
        }
        else if (el.getAttribute("data-names") === namesKey) {
            var slots = el.querySelectorAll(".chart-slot");
            for (var s = 0; s < slots.length; s++)
                slots[s].removeAttribute("data-drawn");
            drawVisibleSlots(el);
        }
        else {
            if (chartObs)
                chartObs.disconnect();
            var html = "";
            for (var c = 0; c < order.length; c++) {
                html += "<div class=\"card\"><div class=\"chart-title\">" + escapeHtml(order[c]) + "</div><div class=\"chart-slot\" data-i=\"" + c + "\" data-ex=\"" + escapeHtml(order[c]) + "\"></div></div>";
            }
            el.innerHTML = html;
            el.setAttribute("data-names", namesKey);
            watchCharts(el);
            drawVisibleSlots(el);
        }
        el.setAttribute("data-stamp", viewKey);
        var muscleKey = dataKey + "|" + locale;
        if (muscle && muscle.getAttribute("data-stamp") !== muscleKey) {
            renderMuscleTable(sets);
            muscle.setAttribute("data-stamp", muscleKey);
        }
    }
    function listen(target, type, handler, options) {
        if (target && type && handler)
            target.addEventListener(type, handler, options);
    }
    function bind(id, type, handler) {
        listen(document.getElementById(id), type, handler);
    }
    function safe(fn) { try {
        fn();
    }
    catch (err) {
        console.error(err);
    } }
    safe(function () { document.getElementById("sessionDate").value = today(); });
    safe(function () {
        listen(document, "focusin", function (e) {
            var el = e.target;
            if (!el || (el.tagName !== "INPUT" && el.tagName !== "SELECT"))
                return;
            setTimeout(function () { try {
                el.scrollIntoView({ block: "center" });
            }
            catch (err) { } }, 280);
        });
    });
    safe(function () { document.getElementById("perfDate").value = today(); });
    document.querySelectorAll(".tabs button").forEach(function (btn) {
        btn.addEventListener("click", function () {
            var page = btn.getAttribute("data-page");
            document.querySelectorAll(".tabs button").forEach(function (b) { b.classList.toggle("active", b === btn); });
            document.querySelectorAll(".page").forEach(function (p) { p.classList.toggle("active", p.id === "page-" + page); });
            var scroller = document.querySelector(".pages");
            if (scroller)
                scroller.scrollTop = 0;
            syncChrome();
            if (page === "log")
                renderLog();
            if (page === "perf") {
                renderPerf();
                ensureMaps(document.getElementById("perfBodyMap")).then(function () { updateBodyMaps(); });
            }
            if (page === "charts") {
                ensureMaps(document.getElementById("chartsBodyMap")).then(function () { updateBodyMaps(); });
                renderCharts();
            }
            if (page === "set")
                renderSched();
        });
    });
    var chartGroup = "chest";
    var chartPick = "";
    var CHART_GROUPS = [
        { id: "chest", key: "partChest" },
        { id: "back", key: "partBack" },
        { id: "shoulders", key: "partShoulders" },
        { id: "arms", key: "chartArms" },
        { id: "legs", key: "chartLegs" },
        { id: "core", key: "partCore" }
    ];
    var PHOTO_CHART = [
        { id: "incline-chest", group: "chest", name: "上斜推胸機", zh: "上斜推胸機", en: "上斜推胸機", src: "exercises/incline-chest.jpg" },
        { id: "seated-chest", group: "chest", name: "坐姿胸推", zh: "坐姿胸推", en: "坐姿胸推", src: "exercises/seated-chest.jpg" },
        { id: "fly-raise", group: "chest", name: "側平舉夾胸機", zh: "側平舉夾胸機", en: "側平舉夾胸機", src: "exercises/fly-raise.jpg" },
        { id: "pec-deck", group: "chest", name: "蝴蝶機夾胸", zh: "蝴蝶機夾胸", en: "蝴蝶機夾胸", src: "exercises/pec-deck.jpg" },
        { id: "lever-row", group: "back", name: "槓桿划船", zh: "槓桿划船", en: "槓桿划船", src: "exercises/lever-row.jpg" },
        { id: "seated-row", group: "back", name: "坐姿划船", zh: "坐姿划船", en: "坐姿划船", src: "exercises/seated-row.jpg" },
        { id: "lat-pulldown", group: "back", name: "滑輪下拉", zh: "滑輪下拉", en: "滑輪下拉", src: "exercises/lat-pulldown.jpg" },
        { id: "high-row", group: "back", name: "高位划船", zh: "高位划船", en: "高位划船", src: "exercises/high-row.jpg" },
        { id: "iso-pulldown", group: "back", name: "isolated front lat pulldown machine", zh: "isolated front lat pulldown machine", en: "isolated front lat pulldown machine", src: "exercises/iso-pulldown.jpg" },
        { id: "incline-row", group: "back", name: "上斜槓鈴划船", zh: "上斜槓鈴划船", en: "上斜槓鈴划船", src: "exercises/incline-row.jpg" },
        { id: "bent-row", group: "back", name: "俯身划船", zh: "俯身划船", en: "俯身划船", src: "exercises/bent-row.jpg" },
        { id: "face-pull", group: "back", name: "面拉", zh: "面拉", en: "面拉", src: "exercises/face-pull.jpg" },
        { id: "db-press", group: "shoulders", name: "啞鈴肩推", zh: "啞鈴肩推", en: "啞鈴肩推", src: "exercises/db-press.jpg" },
        { id: "shoulder-machine", group: "shoulders", name: "肩推", zh: "肩推", en: "肩推", src: "exercises/shoulder-machine.jpg" },
        { id: "lateral-raise", group: "shoulders", name: "啞鈴側飛鳥", zh: "啞鈴側飛鳥", en: "啞鈴側飛鳥", src: "exercises/lateral-raise.jpg" },
        { id: "reverse-fly", group: "shoulders", name: "反向飛鳥", zh: "反向飛鳥", en: "反向飛鳥", src: "exercises/reverse-fly.jpg" },
        { id: "db-curl", group: "arms", name: "啞鈴二頭肌彎舉", zh: "啞鈴二頭肌彎舉", en: "啞鈴二頭肌彎舉", src: "exercises/db-curl.jpg" },
        { id: "curl-machine", group: "arms", name: "二頭肌彎舉機", zh: "二頭肌彎舉機", en: "二頭肌彎舉機", src: "exercises/curl-machine.jpg" },
        { id: "hammer-cross", group: "arms", name: "啞鈴跨身錘式彎舉", zh: "啞鈴跨身錘式彎舉", en: "啞鈴跨身錘式彎舉", src: "exercises/hammer-cross.jpg" },
        { id: "cable-hammer", group: "arms", name: "cable hammer curl", zh: "cable hammer curl", en: "cable hammer curl", src: "exercises/cable-hammer.jpg" },
        { id: "pushdown", group: "arms", name: "三頭肌下壓", zh: "三頭肌下壓", en: "三頭肌下壓", src: "exercises/pushdown.jpg" },
        { id: "oh-tricep", group: "arms", name: "過頭三頭肌伸展", zh: "過頭三頭肌伸展", en: "過頭三頭肌伸展", src: "exercises/oh-tricep.jpg" },
        { id: "stiff-leg", group: "legs", name: "直腿硬舉", zh: "直腿硬舉", en: "直腿硬舉", src: "exercises/stiff-leg.jpg" },
        { id: "rdl", group: "legs", name: "羅馬尼亞硬拉", zh: "羅馬尼亞硬拉", en: "羅馬尼亞硬拉", src: "exercises/rdl.jpg" },
        { id: "leg-press", group: "legs", name: "leg press", zh: "leg press", en: "leg press", src: "exercises/leg-press.jpg" },
        { id: "leg-curl", group: "legs", name: "俯臥腿彎舉", zh: "俯臥腿彎舉", en: "俯臥腿彎舉", src: "exercises/leg-curl.jpg" },
        { id: "leg-extension", group: "legs", name: "坐姿腿伸展", zh: "坐姿腿伸展", en: "坐姿腿伸展", src: "exercises/leg-extension.jpg" },
        { id: "seated-calf", group: "legs", name: "坐姿勾腳", zh: "坐姿勾腳", en: "坐姿勾腳", src: "exercises/seated-calf.jpg" },
        { id: "abductor", group: "legs", name: "3D 臀外展機", zh: "3D 臀外展機", en: "3D 臀外展機", src: "exercises/abductor.jpg" },
        { id: "swing", group: "legs", name: "壺鈴擺盪", zh: "壺鈴擺盪", en: "壺鈴擺盪", src: "exercises/swing.jpg" },
        { id: "seated-crunch", group: "core", name: "坐姿捲腹", zh: "坐姿捲腹", en: "坐姿捲腹", src: "exercises/seated-crunch.jpg" },
        { id: "torso-rotation", group: "core", name: "腰部旋轉機", zh: "腰部旋轉機", en: "腰部旋轉機", src: "exercises/torso-rotation.jpg" }
    ];
    function chartLabel(item) {
        return item.name || (locale === "en" ? item.en : item.zh);
    }
    function chartItem(id) {
        for (var i = 0; i < PHOTO_CHART.length; i++)
            if (PHOTO_CHART[i].id === id)
                return PHOTO_CHART[i];
        return null;
    }
    function syncChartDock() {
        var dock = document.getElementById("chartDock");
        var item = chartItem(chartPick);
        if (!dock)
            return;
        dock.classList.toggle("hidden", !item);
        if (!item)
            return;
        var label = chartLabel(item);
        document.getElementById("chartName").textContent = label;
        document.getElementById("chartPreview").setAttribute("src", item.src);
        document.getElementById("chartLast").textContent = lastWeightText(item.name || label);
    }
    function renderPhotoChart() {
        var groups = document.getElementById("chartGroups");
        var grid = document.getElementById("photoGrid");
        if (!groups || !grid)
            return;
        groups.innerHTML = CHART_GROUPS.map(function (group) {
            return "<button type=\"button\" class=\"chip" + (group.id === chartGroup ? " on" : "") + "\" data-group=\"" + group.id + "\">" + escapeHtml(t(group.key)) + "</button>";
        }).join("");
        grid.innerHTML = PHOTO_CHART.filter(function (item) { return item.group === chartGroup; }).map(function (item) {
            var label = chartLabel(item);
            return "<button type=\"button\" class=\"photo-card" + (item.id === chartPick ? " on" : "") + "\" data-ex=\"" + item.id + "\"><img src=\"" + item.src + "\" alt=\"" + escapeHtml(label) + "\"><b>" + escapeHtml(label) + "</b></button>";
        }).join("");
        syncChartDock();
    }
    function commitSet(name, weightText, repsText) {
        var exerciseName = String(name || "").trim();
        var w = String(weightText || "").trim();
        var r = String(repsText || "").trim();
        if (!exerciseName || !w || !r)
            return false;
        var sets = loadSets();
        sets.push({
            id: "s" + Date.now(),
            exercise: exerciseName,
            weight: toKg(w),
            reps: Number(r),
            date: document.getElementById("sessionDate").value || today(),
            createdAt: Date.now()
        });
        saveSets(sets);
        var ex = document.getElementById("exercise");
        if (ex)
            ex.value = exerciseName;
        updateLastHint();
        render();
        notify(t("added"));
        return true;
    }
    bind("logMode", "click", function (e) {
        var btn = e.target.closest("[data-mode]");
        if (!btn)
            return;
        logMode = btn.getAttribute("data-mode");
        document.querySelectorAll("#logMode button").forEach(function (b) { b.classList.toggle("active", b === btn); });
        document.getElementById("pane-add").classList.toggle("hidden", logMode !== "add");
        document.getElementById("pane-list").classList.toggle("hidden", logMode !== "list");
        document.getElementById("pane-chart").classList.toggle("hidden", logMode !== "chart");
        if (logMode === "list")
            renderFromList();
        if (logMode === "chart")
            renderPhotoChart();
    });
    bind("chartGroups", "click", function (e) {
        var btn = e.target.closest("[data-group]");
        if (!btn)
            return;
        chartGroup = btn.getAttribute("data-group");
        chartPick = "";
        renderPhotoChart();
    });
    bind("photoGrid", "click", function (e) {
        var card = e.target.closest("[data-ex]");
        if (!card)
            return;
        chartPick = card.getAttribute("data-ex");
        renderPhotoChart();
        var field = document.getElementById("chartWeight");
        if (field)
            field.focus();
    });
    bind("chartAdd", "click", function () {
        var item = chartItem(chartPick);
        if (!item)
            return;
        var reps = document.getElementById("chartReps");
        if (commitSet(item.name || chartLabel(item), document.getElementById("chartWeight").value, reps.value)) {
            reps.value = "";
            syncChartDock();
        }
    });
    bind("addBtn", "click", function () {
        var reps = document.getElementById("reps");
        if (commitSet(document.getElementById("exercise").value, document.getElementById("weight").value, reps.value))
            reps.value = "";
    });
    bind("clearExercise", "click", function () {
        var el = document.getElementById("exercise");
        if (!el)
            return;
        el.value = "";
        updateLastHint();
        hideSuggest();
        el.focus();
    });
    listen(document, "pointerdown", function (e) {
        var box = document.getElementById("exerciseSuggest");
        var input = document.getElementById("exercise");
        if (!box || box.classList.contains("hidden"))
            return;
        if (box.contains(e.target) || e.target === input)
            return;
        hideSuggest();
    });
    listen(document, "pointerdown", function (e) {
        if (e.target.closest(".list-suggest") || e.target.closest("[data-se]"))
            return;
        document.querySelectorAll(".list-suggest").forEach(function (el) {
            el.classList.add("hidden");
            el.innerHTML = "";
        });
    });
    (function () {
        var drag = null;
        var pages = document.querySelector(".pages");
        function lockPage(on) {
            if (pages)
                pages.style.overflowY = on ? "hidden" : "";
        }
        listen(document, "pointerdown", function (e) {
            var box = e.target.closest(".suggest");
            if (!box || box.classList.contains("hidden"))
                return;
            drag = { y: e.clientY, id: e.pointerId, pick: e.target.closest("[data-pick], [data-list-pick]") };
            lockPage(true);
        }, true);
        listen(document, "pointermove", function (e) {
            if (!drag || e.pointerId !== drag.id)
                return;
            if (Math.abs(e.clientY - drag.y) > 8)
                drag.pick = null;
        }, true);
        function finish(e) {
            if (!drag || (e && e.pointerId !== drag.id))
                return;
            var pick = drag.pick;
            drag = null;
            lockPage(false);
            if (!pick)
                return;
            var name = pick.getAttribute("data-pick");
            if (name != null) {
                var input = document.getElementById("exercise");
                if (input)
                    input.value = name;
                updateLastHint();
                hideSuggest();
                return;
            }
            name = pick.getAttribute("data-list-pick");
            var wrap = pick.closest(".suggest-wrap");
            var field = wrap && wrap.querySelector("[data-se]");
            if (field)
                field.value = name;
            var menu = wrap && wrap.querySelector(".list-suggest");
            if (menu) {
                menu.classList.add("hidden");
                menu.innerHTML = "";
            }
        }
        listen(document, "pointerup", finish, true);
        listen(document, "pointercancel", finish, true);
    })();
    bind("exercise", "input", function () { updateLastHint(); showSuggest(); });
    bind("exercise", "focus", showSuggest);
    bind("exercise", "change", updateLastHint);
    bind("sessionDate", "change", function () {
        updateLastHint();
        if (logMode === "list")
            renderFromList();
    });
    function syncChartDates() {
        var box = document.getElementById("chartDates");
        if (box)
            box.classList.toggle("hidden", chartRange !== "custom");
    }
    var chartDateLock = false;
    var mapQueued = 0;
    function queueBodyMaps() {
        if (mapQueued)
            return;
        mapQueued = 1;
        requestAnimationFrame(function () {
            mapQueued = 0;
            safe(updateBodyMaps);
        });
    }
    function applyChartRange(next) {
        chartRange = (next || "7");
        document.querySelectorAll("#chartRange button").forEach(function (x) {
            x.classList.toggle("active", x.getAttribute("data-range") === chartRange);
        });
        syncChartDates();
        safe(renderCharts);
        queueBodyMaps();
    }
    bind("chartRange", "click", function (e) {
        var b = e.target.closest("[data-range]");
        if (!b)
            return;
        if (b.getAttribute("data-range") === "custom") {
            var fromEl = document.getElementById("chartFrom");
            var toEl = document.getElementById("chartTo");
            if (toEl && !toEl.value)
                toEl.value = today();
            if (fromEl && !fromEl.value) {
                var now = new Date();
                fromEl.value = localDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6));
            }
        }
        else {
            chartDateLock = true;
            var fromClear = document.getElementById("chartFrom");
            var toClear = document.getElementById("chartTo");
            if (fromClear)
                fromClear.value = "";
            if (toClear)
                toClear.value = "";
            chartDateLock = false;
        }
        applyChartRange(b.getAttribute("data-range"));
    });
    function onChartDates() {
        if (chartDateLock)
            return;
        applyChartRange("custom");
    }
    bind("chartFrom", "change", onChartDates);
    bind("chartTo", "change", onChartDates);
    bind("chartFrom", "input", onChartDates);
    bind("chartTo", "input", onChartDates);
    bind("genderSeg", "click", function (e) {
        var b = e.target.closest("[data-gender]");
        if (!b)
            return;
        gender = (b.getAttribute("data-gender") || "male");
        localStorage.setItem("workout-tracker-web-app.gender", gender);
        applyGender();
        applyTheme();
        updateBodyMaps();
    });
    bind("themeSeg", "click", function (e) {
        var b = e.target.closest("[data-theme]");
        if (!b)
            return;
        theme = (b.getAttribute("data-theme") || "yellow");
        localStorage.setItem("workout-tracker-web-app.theme", theme);
        applyTheme();
        if (document.getElementById("page-charts").classList.contains("active"))
            renderCharts();
    });
    bind("logList", "click", function (e) {
        var edit = e.target.closest("[data-edit]");
        if (edit) {
            editSet(edit.getAttribute("data-edit"));
            return;
        }
        var del = e.target.closest("[data-del]");
        if (del) {
            saveSets(loadSets().filter(function (s) { return s.id !== del.getAttribute("data-del"); }));
            render();
            return;
        }
        var head = e.target.closest(".ex-toggle");
        if (!head)
            return;
        var group = head.closest(".ex-group");
        if (group)
            group.classList.toggle("open");
    });
    bind("chips", "click", function (e) {
        var btn = e.target.closest("[data-chip]");
        if (!btn)
            return;
        document.getElementById("exercise").value = btn.getAttribute("data-chip");
        updateLastHint();
    });
    bind("perfDate", "change", function () { renderPerf(); updateBodyMaps(); });
    bind("perfPrev", "click", function () { shiftPerf(-1); });
    bind("perfNext", "click", function () { shiftPerf(1); });
    bind("perfDays", "click", function (e) {
        var b = e.target.closest("[data-day]");
        if (!b)
            return;
        document.getElementById("perfDate").value = b.getAttribute("data-day");
        renderPerf();
        updateBodyMaps();
    });
    var perfDaysEl = document.getElementById("perfDays");
    if (perfDaysEl)
        listen(perfDaysEl, "touchmove", function (e) { e.stopPropagation(); }, { passive: true });
    bind("perfList", "click", function (e) {
        if (e.target.closest(".cmp-val"))
            return;
        var head = e.target.closest(".ex-toggle");
        if (!head)
            return;
        var group = head.closest(".ex-group");
        if (group)
            group.classList.toggle("open");
    });
    var perfListEl = document.getElementById("perfList");
    if (perfListEl)
        listen(perfListEl, "click", function (e) {
            var btn = e.target.closest(".cmp-val");
            if (!btn || !btn.getAttribute("data-alt"))
                return;
            e.preventDefault();
            var box = btn.closest(".ex-stats") || btn;
            box.querySelectorAll(".cmp-val").forEach(function (item) {
                var text = item.querySelector(".cmp-text");
                if (!item.getAttribute("data-alt") || !text)
                    return;
                var showing = item.getAttribute("data-show") === "alt";
                item.setAttribute("data-show", showing ? "val" : "alt");
                text.textContent = showing ? item.getAttribute("data-val") : item.getAttribute("data-alt");
            });
        }, true);
    bind("muscleSets", "click", function (e) {
        var row = e.target.closest("[data-part]");
        if (!row)
            return;
        var id = row.getAttribute("data-part");
        if (openMuscles[id])
            delete openMuscles[id];
        else
            openMuscles[id] = 1;
        renderMuscleTable(loadSets().filter(function (s) { return inRange(s.date); }));
    });
    bind("muscleToggle", "click", function () {
        var rows = document.querySelectorAll("#muscleSets [data-part]");
        var allOpen = rows.length > 0;
        rows.forEach(function (row) { if (!openMuscles[row.getAttribute("data-part")])
            allOpen = false; });
        openMuscles = {};
        if (!allOpen)
            rows.forEach(function (row) { openMuscles[row.getAttribute("data-part")] = 1; });
        renderMuscleTable(loadSets().filter(function (s) { return inRange(s.date); }));
    });
    bind("editCancel", "click", closeEdit);
    bind("editSave", "click", function () {
        if (!editingId)
            return;
        var sets = loadSets();
        var s = sets.filter(function (x) { return x.id === editingId; })[0];
        if (!s) {
            closeEdit();
            return;
        }
        var name = document.getElementById("editExercise").value.trim();
        var w = document.getElementById("editWeight").value.trim();
        var r = document.getElementById("editReps").value.trim();
        var d = document.getElementById("editDate").value;
        if (!name || !w || !r)
            return;
        s.exercise = name;
        s.weight = toKg(w);
        s.reps = Number(r) || s.reps;
        if (/^\d{4}-\d{2}-\d{2}$/.test(String(d)))
            s.date = d;
        saveSets(sets);
        closeEdit();
        render();
    });
    bind("editSheet", "click", function (e) {
        if (e.target.id === "editSheet")
            closeEdit();
    });
    bind("chartMode", "click", function (e) {
        var btn = e.target.closest("[data-mode]");
        if (!btn)
            return;
        chartMode = (btn.getAttribute("data-mode") || "weight");
        document.querySelectorAll("#chartMode button").forEach(function (b) { b.classList.toggle("active", b === btn); });
        renderCharts();
    });
    bind("sched", "click", function (e) {
        var own = e.target.closest("[data-xu]");
        if (own) {
            setExerciseUnit(own.getAttribute("data-xn"), own.getAttribute("data-xu"));
            return;
        }
        var lists = loadSched();
        if (e.target.id === "addList") {
            var name = document.getElementById("newList").value.trim();
            if (!name)
                return;
            lists.push({ name: name, exercises: [] });
            saveSched(lists);
            render();
            return;
        }
        var add = e.target.closest("[data-sa]");
        if (add) {
            var i = Number(add.getAttribute("data-sa"));
            var input = document.querySelector("[data-se=\"" + i + "\"]");
            var n = input ? input.value.trim() : "";
            if (!n || !lists[i])
                return;
            lists[i].exercises.push(n);
            saveSched(lists);
            render();
            renderFromList();
            return;
        }
        var del = e.target.closest("[data-sx]");
        if (del) {
            var p = del.getAttribute("data-sx").split(":");
            lists[Number(p[0])].exercises.splice(Number(p[1]), 1);
            saveSched(lists);
            render();
            renderFromList();
            return;
        }
        var dl = e.target.closest("[data-sl]");
        if (dl) {
            lists.splice(Number(dl.getAttribute("data-sl")), 1);
            saveSched(lists);
            render();
            renderFromList();
        }
    });
    (function () {
        var host = document.getElementById("sched");
        if (!host)
            return;
        var dragRow = null;
        function rowsFor(list) {
            return host.querySelectorAll(".sched-row[data-list=\"" + list + "\"]");
        }
        function place(row, y) {
            var list = row.getAttribute("data-list");
            var rows = rowsFor(list);
            var i;
            for (i = 0; i < rows.length; i++) {
                var other = rows[i];
                if (other === row)
                    continue;
                var box = other.getBoundingClientRect();
                if (y < box.top + box.height / 2) {
                    other.parentNode.insertBefore(row, other);
                    return;
                }
            }
            var last = rows[rows.length - 1];
            if (last && last !== row)
                last.parentNode.insertBefore(row, last.nextSibling);
        }
        listen(host, "pointerdown", function (e) {
            var handle = e.target.closest(".drag-handle");
            if (!handle)
                return;
            var row = handle.closest(".sched-row");
            if (!row)
                return;
            e.preventDefault();
            e.stopPropagation();
            dragRow = row;
            row.classList.add("dragging");
            if (handle.setPointerCapture)
                handle.setPointerCapture(e.pointerId);
        });
        listen(host, "pointermove", function (e) {
            if (!dragRow)
                return;
            e.preventDefault();
            place(dragRow, e.clientY);
        }, { passive: false });
        function finish() {
            if (!dragRow)
                return;
            var listIndex = Number(dragRow.getAttribute("data-list"));
            var names = [];
            rowsFor(listIndex).forEach(function (row) {
                var label = row.querySelector(".sched-name");
                if (label)
                    names.push(label.textContent);
            });
            dragRow.classList.remove("dragging");
            dragRow = null;
            var lists = loadSched();
            if (!lists[listIndex])
                return;
            var before = (lists[listIndex].exercises || []).join("\n");
            if (before === names.join("\n"))
                return;
            lists[listIndex].exercises = names;
            saveSched(lists);
            render();
            renderFromList();
        }
        listen(host, "pointerup", finish);
        listen(host, "pointercancel", finish);
        listen(host, "input", function (e) {
            if (e.target.matches("[data-se]"))
                showListSuggest(e.target);
        });
        listen(host, "focusin", function (e) {
            if (e.target.matches("[data-se]"))
                showListSuggest(e.target);
        });
    })();
    bind("fromList", "change", function (e) {
        if (e.target.id !== "listPick")
            return;
        window.__li = Number(e.target.value) || 0;
        renderFromList();
    });
    bind("fromList", "click", function (e) {
        var own = e.target.closest("[data-xu]");
        if (own) {
            setExerciseUnit(own.getAttribute("data-xn"), own.getAttribute("data-xu"));
            return;
        }
        var head = e.target.closest(".from-acc");
        if (head) {
            var group = head.closest(".ex-group");
            var wasOpen = group && group.classList.contains("open");
            document.querySelectorAll("#fromList .ex-group").forEach(function (g) { g.classList.remove("open"); });
            if (group && !wasOpen)
                group.classList.add("open");
            return;
        }
        var btn = e.target.closest("[data-ll]");
        if (!btn)
            return;
        var i = btn.getAttribute("data-ll");
        var name = btn.getAttribute("data-ln");
        var w = document.querySelector("[data-lw=\"" + i + "\"]");
        var r = document.querySelector("[data-lr=\"" + i + "\"]");
        if (!name || !w.value || !r.value)
            return;
        var sets = loadSets();
        sets.push({
            id: "s" + Date.now(),
            exercise: name,
            weight: toKgAs(w.value, unitFor(name)),
            reps: Number(r.value),
            date: document.getElementById("sessionDate").value || today(),
            createdAt: Date.now()
        });
        saveSets(sets);
        r.value = "";
        render();
        notify(t("added"));
    });
    function setUnit(next) {
        if (next !== "kg" && next !== "lbs")
            return;
        unit = next;
        localStorage.setItem("workout-tracker-web-app.unit", unit);
        document.querySelectorAll("[data-unit]").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-unit") === unit);
        });
        render();
    }
    bind("unitSeg", "click", function (e) {
        var b = e.target.closest("[data-unit]");
        if (b)
            setUnit(b.getAttribute("data-unit"));
    });
    bind("setUnit", "click", function (e) {
        var b = e.target.closest("[data-unit]");
        if (b)
            setUnit(b.getAttribute("data-unit"));
    });
    function openNested(pageId) {
        document.querySelectorAll(".tabs button").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-page") === "set");
        });
        document.querySelectorAll(".page").forEach(function (p) { p.classList.toggle("active", p.id === pageId); });
        var scroller = document.querySelector(".pages");
        if (scroller)
            scroller.scrollTop = 0;
        syncChrome();
    }
    function closeNested() {
        document.querySelectorAll(".page").forEach(function (p) { p.classList.toggle("active", p.id === "page-set"); });
        var scroller = document.querySelector(".pages");
        if (scroller)
            scroller.scrollTop = 0;
        syncChrome();
    }
    bind("openLists", "click", function () {
        openNested("page-lists");
        renderSched();
    });
    document.querySelectorAll(".back-settings").forEach(function (btn) {
        btn.addEventListener("click", closeNested);
    });
    bind("openRename", "click", function () {
        openNested("page-rename");
        renderRenameList();
    });
    function renderRecords() {
        var el = document.getElementById("recordList");
        var pick = document.getElementById("recDate");
        if (!el)
            return;
        var dates = trainedDates();
        var date = (pick && pick.value) || (dates.length ? dates[dates.length - 1] : "");
        if (dates.length && dates.indexOf(date) === -1)
            date = dates[dates.length - 1];
        if (pick) {
            var options = dates.slice().reverse();
            pick.innerHTML = (options.length ? options : (date ? [date] : [])).map(function (d) {
                return "<option value=\"" + d + "\">" + d + "</option>";
            }).join("");
            if (date)
                pick.value = date;
        }
        var sets = loadSets().filter(function (s) { return s.date === date; }).sort(function (a, b) {
            return (a.createdAt || 0) - (b.createdAt || 0);
        });
        if (!sets.length) {
            el.innerHTML = "<div class=\"muted\">" + t("empty") + "</div>";
            return;
        }
        el.innerHTML = sets.map(function (s) {
            return "<div class=\"set\"><div><b>" + escapeHtml(s.exercise) + "</b><div class=\"muted\">" + fmt(s.weight) + " × " + s.reps + "</div></div>" +
                "<span style=\"display:flex;gap:6px\">" +
                "<button type=\"button\" class=\"btn-ghost icon-btn\" data-edit=\"" + s.id + "\" aria-label=\"" + escapeHtml(t("edit")) + "\"><i class=\"bi bi-pencil\"></i></button>" +
                "<button type=\"button\" class=\"btn-ghost btn-danger icon-btn\" data-del=\"" + s.id + "\" aria-label=\"" + escapeHtml(t("del")) + "\"><i class=\"bi bi-trash\"></i></button></span></div>";
        }).join("");
    }
    function shiftRec(dir) {
        var dates = trainedDates();
        var el = document.getElementById("recDate");
        if (!el)
            return;
        var cur = el.value || "";
        var next = "";
        if (dir < 0) {
            for (var i = dates.length - 1; i >= 0; i--)
                if (dates[i] < cur) {
                    next = dates[i];
                    break;
                }
        }
        else {
            for (var j = 0; j < dates.length; j++)
                if (dates[j] > cur) {
                    next = dates[j];
                    break;
                }
        }
        if (!next)
            return;
        el.value = next;
        renderRecords();
    }
    bind("openRecords", "click", function () {
        openNested("page-records");
        renderRecords();
    });
    bind("recDate", "change", renderRecords);
    bind("recPrev", "click", function () { shiftRec(-1); });
    bind("recNext", "click", function () { shiftRec(1); });
    bind("recordList", "click", function (e) {
        var edit = e.target.closest("[data-edit]");
        if (edit) {
            editSet(edit.getAttribute("data-edit"));
            return;
        }
        var btn = e.target.closest("[data-del]");
        if (!btn)
            return;
        saveSets(loadSets().filter(function (s) { return s.id !== btn.getAttribute("data-del"); }));
        render();
    });
    bind("langSeg", "click", function (e) {
        var b = e.target.closest("[data-lang]");
        if (!b)
            return;
        locale = (b.getAttribute("data-lang") || "zh");
        try {
            localStorage.setItem("workout-tracker-web-app.locale", locale);
        }
        catch (err) { }
        applyLang();
        render();
    });
    var toastTimer = 0;
    function notify(msg) {
        var el = document.getElementById("toast");
        if (!el)
            return;
        el.textContent = msg;
        el.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.hidden = true; }, 5000);
    }
    function downloadBlob(blob, name) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = name;
        a.click();
    }
    var fileKind = localStorage.getItem("workout-tracker-web-app.file") || "sqlite";
    function applyFileKind() {
        document.querySelectorAll("#fileKind button").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-kind") === fileKind);
        });
    }
    bind("fileKind", "click", function (e) {
        var b = e.target.closest("[data-kind]");
        if (!b)
            return;
        fileKind = (b.getAttribute("data-kind") || "sqlite");
        localStorage.setItem("workout-tracker-web-app.file", fileKind);
        applyFileKind();
    });
    bind("renameBtn", "click", function () {
        var from = (document.getElementById("renameFrom").value || "").trim();
        var toEl = document.getElementById("renameTo");
        var to = (toEl && toEl.value || "").trim();
        if (!from || !to || from === to)
            return;
        var key = from.toLowerCase();
        var sets = loadSets();
        var count = 0;
        sets.forEach(function (s) {
            if (String(s.exercise || "").trim().toLowerCase() === key) {
                s.exercise = to;
                count++;
            }
        });
        if (!count)
            return;
        saveSets(sets);
        var lists = loadSched();
        var changed = false;
        lists.forEach(function (list) {
            if (!list || !list.exercises)
                return;
            list.exercises = list.exercises.map(function (ex) {
                if (String(ex || "").trim().toLowerCase() === key) {
                    changed = true;
                    return to;
                }
                return ex;
            });
        });
        if (changed)
            saveSched(lists);
        toEl.value = "";
        render();
        notify(t("renamed"));
    });
    bind("clearBtn", "click", function () {
        if (!confirm(t("confirmClear")))
            return;
        saveSets([]);
        render();
    });
    listen(document, "click", function (e) {
        var btn = e.target.closest("[data-bs-target]");
        if (!btn)
            return;
        var target = btn.getAttribute("data-bs-target");
        var pane = document.querySelector(target);
        if (!pane)
            return;
        var group = btn.closest(".body-tabs");
        if (group)
            group.querySelectorAll(".nav-link").forEach(function (b) { b.classList.toggle("active", b === btn); });
        var parent = pane.parentElement;
        if (parent)
            parent.querySelectorAll(".tab-pane").forEach(function (p) { p.classList.toggle("active", p === pane); p.classList.toggle("show", p === pane); });
        setTimeout(updateBodyMaps, 30);
    });
    bind("loadBtn", "click", function () {
        var input = document.getElementById("importFile");
        if (input)
            input.click();
    });
    function exportData() {
        flushSql();
        if (fileKind === "json") {
            downloadBlob(new Blob([JSON.stringify({ sets: loadSets(), lists: loadSched() }, null, 2)], { type: "application/json" }), "workout.json");
            notify(t("saved"));
            return;
        }
        if (!sqlDb)
            return;
        try {
            writeListsSql(loadSched());
        }
        catch (e) { }
        downloadBlob(new Blob([sqlDb.export()], { type: "application/x-sqlite3" }), "workout.sqlite");
        notify(t("saved"));
    }
    bind("saveBtn", "click", exportData);
    bind("titleSave", "click", exportData);
    bind("importFile", "change", function (e) {
        var input = e.target;
        var file = input.files && input.files[0];
        if (!file)
            return;
        var reader = new FileReader();
        reader.onload = function () {
            var buf = reader.result;
            var bytes = new Uint8Array(buf);
            var head = "";
            for (var i = 0; i < 15 && i < bytes.length; i++)
                head += String.fromCharCode(bytes[i]);
            var name = (file.name || "").toLowerCase();
            var sqlite = head === "SQLite format 3" || /\.(sqlite3?|db)$/.test(name);
            var finish = function () { input.value = ""; };
            var fail = function () { finish(); notify(t("loadFail")); };
            if (sqlite || (fileKind === "sqlite" && !name.endsWith(".json"))) {
                initSql().then(function () {
                    if (!SQL_LIB)
                        return fail();
                    try {
                        sqlDb = new SQL_LIB.Database(bytes);
                        ensureSchema();
                        rememberSets(rowsFromSql());
                        var lists = readListsSql();
                        if (lists)
                            saveSched(lists);
                        applyRenames();
                        persistSql();
                        render();
                        notify(t("loaded"));
                        finish();
                    }
                    catch (err) {
                        fail();
                    }
                }).catch(fail);
                return;
            }
            try {
                var data = JSON.parse(new TextDecoder().decode(bytes));
                var rows = Array.isArray(data) ? data : (data.sets || []);
                if (data && !Array.isArray(data) && Array.isArray(data.lists))
                    saveSched(data.lists);
                saveSets(rows);
                applyRenames();
                render();
                notify(t("loaded"));
                finish();
            }
            catch (err) {
                fail();
            }
        };
        reader.onerror = function () { input.value = ""; notify(t("loadFail")); };
        reader.readAsArrayBuffer(file);
    });
    function refreshApp() {
        notify(t("updating"));
        var done = function () { location.reload(); };
        var update = navigator.serviceWorker ? navigator.serviceWorker.getRegistration().then(function (reg) {
            return reg ? reg.update() : null;
        }) : Promise.resolve();
        update.then(done).catch(done);
    }
    bind("updateBtn", "click", refreshApp);
    fetch("muscles.json").then(function (r) { return r.json(); }).then(function (data) {
        if (data && (data.exercises || data.keywords))
            MUSCLE_DATA = data;
    }).catch(function () { });
    setInterval(function () {
        document.querySelectorAll("[data-ago]").forEach(function (el) {
            el.textContent = timeAgo(el.getAttribute("data-ago"));
        });
    }, 15000);
    applyGender();
    applyTheme();
    applyFileKind();
    setUnit(unit);
    applyLang();
    document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden")
            flushSql();
    });
    window.addEventListener("pagehide", flushSql);
    initSql().then(function () { applyRenames(); render(); }).catch(function () { hideBoot(); render(); });
})();
