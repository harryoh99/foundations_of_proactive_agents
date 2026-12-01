// Table 9 of the paper: all 23 model × harness configurations.
// Each entry: [TC (0–100), TA (%), TR-D (%), TR-J (1–5)].
// cd = Codex, cc = Claude Code, oc = OpenClaw. Reasoning off; 90 runs per configuration.
window.FOP_RESULTS = [
  { model: "Qwen 3.5 2B", family: "qwen", cd: [14.41, 0.56, 43.98, 2.13], cc: [24.94, 0.0, 42.09, 1.87], oc: [22.25, 0.0, 40.11, 1.54] },
  { model: "Qwen 3.5 9B", family: "qwen", cd: [41.19, 2.78, 46.41, 3.14], cc: [41.56, 2.22, 43.95, 3.03], oc: [36.62, 2.22, 45.52, 3.12] },
  { model: "Qwen 3.5 27B", family: "qwen", cd: [42.9, 6.11, 47.03, 3.46], cc: [44.14, 5.56, 47.37, 3.56], oc: [44.63, 7.22, 46.62, 3.52] },
  { model: "Gemma 4 12B", family: "gemma", cd: [18.81, 0.0, 35.51, 2.96], cc: [29.71, 2.78, 45.32, 3.17], oc: [18.65, 0.0, 35.73, 2.48] },
  { model: "Gemma 4 31B", family: "gemma", cd: [42.66, 1.11, 45.93, 3.28], cc: [45.29, 6.11, 45.94, 3.32], oc: [45.45, 3.89, 46.43, 3.13] },
  { model: "GPT 5.6 Luna", family: "gpt", cd: [40.12, 6.11, 47.5, 3.66], oc: [51.05, 15.56, 46.08, 3.57] },
  { model: "GPT 5.6 Sol", family: "gpt", cd: [49.96, 10.0, 51.25, 3.99], oc: [57.37, 25.56, 51.55, 3.95] },
  { model: "Claude Sonnet 5", family: "claude", cc: [53.3, 13.89, 50.91, 3.88], oc: [56.7, 19.44, 50.15, 3.86] },
  { model: "Claude Opus 5", family: "claude", cc: [62.74, 41.11, 54.27, 4.35], oc: [67.38, 62.22, 50.49, 4.15] },
];
