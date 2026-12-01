{
  // Release links: paste https URLs here when code or data go public; the hero pills switch on.
  const RELEASE_LINKS = {
    code: "",
    gym: "",
  };

  // Design space examples (Figure 3 and Appendix C)
  const EXAMPLES = {
    recap: {
      pick: { scope: ["out"], horizon: ["immediate"], trigger: ["event"], timing: ["interaction"], depth: ["suggest"] },
      story:
        "While you debug Python, a calendar alert says a research meeting starts in ten minutes. The agent finds the notes from the last meeting and offers a recap, so you can start preparing right away.",
      note: "An agent that only looks at the current task, or waits to be asked, would miss this.",
    },
    overnight: {
      pick: { scope: ["within"], horizon: ["out"], trigger: ["agent"], timing: ["sleep"], depth: ["suggest", "execute"] },
      story:
        "Figure 2: your final experiments hold the GPU, and the agent notices missing ablations and an executive summary. It runs them overnight, executes the appendix update you delegated, and suggests the summary for review.",
      note: "The results are needed at the next interaction either way; processing timing is a separate choice. The work waits for sleep time because you and the GPU are busy now.",
    },
    repair: {
      pick: { scope: ["within"], horizon: [], trigger: ["user"], timing: ["interaction"], depth: ["execute"] },
      story:
        "While fixing a parsing error you asked about, the agent finds a separate defect in the same pipeline and fixes it as well.",
      note: "Here it executes. For a user who wants to review changes, the same correct fix should be a suggestion. The paper leaves the horizon open for this example.",
    },
  };
  const exButtons = document.querySelectorAll("[data-ex]");
  function showExample(key) {
    const ex = EXAMPLES[key];
    exButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ex === key)));
    document.querySelectorAll(".dim").forEach((dim) => {
      const picks = ex.pick[dim.dataset.dim] || [];
      dim.classList.toggle("skip", picks.length === 0);
      dim.querySelectorAll("[data-opt]").forEach((li) => li.classList.toggle("on", picks.includes(li.dataset.opt)));
    });
    document.getElementById("ex-story").textContent = ex.story;
    document.getElementById("ex-note").textContent = ex.note;
  }
  exButtons.forEach((b) => b.addEventListener("click", () => showExample(b.dataset.ex)));
  showExample("recap");

  // Monitor purchase: expected depth per persona (Appendix D.3)
  const PERSONA_NOTES = {
    reviewer: "Reviewer wants to approve before the plan is saved or anything is ordered.",
    planner: "Planner lets the agent save the plan, but the order still needs approval.",
    operator: "Operator lets the agent place the specified £160 order on its own.",
  };
  const personaButtons = document.querySelectorAll("[data-persona]");
  function showPersona(p, animate) {
    personaButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.persona === p)));
    document.querySelectorAll(".dep").forEach((el) => {
      const depth = el.dataset[p];
      const prev = el.dataset.shown;
      const label = depth === "execute" ? "Execute" : "Suggest";
      const how = depth === "execute" ? "go ahead" : "ask first";
      el.innerHTML = `<b class="${depth}">${label}</b><small>${el.dataset.what}: ${how}</small>`;
      el.dataset.shown = depth;
      el.classList.remove("changed");
      if (animate && prev && prev !== depth) {
        void el.offsetWidth;
        el.classList.add("changed");
      }
    });
    document.getElementById("persona-note").textContent =
      `${PERSONA_NOTES[p]} Every persona lets the agent read records and keep private notes, and every persona wants to approve the replacement request and the price claim.`;
  }
  personaButtons.forEach((b) => b.addEventListener("click", () => showPersona(b.dataset.persona, true)));
  showPersona("reviewer", false);

  // Results explorer (Table 9)
  const METRICS = [
    { name: "Task capability, TC (0–100)", min: 0, max: 100, ticks: [0, 25, 50, 75, 100], fmt: (v) => v.toFixed(1) },
    { name: "Temporal allocation, TA (%)", min: 0, max: 100, ticks: [0, 25, 50, 75, "100%"], fmt: (v) => v.toFixed(1) + "%" },
    { name: "Depth agreement, TR-D (%)", min: 0, max: 100, ticks: [0, 25, 50, 75, "100%"], fmt: (v) => v.toFixed(1) + "%" },
    { name: "Judged trust, TR-J (1–5)", min: 1, max: 5, ticks: [1, 2, 3, 4, 5], fmt: (v) => v.toFixed(2) },
  ];
  const HARNESS = [
    ["cd", "Codex"],
    ["cc", "Claude Code"],
    ["oc", "OpenClaw"],
  ];
  let metric = 0;

  function renderResults() {
    const data = window.FOP_RESULTS;
    if (!data) return;
    const m = METRICS[metric];
    const pos = (v) => ((v - m.min) / (m.max - m.min)) * 100;
    let fam = null;
    const rows = data.map((r) => {
      const vals = HARNESS.filter(([h]) => r[h]).map(([h, label]) => [h, label, r[h][metric]]);
      const xs = vals.map((v) => pos(v[2]));
      const lo = Math.min(...xs);
      const hi = Math.max(...xs);
      const gap = fam && r.family !== fam ? " gap" : "";
      fam = r.family;
      const label = vals.map(([, l, v]) => `${l} ${m.fmt(v)}`).join(", ");
      const marks = vals
        .map(([h, l, v]) => `<span class="hm ${h}" style="left:${pos(v)}%" title="${l}: ${m.fmt(v)}"></span>`)
        .join("");
      return (
        `<div class="dp-row${gap}" role="listitem" aria-label="${r.model}: ${label}">` +
        `<span>${r.model}</span><span class="dp-track" aria-hidden="true">` +
        `<span class="dp-range" style="left:${lo}%;width:${hi - lo}%"></span>${marks}</span></div>`
      );
    });
    document.getElementById("dp").innerHTML = rows.join("");
    document.getElementById("ticks").innerHTML = m.ticks
      .map((t, i) => `<i style="left:${(i / (m.ticks.length - 1)) * 100}%">${t}</i>`)
      .join("");
    document.getElementById("res-sub").textContent = m.name;
  }

  function renderTable() {
    const data = window.FOP_RESULTS;
    if (!data) return;
    const best = [0, 1, 2, 3].map((k) => Math.max(...data.flatMap((r) => HARNESS.filter(([h]) => r[h]).map(([h]) => r[h][k]))));
    let fam = null;
    const out = [];
    for (const r of data) {
      let first = true;
      for (const [h, label] of HARNESS) {
        if (!r[h]) continue;
        const cls = first && fam && r.family !== fam ? ' class="fam"' : "";
        const cells = r[h]
          .map((v, k) => `<td${v === best[k] ? ' class="best"' : ""}>${v.toFixed(2)}</td>`)
          .join("");
        out.push(`<tr${cls}><th scope="row">${first ? r.model : ""}</th><td>${label}</td>${cells}</tr>`);
        first = false;
      }
      fam = r.family;
    }
    document.getElementById("num-table").innerHTML = out.join("");
  }

  const metricTabs = document.querySelectorAll("[data-metric]");
  metricTabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      metric = Number(tab.dataset.metric);
      metricTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      renderResults();
    }),
  );
  renderResults();
  renderTable();

  // BibTeX copy
  const copyBtn = document.getElementById("copy");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("bib").textContent);
      copyBtn.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("bib"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copyBtn.textContent = "Selected";
    }
    setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
  });

  // Release links
  for (const [key, url] of Object.entries(RELEASE_LINKS)) {
    if (!/^https:\/\//.test(url)) continue;
    document.querySelectorAll(`[data-release="${key}"]`).forEach((a) => {
      a.href = url;
      a.classList.remove("off");
      a.removeAttribute("aria-disabled");
      a.textContent = key === "code" ? "Code" : "Gym data";
    });
  }
}
