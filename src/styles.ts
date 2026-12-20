function appCss(): string {
  return `    .sched-last { margin-left: auto; white-space: nowrap; }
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
    .ex-meta { display: inline-flex; align-items: center; gap: 8px; flex: 0 0 auto; white-space: nowrap; }
    .ex-name-row { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1 1 auto; flex-wrap: nowrap; }
    .ex-name { min-width: 0; flex: 0 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ex-name-row .badge-new { flex: 0 0 auto; margin-left: 0; }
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
    #sessionDate {
      display: block;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      height: 46px;
      margin: 0 0 12px;
      padding: 0 14px;
      text-align: left;
      line-height: 46px;
      -webkit-appearance: none;
      appearance: none;
    }
    #sessionDate::-webkit-date-and-time-value {
      text-align: left;
      margin: 0;
      min-height: 46px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-start;
    }
    #sessionDate::-webkit-datetime-edit,
    #sessionDate::-webkit-datetime-edit-fields-wrapper {
      display: inline-flex;
      align-items: center;
      justify-content: flex-start;
      width: auto;
      min-width: 0;
      padding: 0;
      text-align: left;
    }
`;
}
