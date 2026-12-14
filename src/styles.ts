function appCss(): string {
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
