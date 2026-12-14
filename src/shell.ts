function appShell(): string {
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

function mountApp(): void {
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
