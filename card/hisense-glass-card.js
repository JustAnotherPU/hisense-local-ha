// hisense-glass-card: a Lovelace card for a Hisense washer driven by the hisense-local add-on. Plain web component, no build step.
const VERSION = "0.1.20";
const ASSET = new URL(".", import.meta.url).href; // washer.jpg, prog/*.png and the font sit next to this file

// ---------- strings: one table per language, same keys (the harness checks it) ----------
const T = {
  fr: {
    eyebrow: "Lave-linge", h_ready: "Prêt", h_running: "En cours", h_stopped: "En pause", h_done: "Terminé", h_off: "En veille", h_plugoff: "Prise coupée", h_missing: "Introuvable", h_unknown: "État inconnu", sub_unknown: "L'add-on ne sait pas nommer l'état de la machine",
    sub_off: "Éteinte : elle se met en veille seule quand elle ne sert pas", wake_off: "Réveillez-la avec son bouton", wake_short: "Réveil par son bouton",
    sub_plugoff: "La prise connectée est coupée", wake_plugoff: "Rallumez la prise", sub_missing: "Entité introuvable : {id}",
    ends_at: "fin vers {t}", left: "reste {n} min", finished_at: "fini à {t}", rpm: "tr/min",
    start: "Démarrer", pause: "Pause", resume: "Reprendre", stop: "Arrêter", plug_on: "Allumer la prise", plug_on_sub: "Puis réveillez la machine",
    blocked: "Départ bloqué", blocked_sub: "Bloqué : {n}", tune: "Programme et options", tune_s: "Options", close: "Fermer",
    best: "Meilleur prix", soon: "Bientôt", best_sub: "Départ au prix le plus bas", best_aria: "Démarrer au meilleur prix (bientôt)",
    temp: "Température", spin: "Essorage", during: "pendant le cycle", temp_fixed: "fixée par le programme", temp_fixed_s: "Température fixée",
    st_time: "Durée du cycle", st_kwh: "Énergie du cycle", st_water: "Eau du cycle", st_plug: "Prise, en direct", st_kwh_wait: "Énergie : en fin de cycle", st_water_wait: "Eau : en fin de cycle",
    drum: "Nettoyage tambour", drum_in: "dans {n} cycles", drum_in1: "dans 1 cycle", drum_due: "à faire", quiet: "Heures calmes",
    light: "Lumière tambour", lock: "Verrou enfant", yes: "oui", no: "non",
    added: "Cycle ajouté à l'historique", tab_lavage: "Lavage", tab_historique: "Historique", tab_entretien: "Entretien", tab_reglages: "Réglages",
    sec_prog: "Programme", locked: "verrouillé pendant le cycle", sec_opts: "Options", opts_on: "{n} actives", opts_on1: "1 active", opts_sleep: "inconnues tant qu'elle dort", opts_none: "Aucune option enregistrée par l'add-on",
    delay: "Départ différé", delay_p: "De 0 à 24 h, par pas d'une heure", delay_unknown: "Connu après un premier réglage",
    ctl_off: "Commandes indisponibles", plug: "Prise connectée", plug_live: "en direct", plug_p: "Consommation de la prise", plug_run_p: "kWh et litres du cycle : donnés par la machine à la fin",
    week: "Cette semaine", cycles_n: "{n} cycles", cycles_1: "1 cycle", cycles_0: "aucun cycle", wk: "S", sec_cycles: "Cycles", cols: "durée · énergie · eau", new: "Nouveau", live: "En cours", at_end: "kWh et litres à la fin",
    hfoot: "Énergie et eau : valeurs de la machine, reçues en fin de cycle. Barres : kWh par semaine.",
    hfoot_plug: "Énergie : kWh mesurés à la prise. Eau : litres donnés par la machine. Barres : kWh par semaine.",
    month: "Mois", m_prev: "Mois précédent", m_next: "Mois suivant", m_kwh: "électricité", m_water: "eau", m_water_of: "eau · {n} cycles sur {of}", m_unknown: "Programme non reçu", m_times: "{n}×", m_cols: "cycles · énergie · eau",
    empty_h: "Aucun cycle pour l'instant", empty_p: "Chaque cycle terminé s'ajoutera ici, avec sa durée, son énergie et son eau.", loading: "Chargement…", hist_err: "Historique indisponible",
    today: "Auj.", yesterday: "Hier",
    drum_todo: "Nettoyage tambour à faire", drum_next: "Nettoyage tambour dans {n} cycles", drum_next1: "Nettoyage tambour au prochain cycle", drum_p: "{n} cycles depuis le dernier · rappel tous les {e} cycles", drum_p1: "1 cycle depuis le dernier · rappel tous les {e} cycles", drum_pick: "Choisir le programme",
    sec_machine: "Machine", light_p: "Éclaire le tambour", lock_p: "Bloque les touches de la façade", plug_row_p: "La couper éteint la machine", plug_busy: "Pas pendant un cycle",
    sec_start: "Départ", block_row: "Blocage du départ", active: "actif", inactive: "inactif", best_row: "Démarrer au meilleur prix", best_row_p: "Home Assistant garde la machine allumée et la démarre au créneau le moins cher (prix EMHASS)",
    best_at: "Départ {t}", best_cancel_sub: "Toucher pour annuler", best_none: "Pas de créneau libre", best_aria_on: "Départ prévu à {t}, toucher pour annuler", dlg_best: "Démarrer {p} au meilleur prix ?", dlg_best_p: "Départ à {t}, fin vers {e} · {a} €/kWh au lieu de {b}. La machine reste allumée jusque-là.", dlg_best_ok: "Programmer",
    sec_status: "État", mode: "Mode de l'add-on", machine: "Machine", connected: "connectée", asleep: "en veille", plug_onv: "allumée", plug_offv: "coupée", last: "Dernier cycle", none: "aucun",
    toast: "Lavage terminé", dlg_start: "Démarrer {p} ?", dlg_start_p: "{s}, fin vers {t}.", dlg_start_q: "Hublot fermé et linge chargé ?", dlg_start_delay: "départ dans {d}", cancel: "Annuler",
    dlg_plug: "Couper la prise ?", dlg_plug_p: "La machine perd son alimentation et s'éteint.", plug_cut: "Couper", dlg_stop: "Arrêter le cycle ?", dlg_stop_p: "{p}, reste {n} min. Le cycle s'arrête et ne reprend pas où il en était.", lcd_end: "Fin", alt: "Lave-linge Hisense, vue de face", details: "Détails",
    o_Cold: "Froid", o_nospin: "Sans", o_none: "Aucun",
    prog: { "Eco 40-60": "Eco 40-60", "Quick 15'": "Rapide 15'", Refresh: "Rafraîchissement", "Power 30'": "Power 30'", Cotton: "Coton", Synthetics: "Synthétiques", Auto: "Auto", "Baby care": "Spécial bébé", "Allergy care": "Anti-allergie", "Pet hair": "Animaux", "Full load": "Charge pleine", Bedding: "Linge de lit", Wool: "Laine", Sportswear: "Textiles sport", Duvet: "Couette", "Rinse + spin": "Rinçage + Essorage", "Drum clean": "Nettoyage tambour", "Spin only": "Essorage" },
    opt: { steam: "Vapeur", prewash: "Prélavage", extra_rinse: "Rinçage +", anti_crease: "Anti-froissage", dose_aid: "Dosage auto", stain_removal: "Anti-taches", intensive_wash: "Intensif", quiet: "Silencieux", half_load: "Demi-charge", cold_wash: "Lavage à froid", eco_mode: "Mode éco", quicker: "Plus rapide", time_save: "Gain de temps", gentle_dry: "Séchage doux", uv_light: "Lumière UV" },
  },
  en: {
    eyebrow: "Washer", h_ready: "Ready", h_running: "Running", h_stopped: "Paused", h_done: "Done", h_off: "Asleep", h_plugoff: "Plug off", h_missing: "Not found", h_unknown: "Unknown state", sub_unknown: "The add-on cannot name the washer's state",
    sub_off: "Off: it goes to sleep on its own when idle", wake_off: "Wake it with its power button", wake_short: "Wake it with its button",
    sub_plugoff: "The smart plug is switched off", wake_plugoff: "Turn the plug back on", sub_missing: "Entity not found: {id}",
    ends_at: "ends around {t}", left: "{n} min left", finished_at: "finished at {t}", rpm: "rpm",
    start: "Start", pause: "Pause", resume: "Resume", stop: "Stop", plug_on: "Turn the plug on", plug_on_sub: "Then wake the washer",
    blocked: "Start blocked", blocked_sub: "Blocked: {n}", tune: "Program and options", tune_s: "Options", close: "Close",
    best: "Best price", soon: "Soon", best_sub: "Start at the lowest price", best_aria: "Start at the best price (soon)",
    temp: "Temperature", spin: "Spin", during: "during the cycle", temp_fixed: "set by the program", temp_fixed_s: "Fixed temperature",
    st_time: "Cycle time", st_kwh: "Cycle energy", st_water: "Cycle water", st_plug: "Plug, live", st_kwh_wait: "Energy: at the end of the cycle", st_water_wait: "Water: at the end of the cycle",
    drum: "Drum clean", drum_in: "in {n} cycles", drum_in1: "in 1 cycle", drum_due: "due", quiet: "Quiet hours",
    light: "Drum light", lock: "Child lock", yes: "on", no: "off",
    added: "Cycle added to the history", tab_lavage: "Wash", tab_historique: "History", tab_entretien: "Care", tab_reglages: "Settings",
    sec_prog: "Program", locked: "locked during the cycle", sec_opts: "Options", opts_on: "{n} on", opts_on1: "1 on", opts_sleep: "unknown while it sleeps", opts_none: "No options recorded by the add-on",
    delay: "Delay start", delay_p: "0 to 24 h, in one hour steps", delay_unknown: "Known after a first change",
    ctl_off: "Controls unavailable", plug: "Smart plug", plug_live: "live", plug_p: "The plug's power draw", plug_run_p: "Cycle kWh and litres: sent by the washer at the end",
    week: "This week", cycles_n: "{n} cycles", cycles_1: "1 cycle", cycles_0: "no cycles", wk: "W", sec_cycles: "Cycles", cols: "time · energy · water", new: "New", live: "Running", at_end: "kWh and litres at the end",
    hfoot: "Energy and water: the washer's own values, sent at the end of each cycle. Bars: kWh per week.",
    hfoot_plug: "Energy: kWh measured at the plug. Water: the washer's own litres. Bars: kWh per week.",
    month: "Month", m_prev: "Previous month", m_next: "Next month", m_kwh: "electricity", m_water: "water", m_water_of: "water · {n} of {of} cycles", m_unknown: "Program not received", m_times: "{n}×", m_cols: "cycles · energy · water",
    empty_h: "No cycles yet", empty_p: "Each finished cycle will show up here with its time, energy and water.", loading: "Loading…", hist_err: "History unavailable",
    today: "Today", yesterday: "Yesterday",
    drum_todo: "Drum clean due", drum_next: "Drum clean in {n} cycles", drum_next1: "Drum clean after the next cycle", drum_p: "{n} cycles since the last one · reminder every {e} cycles", drum_p1: "1 cycle since the last one · reminder every {e} cycles", drum_pick: "Select the program",
    sec_machine: "Washer", light_p: "Lights up the drum", lock_p: "Locks the front panel keys", plug_row_p: "Switching it off cuts the washer's power", plug_busy: "Not during a cycle",
    sec_start: "Start", block_row: "Start block", active: "active", inactive: "inactive", best_row: "Start at the best price", best_row_p: "Home Assistant keeps the washer on and starts it in the cheapest slot (EMHASS prices)",
    best_at: "Starts {t}", best_cancel_sub: "Tap to cancel", best_none: "No free slot", best_aria_on: "Starts at {t}, tap to cancel", dlg_best: "Start {p} at the best price?", dlg_best_p: "Starts at {t}, ends around {e} · {a} €/kWh instead of {b}. The washer stays on until then.", dlg_best_ok: "Schedule",
    sec_status: "Status", mode: "Add-on mode", machine: "Washer", connected: "connected", asleep: "asleep", plug_onv: "on", plug_offv: "off", last: "Last cycle", none: "none",
    toast: "Wash done", dlg_start: "Start {p}?", dlg_start_p: "{s}, ends around {t}.", dlg_start_q: "Door closed and laundry in?", dlg_start_delay: "starts in {d}", cancel: "Cancel",
    dlg_plug: "Switch the plug off?", dlg_plug_p: "The washer loses its power and switches off.", plug_cut: "Switch off", dlg_stop: "Stop the cycle?", dlg_stop_p: "{p}, {n} min left. The cycle stops and will not resume where it was.", lcd_end: "End", alt: "Hisense washer, front view", details: "Details",
    o_Cold: "Cold", o_nospin: "None", o_none: "None",
    prog: { "Eco 40-60": "Eco 40-60", "Quick 15'": "Quick 15'", Refresh: "Refresh", "Power 30'": "Power 30'", Cotton: "Cotton", Synthetics: "Synthetics", Auto: "Auto", "Baby care": "Baby care", "Allergy care": "Allergy care", "Pet hair": "Pet hair", "Full load": "Full load", Bedding: "Bedding", Wool: "Wool", Sportswear: "Sportswear", Duvet: "Duvet", "Rinse + spin": "Rinse + spin", "Drum clean": "Drum clean", "Spin only": "Spin only" },
    opt: { steam: "Steam", prewash: "Prewash", extra_rinse: "Extra rinse", anti_crease: "Anti-crease", dose_aid: "Dose aid", stain_removal: "Stain removal", intensive_wash: "Intensive", quiet: "Quiet", half_load: "Half load", cold_wash: "Cold wash", eco_mode: "Eco mode", quicker: "Quicker", time_save: "Time save", gentle_dry: "Gentle dry", uv_light: "UV light" },
  },
};
// the 18 programs in dial order (the select lists them by program id): option, picture, usual minutes (only a fallback for the ring)
const PROGS = [["Eco 40-60", "eco", 239], ["Quick 15'", "quick", 15], ["Refresh", "refresh", 19], ["Power 30'", "power30", 30], ["Cotton", "cotton", 218], ["Synthetics", "synth", 155],
  ["Auto", "auto", 0], ["Baby care", "baby", 150], ["Allergy care", "allergy", 131], ["Pet hair", "pet", 150], ["Full load", "full", 49], ["Bedding", "bedding", 85],
  ["Wool", "wool", 55], ["Sportswear", "sport", 58], ["Duvet", "duvet", 75], ["Rinse + spin", "rinse", 30], ["Drum clean", "drum", 70], ["Spin only", "spin", 12]];
const PROG = Object.fromEntries(PROGS.map((p) => [p[0], p]));
// fallbacks when a select carries no options yet (the add-on's catalog)
// The washer acks a temperature on these programs and keeps its own (seen live 09/12/2026); others not probed.
const FIXED_TEMP = new Set(["Eco 40-60", "Refresh"]);
const DEF = { temperature: ["Cold", "20 °C", "30 °C", "40 °C", "60 °C", "90 °C"], spin: ["No spin", "400 rpm", "600 rpm", "800 rpm", "1000 rpm", "1200 rpm", "1400 rpm"],
  delay: ["None", ...Array.from({ length: 24 }, (_, i) => `${i + 1} h`)] };
const OPTS = Object.keys(T.fr.opt);
const ON4 = ["ready", "running", "stopped", "done"];

const IC = {
  play: "M8 5v14l11-7z", pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z", stop: "M6 6h12v12H6z", check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
  lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",
  bolt: "M7 2v11h3v9l7-12h-4l4-8z", moon: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
  clock: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
  bulb: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z",
  hist: "M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z",
  heart: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
  tune: "M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",
  drop: "M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z",
  power: "M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7A6.995 6.995 0 0 1 7.58 6.58L6.17 5.17A8.932 8.932 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83z",
  down: "M16 18l2.29-2.29-4.88-4.88-4 4L2 7.41 3.41 6l6 6 4-4 6.3 6.29L22 12v6z",
  left: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z", right: "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
};
const g = (n) => `<svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");
const pic = (k) => `<span class="pic">${k ? `<img src="${ASSET}prog/${k}.png" alt="">` : ""}</span>`;

// ---------- the room: procedural tiled wall and floor, a shelf (from the mockup) ----------
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
let NOISE = null, TEX = null;
function noiseCanvas() {
  if (NOISE) return NOISE;
  const n = document.createElement("canvas"); n.width = n.height = 160; const c = n.getContext("2d"); const id = c.createImageData(160, 160); const r = rng(7);
  for (let i = 0; i < id.data.length; i += 4) { const v = 110 + r() * 90 | 0; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  c.putImageData(id, 0, 0); return (NOISE = n);
}
function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
// canvas blur without ctx.filter (Safari 16): shrink, then draw back up with smoothing
function blurred(src, px) {
  const k = Math.max(1, px * 1.6), w = Math.max(1, Math.round(src.width / k)), h = Math.max(1, Math.round(src.height / k));
  const s = document.createElement("canvas"); s.width = w; s.height = h; const sc = s.getContext("2d"); sc.imageSmoothingQuality = "high"; sc.drawImage(src, 0, 0, w, h);
  const o = document.createElement("canvas"); o.width = src.width; o.height = src.height; const oc = o.getContext("2d"); oc.imageSmoothingQuality = "high"; oc.drawImage(s, 0, 0, o.width, o.height);
  return o;
}
function tilesTex() {
  const T = 400, W = 1600, H = 4800, t = document.createElement("canvas"); t.width = W; t.height = H; const c = t.getContext("2d"); const R = rng(311);
  for (let y = 0; y < H; y += T) for (let x = 0; x < W; x += T) {
    const l = 70 + R() * 5, gr = c.createLinearGradient(x, y, x + T, y + T);
    gr.addColorStop(0, `hsl(30,6%,${l + 2}%)`); gr.addColorStop(1, `hsl(30,6%,${l - 3}%)`); c.fillStyle = gr; c.fillRect(x, y, T, T);
    for (let i = 0; i < 5; i++) { c.fillStyle = `hsla(30,8%,${50 + R() * 30}%,.08)`; c.beginPath(); c.ellipse(x + R() * T, y + R() * T, 40 + R() * 120, 10 + R() * 40, R() * 3, 0, 7); c.fill(); }
  }
  c.fillStyle = "rgba(60,55,50,.75)"; for (let y = 0; y < H; y += T) c.fillRect(0, y, W, 4); for (let x = 0; x < W; x += T) c.fillRect(x, 0, 4, H);
  c.fillStyle = "rgba(255,255,255,.25)"; for (let y = 0; y < H; y += T) c.fillRect(0, y + 4, W, 2);
  c.globalCompositeOperation = "soft-light"; c.globalAlpha = .45; c.fillStyle = c.createPattern(noiseCanvas(), "repeat"); c.fillRect(0, 0, W, H);
  return t;
}
function wallTiles(c, W, yTop, yBot, k) { // white subway tiles (150 x 75 mm), k = px per mm at the wall
  const tw = 150 * k, th = 75 * k, gr = Math.max(1, 2.2 * k);
  c.save(); c.beginPath(); c.rect(0, yTop, W, yBot - yTop); c.clip();
  const R = rng(99);
  for (let row = 0, y = yBot - th; y > yTop - th; y -= th, row++) {
    for (let x = (row % 2 ? -tw / 2 : 0); x < W; x += tw) {
      c.fillStyle = `rgba(255,255,255,${.07 + R() * .03})`; c.fillRect(x + gr, y + gr, tw - gr, th - gr);
      c.fillStyle = "rgba(255,255,255,.09)"; c.fillRect(x + gr, y + gr, tw - gr, Math.max(1, k * 1.6));
      c.fillStyle = "rgba(0,0,0,.42)"; c.fillRect(x, y, tw, gr); c.fillRect(x, y, gr, th);
    }
  }
  c.restore();
}
function shelf(c, x, y, w) {
  const L = document.createElement("canvas"), dpr = window.devicePixelRatio || 1; L.width = Math.ceil((w + 40) * dpr); L.height = Math.ceil(170 * dpr);
  const gc = L.getContext("2d"); gc.scale(dpr, dpr); const ox = 20, base = 150;
  const sh = gc.createLinearGradient(0, base + 2, 0, base + 30); sh.addColorStop(0, "rgba(0,0,0,.45)"); sh.addColorStop(1, "rgba(0,0,0,0)"); gc.fillStyle = sh; gc.fillRect(ox + 4, base + 6, w - 8, 24);
  const wood = gc.createLinearGradient(0, base, 0, base + 9); wood.addColorStop(0, "#d8c3a2"); wood.addColorStop(1, "#8f7656"); gc.fillStyle = wood; rr(gc, ox, base, w, 9, 2); gc.fill();
  const towel = (x0, y0, tw, th, col) => { const t = gc.createLinearGradient(0, y0, 0, y0 + th); t.addColorStop(0, col[0]); t.addColorStop(1, col[1]); gc.fillStyle = t; rr(gc, x0, y0, tw, th, th * .45); gc.fill(); gc.fillStyle = "rgba(0,0,0,.18)"; gc.fillRect(x0 + 4, y0 + th - 2, tw - 8, 2); };
  towel(ox + 6, base - 18, 64, 18, ["#f4f1ec", "#cfcac2"]); towel(ox + 8, base - 35, 60, 17, ["#b9d3e6", "#86a6bf"]); towel(ox + 5, base - 53, 64, 18, ["#efe6d6", "#c4b8a3"]);
  const bottle = (x0, bw, bh, col, cap) => { const y0 = base - bh; const b = gc.createLinearGradient(x0, 0, x0 + bw, 0); b.addColorStop(0, col[1]); b.addColorStop(.35, col[0]); b.addColorStop(1, col[1]); gc.fillStyle = b; rr(gc, x0, y0, bw, bh, 7); gc.fill();
    gc.fillStyle = cap; rr(gc, x0 + bw * .3, y0 - 9, bw * .4, 11, 2); gc.fill(); gc.fillStyle = "rgba(255,255,255,.75)"; rr(gc, x0 + 5, y0 + bh * .35, bw - 10, bh * .32, 3); gc.fill(); };
  bottle(ox + 84, 30, 58, ["#4f9be0", "#1f5f9e"], "#e9eef4"); bottle(ox + 120, 24, 46, ["#f3f3f0", "#bdbdb8"], "#3fae6a");
  c.save(); c.globalAlpha = .9; c.drawImage(blurred(L, .9 * dpr), x - ox, y - base, L.width / dpr, L.height / dpr); c.restore();
}
function drawScene(cv, W, H, m, PHONE, shelfMax = Infinity) {
  const dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const c = cv.getContext("2d");
  if (!TEX) { TEX = tilesTex(); }
  const cx = m.left + m.width / 2, yF = m.top + m.height * .985;
  const hcam = 600, sF = m.width / 460;
  const yh = yF - sF * hcam, Fz = PHONE ? 820 : 1000, yWB = yh + hcam * Fz / 2500;
  const capY = PHONE ? yF + 260 : 1e9;
  const pat = c.createPattern(TEX, "repeat");
  for (let py = Math.max(0, Math.floor(yWB * dpr)); py < cv.height; py++) {
    const y = (py + .5) / dpr; let s, v;
    if (y < capY) { s = (y - yh) / hcam; v = hcam * Fz / (y - yh); } else { s = (capY - yh) / hcam; v = hcam * Fz / (capY - yh) - (y - capY) / s; }
    pat.setTransform(new DOMMatrix([dpr * s, 0, 0, 1, dpr * (cx + 137 * s), py - v * 1.0])); // one texture for the whole floor: a blurred far texture showed as a band; the soft depth of field below is enough
    c.fillStyle = pat; c.fillRect(0, py, cv.width, 1);
  }
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  { // depth of field: far floor softly out of focus
    const b = blurred(cv, 3.5 * dpr), bc = b.getContext("2d"); bc.globalCompositeOperation = "destination-in";
    const gr = bc.createLinearGradient(0, yWB * dpr, 0, (yF - 30) * dpr); gr.addColorStop(0, "#000"); gr.addColorStop(.55, "rgba(0,0,0,.6)"); gr.addColorStop(1, "rgba(0,0,0,0)"); bc.fillStyle = gr; bc.fillRect(0, 0, b.width, b.height);
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(b, 0, 0); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const wallG = c.createLinearGradient(0, 0, 0, yWB); wallG.addColorStop(0, "#2e2d2b"); wallG.addColorStop(1, "#45433f");
  c.fillStyle = wallG; c.fillRect(0, 0, W, yWB);
  wallTiles(c, W, 0, yWB, (yWB - yh) / hcam);
  c.save(); c.beginPath(); c.rect(0, 0, W, yWB); c.clip();
  const glow = (x, y, rx, ry, col, op) => { c.save(); c.translate(x, y); c.scale(1, ry / rx); const gr = c.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, col); gr.addColorStop(1, col.replace(/[\d.]+\)$/, "0)")); c.globalCompositeOperation = op; c.fillStyle = gr; c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
  const LX = Math.max(60, cx - W * .17); glow(LX, yWB * .52, Math.min(W * .38, 470), yWB * 1.1, "rgba(255,240,222,.5)", "screen");
  glow(W * .9, yWB * .2, W * .5, yWB, "rgba(0,0,0,.12)", "source-over");
  glow(W * .80, yWB * .45, W * .28, yWB * .9, "rgba(240,244,255,.08)", "screen");
  c.globalCompositeOperation = "soft-light"; c.globalAlpha = .1; c.fillStyle = c.createPattern(noiseCanvas(), "repeat"); c.fillRect(0, 0, W, yWB);
  c.restore();
  const sWB = (yWB - yh) / hcam, bb = 80 * sWB;
  let gr = c.createLinearGradient(0, yWB - bb, 0, yWB);
  gr.addColorStop(0, "#5c5751"); gr.addColorStop(.12, "#46423d"); gr.addColorStop(1, "#33302c");
  c.fillStyle = gr; c.fillRect(0, yWB - bb, W, bb); c.fillStyle = "rgba(240,240,240,.30)"; c.fillRect(0, yWB - bb, W, 1.2); c.fillStyle = "rgba(0,0,0,.35)"; c.fillRect(0, yWB - bb - 1, W, 1);
  c.save(); c.beginPath(); c.rect(0, 0, W, yWB); c.clip();
  glow(Math.max(30, cx - W * .2), yWB, Math.min(W * .4, 520), bb * 3, "rgba(255,244,228,.18)", "screen"); c.restore();
  gr = c.createLinearGradient(0, yWB, 0, yWB + 22); gr.addColorStop(0, "rgba(0,0,0,.55)"); gr.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = gr; c.fillRect(0, yWB, W, 22);
  c.save(); c.beginPath(); c.rect(0, yWB, W, H - yWB); c.clip();
  c.save(); c.translate(cx, yF + 10); c.scale(1, .42);
  const pg = c.createRadialGradient(0, 0, 0, 0, 0, Math.max(W * .85, 560)); pg.addColorStop(0, "#ffffff"); pg.addColorStop(.32, "#b4b0aa"); pg.addColorStop(.75, "#5e4838"); pg.addColorStop(1, "#3d2e24");
  c.globalCompositeOperation = "multiply"; c.fillStyle = pg; c.fillRect(-3000, -30000, 6000, 60000); c.restore();
  const dg = c.createLinearGradient(0, yWB, 0, yWB + 90); dg.addColorStop(0, "rgba(20,12,6,.55)"); dg.addColorStop(1, "rgba(20,12,6,0)"); c.fillStyle = dg; c.fillRect(0, yWB, W, 90);
  glow(Math.max(30, cx - W * .2), yWB + 30, Math.min(W * .26, 320), 46, "rgba(255,244,228,.18)", "screen");
  glow(Math.max(30, cx - W * .2) + 60, yWB + 120, Math.min(W * .32, 380), 150, "rgba(255,244,230,.10)", "screen");
  glow(cx - 30, yF + 6, m.width * .95, m.width * .28, "rgba(255,246,236,.18)", "screen");
  if (PHONE) { const lg = c.createLinearGradient(0, capY, 0, H); lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(.15, "rgba(0,0,0,.1)"); lg.addColorStop(1, "rgba(0,0,0,.3)"); c.globalCompositeOperation = "source-over"; c.fillStyle = lg; c.fillRect(0, capY, W, H - capY); }
  c.restore();
  if (!PHONE && m.left + m.width + 40 + 150 + 16 <= shelfMax) shelf(c, m.left + m.width + 40, m.top + m.height * .24, 150); // only where the panel glass does not cover it
  c.save(); c.globalCompositeOperation = "multiply";
  const vg = c.createRadialGradient(W / 2, H * .5, Math.min(W, H) * .45, W / 2, H * .5, Math.hypot(W, H) * .62); vg.addColorStop(0, "#fff"); vg.addColorStop(1, "#7a6a5e"); c.fillStyle = vg; c.fillRect(0, 0, W, H); c.restore();
}

// ---------- style ----------
const STYLE = `
:host{display:block;height:100%}
.screen{
  --font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text",system-ui,"Segoe UI",Roboto,sans-serif; --num:ui-rounded,"SF Pro Rounded",var(--font);
  --accent:#0A84FF; --green:#30D158; --red:#FF453A; --amber:#FF9F0A;
  --label:#fff; --label2:rgba(255,255,255,.78); --label3:rgba(255,255,255,.66); --txtsh:0 1px 2px rgba(0,0,0,.4);
  --g-fill:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.03) 55%),linear-gradient(rgba(22,22,24,.38),rgba(22,22,24,.38));
  --g-filter:blur(12px) saturate(1.8) brightness(1.04);
  --g-shadow:inset 0 0 14px rgba(255,255,255,.05),0 1px 2px rgba(0,0,0,.14),0 10px 28px -6px rgba(0,0,0,.34);
  --g-rim:linear-gradient(135deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.16) 20%,rgba(255,255,255,.07) 50%,rgba(255,255,255,.16) 80%,rgba(255,255,255,.44) 100%);
  --p-fill:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,0) 45%),linear-gradient(rgba(22,22,24,.44),rgba(22,22,24,.44));
  --p-filter:blur(34px) saturate(1.8) brightness(.96);
  --p-shadow:inset 0 0 30px rgba(255,255,255,.04),0 1px 2px rgba(0,0,0,.14),0 30px 70px -18px rgba(0,0,0,.55);
  --well-fill:rgba(118,118,128,.22);
  --well-shadow:inset 0 0 0 .5px rgba(255,255,255,.06);
  --sep:rgba(255,255,255,.12); --r-filter:blur(12px) saturate(1.8) brightness(1.04); --fill:rgba(118,118,128,.18); --fill-on:rgba(255,255,255,.2);
}
@media (prefers-reduced-transparency:reduce){.screen{--g-fill:linear-gradient(#2c2c2e,#2c2c2e);--p-fill:linear-gradient(#1c1c1e,#1c1c1e);--g-filter:none;--p-filter:none;--r-filter:none}}
@media (prefers-contrast:more){.screen{--label2:rgba(255,255,255,.88);--label3:rgba(255,255,255,.74);--g-rim:linear-gradient(rgba(255,255,255,.75),rgba(255,255,255,.75));--fill:rgba(118,118,128,.34)}}
*{box-sizing:border-box;margin:0;padding:0}
.screen{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;font-family:var(--font);font-variant-numeric:tabular-nums;color:var(--label);-webkit-font-smoothing:antialiased;background:#1a140f;border-radius:var(--ha-card-border-radius,12px);-webkit-user-select:none;user-select:none}
button{font-family:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
button:focus{outline:none}
button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
button:disabled{cursor:default}
svg.g{width:20px;height:20px;flex:none;fill:currentColor}
.t{text-shadow:var(--txtsh)}
.sending{animation:pulse 1s ease-in-out infinite}
@keyframes pulse{50%{opacity:.55}}
.lg{position:relative;isolation:isolate;border-radius:999px}
.lg::before{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-1;pointer-events:none;background:var(--g-fill);box-shadow:var(--g-shadow);-webkit-backdrop-filter:var(--g-filter);backdrop-filter:var(--g-filter)}
.lg::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;z-index:3;background:var(--g-rim);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.lg.panel::before{background:var(--p-fill);box-shadow:var(--p-shadow);-webkit-backdrop-filter:var(--p-filter);backdrop-filter:var(--p-filter)}
.lg.panel::after{opacity:.8}
.lg.round::before{-webkit-backdrop-filter:var(--r-filter);backdrop-filter:var(--r-filter)}
.lg.tint{color:#fff}
.lg.tint::before{background:linear-gradient(rgba(10,132,255,.88),rgba(10,132,255,.88));box-shadow:inset 0 0 14px rgba(255,255,255,.12),0 1px 2px rgba(0,0,0,.16),0 10px 28px -6px rgba(0,40,110,.45)}
.well{position:absolute;inset:0;border-radius:999px;background:var(--well-fill);box-shadow:var(--well-shadow)}
.room{position:absolute;inset:0;z-index:0}
.scene{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.first{position:absolute;inset:0 var(--sar,0px) 0 var(--sal,0px);z-index:1} /* the wall runs to the screen edge, the controls stay out of the iOS side insets (_full) */
[hidden]{display:none!important}
.state{position:absolute;left:40px;top:30px}
.eyebrow{font-size:13px;font-weight:600;color:var(--label2);letter-spacing:.01em;text-transform:uppercase;white-space:nowrap}
.state h1{margin-top:6px;font-size:60px;line-height:1;font-weight:700;letter-spacing:-.03em;white-space:nowrap}
.state h1 .pc{font-weight:300;margin-left:14px}
.state h1 .pc u{text-decoration:none;font-size:.5em;font-weight:500;color:var(--label2);margin-left:5px}
.state p{margin-top:10px;font-size:17px;font-weight:500;color:var(--label2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cap{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px 0 13px;font-size:14px;font-weight:600;white-space:nowrap}
.cap svg.g{width:17px;height:17px}
.cap.act{color:#fff}
.cap.act svg.g{fill:#ffd66b}
.cap i{font-style:normal;color:var(--label2);font-weight:500}
.cap.warn svg.g{fill:var(--amber)} .cap.warn i{color:#ffb84a}
.cap:disabled{opacity:.45}
.machine{position:absolute;aspect-ratio:1080/1500}
.machine .cut{position:absolute;inset:0;clip-path:inset(.1% .3% 2.3% 1.1% round 1.4%)}
.machine img{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.machine .photo{filter:brightness(.93) contrast(1.04) saturate(.95)}
.machine .shade{filter:brightness(0);opacity:.42;-webkit-mask-image:linear-gradient(115deg,transparent 28%,rgba(0,0,0,.55) 62%,#000 100%);mask-image:linear-gradient(115deg,transparent 28%,rgba(0,0,0,.55) 62%,#000 100%)}
.machine .warm{filter:sepia(1) saturate(2.2) hue-rotate(-12deg) brightness(.95);mix-blend-mode:multiply;opacity:.3;-webkit-mask-image:linear-gradient(180deg,#000,rgba(0,0,0,.4));mask-image:linear-gradient(180deg,#000,rgba(0,0,0,.4))}
.machine .refl{top:95.4%;transform:scaleY(-1);opacity:.3;filter:blur(2.5px) brightness(.6);-webkit-mask-image:linear-gradient(0deg,rgba(0,0,0,.9),transparent 30%);mask-image:linear-gradient(0deg,rgba(0,0,0,.9),transparent 30%)}
.contact{position:absolute;left:50%;top:95.6%;width:116%;height:38px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(8,5,3,.8),rgba(8,5,3,.28) 60%,transparent);filter:blur(7px)}
.contact.tight{width:102%;height:20px;top:96.6%;filter:blur(3.5px);background:radial-gradient(closest-side,rgba(6,4,2,.95),rgba(6,4,2,.45) 70%,transparent)}
.occl{position:absolute;left:1%;right:0;bottom:2.3%;height:3%;mix-blend-mode:multiply;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(40,30,22,.6))}
.drum{position:absolute;left:22.5%;top:26.13%;width:55.56%;aspect-ratio:1;border-radius:50%;overflow:hidden;-webkit-mask-image:radial-gradient(closest-side,#000 78%,transparent 100%);mask-image:radial-gradient(closest-side,#000 78%,transparent 100%)}
.drum img{width:180%;height:auto;left:-40.5%;top:-65.33%;filter:brightness(1.1)}
.lit .drum img{filter:brightness(7) contrast(1.1) sepia(.3)}
.spin .drum{animation:turn 2.6s linear infinite}
.spin .drum img{filter:brightness(7) contrast(1.1) sepia(.3) blur(.5px)}
@keyframes turn{to{transform:rotate(360deg)}}
.glowin{position:absolute;left:14%;top:20%;width:72.5%;aspect-ratio:1;border-radius:50%;pointer-events:none;opacity:0;background:radial-gradient(closest-side,rgba(255,236,200,.30),rgba(255,226,180,.10) 55%,transparent 72%)}
.lit .glowin{opacity:1}
.doorsh{position:absolute;left:6%;top:14.3%;width:88.5%;aspect-ratio:1;border-radius:50%;pointer-events:none;background:linear-gradient(125deg,rgba(255,255,255,.16) 0 18%,transparent 34% 70%,rgba(255,255,255,.05) 100%)}
.ring{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ring .trk{fill:none;stroke:rgba(255,255,255,.14);stroke-width:14}
.ring .arcp{fill:none;stroke:var(--rc,#2f95ff);stroke-width:14;stroke-linecap:round;filter:drop-shadow(0 0 6px var(--rc,#2f95ff))}
.doortx{position:absolute;left:50.28%;top:46.13%;transform:translate(-50%,-50%);text-align:center;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.9),0 0 2px rgba(0,0,0,.8);white-space:nowrap;isolation:isolate}
.doortx::before{content:"";position:absolute;inset:-18% -22%;z-index:-1;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.62),rgba(0,0,0,.4) 55%,transparent)}
.doortx b{display:block;font-family:var(--num);font-weight:600;font-size:calc(var(--mw)*.2);line-height:.95;letter-spacing:-.02em}
.doortx b u{text-decoration:none;font-size:.36em;margin-left:.12em;color:rgba(255,255,255,.8)}
.doortx small{display:block;margin-top:calc(var(--mw)*.02);font-size:calc(var(--mw)*.046);font-weight:600;color:rgba(255,255,255,.82);letter-spacing:.01em}
.doortx svg{width:calc(var(--mw)*.2);height:calc(var(--mw)*.2);fill:#4be07a;filter:drop-shadow(0 0 12px rgba(48,209,88,.8))}
.lcd{position:absolute;left:62.4%;top:2.8%;width:13.9%;height:8%;background:#07080a;color:#e9eef5;display:flex;flex-direction:column;justify-content:center;padding-left:6%;font-size:calc(var(--mw)*.021);font-weight:600;line-height:1.25;overflow:hidden}
.lcd span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lcd b{font-family:var(--num);font-size:calc(var(--mw)*.03);line-height:1.15}
.keysoff{display:none}
.st-off .machine .photo{filter:brightness(.52) contrast(1.05) saturate(.9)}
.st-off .keysoff{display:block;position:absolute;left:76.3%;top:2.8%;width:17%;height:8%;background:#050506}
.wake{position:absolute;display:none;align-items:center;gap:8px;height:40px;padding:0 14px 0 11px;font-size:13.5px;font-weight:650;white-space:nowrap;color:#fff}
.wake::before{background:linear-gradient(rgba(255,159,10,.55),rgba(255,159,10,.55))!important}
.wake svg.g{width:16px;height:16px}
.wake s{position:absolute;right:26px;top:100%;width:1.5px;height:var(--stem,30px);background:rgba(255,200,120,.9)}
.wake s::after{content:"";position:absolute;left:-5px;bottom:-6px;width:11px;height:11px;border-radius:50%;border:2px solid #ffc878;box-sizing:border-box}
.st-off .wake{display:flex}
.wake.below s{top:auto;bottom:100%}
.wake.below s::after{bottom:auto;top:-6px}
.stacts{position:absolute;display:flex;gap:10px;justify-content:center;transform:translateX(-50%)}
.stats{position:absolute}
.stats div{margin-bottom:16px;white-space:nowrap}
.stats b{display:block;font-family:var(--num);font-size:46px;font-weight:600;line-height:1;letter-spacing:-.02em}
.stats b u{text-decoration:none;font-size:.5em;color:var(--label2);margin-left:5px}
.stats small{display:block;font-size:13px;font-weight:600;color:rgba(255,255,255,.9);margin-top:2px;text-shadow:0 1px 3px rgba(0,0,0,.75)}
.lcaps{position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:10px}
.arc{position:absolute;left:0;top:0;width:0;height:0}
.arc .pb{position:absolute;width:46px;height:46px;margin:-23px;border-radius:50%;display:grid;place-items:center;touch-action:none;transition:width .18s,height .18s,margin .18s}
.arc .pb:not(:disabled){cursor:grab}
.arc .pb,.arc .pb *{-webkit-user-select:none;user-select:none;-webkit-user-drag:none;-webkit-touch-callout:none}
.arc .pb .pic{transition:width .18s,height .18s}
.arc .pb.wait::after{animation:wwait 1.1s ease-in-out infinite}
@keyframes wwait{50%{opacity:.3}}
.arc .pb .pic{width:38px;height:38px;box-shadow:none}
.arc .pb.on{width:64px;height:64px;margin:-32px}
.arc .pb.on .pic{width:54px;height:54px}
.arc .pb.on::after{background:none;padding:0;box-shadow:0 0 0 2.5px rgba(255,255,255,.92),0 4px 14px rgba(0,0,0,.35)}
.arc .pb::before{-webkit-backdrop-filter:none;backdrop-filter:none}
.arc .lab{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font-size:14px;font-weight:700;text-shadow:var(--txtsh)}
.arc .lab i{font-style:normal;font-weight:500;color:var(--label2)}
.added{display:none}
/* dock */
.dock{position:absolute;z-index:2;left:24px;right:24px;bottom:20px;display:flex;align-items:center;gap:14px;row-gap:12px;flex-wrap:nowrap;border-radius:49px;height:98px;padding:0 20px 0 18px}
.vsep{width:1px;height:40px;background:var(--sep);flex:none}
.row1{display:flex;align-items:center;gap:12px;flex:none}
.start{text-align:left;display:flex;align-items:center;gap:12px;height:64px;width:auto;min-width:256px;max-width:340px;padding:0 22px 0 10px;min-width:0}
.start .orb{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none;background:rgba(255,255,255,.22)}
.start .tx{min-width:0}
.start b{display:block;font-size:20px;font-weight:700;letter-spacing:-.01em;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.start small{display:block;font-size:13px;font-weight:500;opacity:.9;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.start.dis{color:var(--label2)}
.start.dis::before{background:var(--g-fill);box-shadow:var(--g-shadow)}
.start.dis .orb{background:rgba(255,255,255,.1)}
.start.warn::before{background:linear-gradient(rgba(255,159,10,.55),rgba(255,159,10,.55));box-shadow:var(--g-shadow)}
.start.warn{color:#fff}
.start.plug::before{background:linear-gradient(rgba(48,209,88,.5),rgba(48,209,88,.5));box-shadow:var(--g-shadow)}
.start.plug{color:#fff}
.rbtn{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;flex:none;color:#fff}
.rbtn svg.g{width:22px;height:22px}
.rbtn.stop svg.g{fill:#ff6a60}
.best{display:flex;align-items:center;gap:11px;height:60px;padding:0 18px 0 8px;text-align:left;color:#fff;position:relative;flex:none}
.best:disabled{opacity:.72}
.best .orb{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none;background:rgba(48,209,88,.32)}
.best b{display:block;font-size:15px;font-weight:700;line-height:1.15;white-space:nowrap}
.best small{display:block;font-size:12.5px;font-weight:500;color:var(--label2);white-space:nowrap}
.soon{display:inline-block;margin-left:7px;padding:1.5px 6px 2px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.9);background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.35);vertical-align:1.5px}
.best .bsoon{display:none}
.best.on .orb{background:rgba(48,209,88,.55)}
.slider{position:relative;flex:1;min-width:0;padding:0 4px}
.shead{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;font-weight:600;color:var(--label2);margin:0 2px 9px;white-space:nowrap}
.shead b{color:var(--label);font-size:15px;font-weight:700}
.track{position:relative;height:18px;margin:0 12px;cursor:pointer;touch-action:none}
.fillv{position:absolute;left:0;top:4px;bottom:4px;border-radius:999px;background:#fff}
.dt{position:absolute;top:50%;width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:var(--label3);z-index:1}
.thumb{position:absolute;top:50%;width:44px;height:28px;margin:-14px 0 0 -22px;z-index:2;border-radius:999px;background:#fff;box-shadow:0 .5px 1px rgba(0,0,0,.14),0 4px 12px rgba(0,0,0,.3)}
.ticks{position:relative;height:16px;margin:8px 12px 0;font-size:12.5px;font-weight:600;color:var(--label3)}
.ticks button{position:absolute;top:-4px;padding:2px 2px;transform:translateX(-50%);white-space:nowrap;font-size:12.5px;font-weight:600;color:var(--label3)}
.ticks button:first-child{transform:none}.ticks button:last-child{transform:translateX(-100%)}
.ticks .on{color:var(--label)}
.segrow{display:flex;align-items:center;gap:14px;flex:0 0 auto;min-width:0}
.seg{position:relative;height:52px;display:flex;padding:4px;flex:1;min-width:0}
.seg button{position:relative;z-index:2;flex:1;font-size:14.5px;font-weight:600;color:var(--label2);padding:0 10px;white-space:nowrap;min-height:44px;border-radius:999px;isolation:isolate}
.seg button.on{color:var(--label);font-weight:700}
.seg button.on::before,.tabbar button.on::before{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-1;background:var(--fill-on);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.24),0 2px 10px rgba(0,0,0,.2)}
.locked{font-size:12px;font-weight:600;color:var(--label3);display:inline-flex;align-items:center;gap:4px;margin-left:8px}
.locked svg{width:11px;height:11px;fill:currentColor}
.ro .thumb{background:#d1d1d6}
.ro .fillv{opacity:.7}
.ro .track,.ro .ticks button,.ro .seg button,.tfix .track,.tfix .ticks button{cursor:default}
.slider.tfix .track,.slider.tfix .ticks{opacity:.38;filter:saturate(.3)}
.st-off .dock .slider,.st-off .dock .segrow,.st-off .dock .best,.st-off .dock .rbtn,.st-off .dock .steps,.st-off .stacts,.st-off .arc{opacity:.38;filter:saturate(.3)}
.st-off .pgrid,.st-off .chips,.st-off .two .card:first-child{opacity:.4;filter:saturate(.3)}
.steps{display:none}
/* right panel */
.main{position:absolute;z-index:2;right:24px;top:100px;bottom:136px;width:452px;border-radius:38px;padding:16px}
.phead{display:flex;justify-content:space-between;align-items:center;height:48px;gap:10px}
.ptabs{height:48px;flex:none}
.ptabs button{display:flex;align-items:center;padding:0 12px;font-size:14px;height:40px;min-height:40px;flex:none}
.ptabs svg.g{display:none}
.pane{display:none;position:absolute;left:20px;right:20px;top:78px;bottom:18px;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;padding-bottom:6px;
  --ft:0px;--fb:0px;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 var(--ft),#000 calc(100% - var(--fb)),transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 var(--ft),#000 calc(100% - var(--fb)),transparent 100%)}
.pane.ft{--ft:22px}.pane.fb{--fb:44px}
.pane::-webkit-scrollbar{display:none}
.pane.on{display:block}
.sec{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0 4px 10px;font-size:13px;font-weight:650;letter-spacing:.04em;text-transform:uppercase;color:var(--label3)}
.sec span{text-transform:none;letter-spacing:0;font-size:13.5px;font-weight:600;color:var(--label2);text-align:right}
.sec span b{color:var(--label)}
.pgrid{display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));gap:8px;margin-bottom:16px}
.pg{position:relative;height:74px;padding:0 4px;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:11.5px;font-weight:600;color:var(--label2);text-align:center;line-height:1.1;background:var(--fill)}
.pg .pic{width:34px;height:34px}
.pic{width:40px;height:40px;border-radius:50%;overflow:hidden;flex:none;background:#0b0c0e;box-shadow:0 0 0 1px rgba(255,255,255,.22),0 3px 8px rgba(0,0,0,.5)}
.pic img{width:118%;height:118%;margin:-9%;display:block}
.pg.on{color:#fff;font-weight:700;background:var(--fill-on);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.8)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
.chip{height:38px;padding:0 14px;border-radius:999px;display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;color:var(--label2);background:var(--fill)}
.chip.on{color:#fff;background:var(--fill-on);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.3)}
.chip.on::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--green)}
.chip.unk{color:var(--label3)}
.two{display:grid;grid-template-columns:1fr;gap:10px}
.card{border-radius:22px;padding:13px 16px;background:var(--fill);min-width:0}
.card h4{font-size:13px;font-weight:600;color:var(--label2);display:flex;align-items:center;gap:6px}
.card h4 svg{width:14px;height:14px;fill:currentColor}
.card .v{margin-top:5px;font-size:19px;font-weight:700;letter-spacing:-.01em;white-space:nowrap;display:flex;align-items:center;justify-content:space-between;gap:8px}
.card .v small{font-size:13px;font-weight:500;color:var(--label2)}
.card p{margin-top:3px;font-size:12.5px;color:var(--label3);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.card.warn h4{color:#ffb84a}
.stp{display:inline-flex;gap:6px}
.stp button{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:18px;font-weight:500;background:var(--fill)}
.stp button:disabled{opacity:.35}
.wk{display:flex;gap:10px;align-items:flex-end;margin:0 4px 14px}
.wk .tot{flex:none;width:150px}
.wk .tot b{display:block;font-family:var(--num);font-size:40px;font-weight:600;line-height:1}
.wk .tot b u{text-decoration:none;font-size:.5em;color:var(--label2);margin-left:4px}
.wk .tot small{display:block;margin-top:5px;font-size:13px;font-weight:500;color:var(--label2)}
.bars{flex:1;display:flex;align-items:flex-end;gap:6px;height:104px}
.bar{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:11.5px;font-weight:600;color:var(--label3);min-width:0}
.bar em{font-style:normal;color:var(--label2);margin-bottom:4px}
.bar i{display:block;width:100%;max-width:44px;border-radius:8px 8px 3px 3px;background:rgba(255,255,255,.34);min-height:3px}
.bar.now i{background:var(--accent)}
.bar.now em,.bar.now span{color:#fff}
.bar span{margin-top:5px}
.hl{border-top:1px solid var(--sep)}
.mnav{display:flex;align-items:center;gap:8px;text-transform:none;letter-spacing:0;font-size:14px;color:var(--label)}
.mnav b{font-weight:650;min-width:118px;text-align:center}
.mnav button{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:18px;line-height:1;background:var(--fill);color:inherit}
.mnav button:disabled{opacity:.3}
.mk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 10px}
.mk div{padding:10px 12px;border-radius:16px;background:var(--fill)}
.mk b{display:block;font-family:var(--num);font-size:24px;font-weight:600;line-height:1.1}
.mk b u{text-decoration:none;font-size:.55em;color:var(--label2);margin-left:3px}
.mk small{display:block;margin-top:3px;font-size:12px;font-weight:500;color:var(--label2)}
.ml{margin:0 0 16px;border-top:1px solid var(--sep)}
.mr{display:grid;grid-template-columns:30px 1fr 40px 74px 50px;align-items:center;gap:8px;height:44px;border-bottom:1px solid var(--sep);padding:0 4px;font-size:14px;font-weight:600}
.mr .pic{width:30px;height:30px}
.mr .nm{min-width:0}.mr .nm b{display:block;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mr .n{text-align:right;font-family:var(--num);font-size:15px;white-space:nowrap}
.mr .n u{text-decoration:none;font-size:.7em;color:var(--label2);margin-left:3px}
.hr{display:grid;grid-template-columns:38px 1fr 56px 70px 46px;align-items:center;gap:8px;height:56px;border-bottom:1px solid var(--sep);padding:0 4px;font-size:14px;font-weight:600}
.hr .pic{width:38px;height:38px}
.hr .nm{min-width:0}
.hr .nm b{display:block;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hr .nm small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;font-size:12.5px;font-weight:500;color:var(--label2);margin-top:1px}
.hr .n{text-align:right;font-family:var(--num);font-size:17px;white-space:nowrap}
.hr .n u{text-decoration:none;font-size:.68em;color:var(--label2);margin-left:3px}
.hr .n.wait{font-family:var(--font);font-size:12.5px;color:var(--label3);font-weight:500;grid-column:span 3}
.hr.new{margin:0 -8px;padding:0 12px;border-radius:18px;border-bottom-color:transparent;background:rgba(48,209,88,.18);box-shadow:inset 0 0 0 .5px rgba(80,225,120,.4)}
.tag{display:inline-block;margin-left:8px;padding:1.5px 7px 2px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;vertical-align:1.5px;color:#0b2a14;background:#5fe487}
.tag.live{color:#fff;background:var(--accent)}
.hfoot{margin:10px 4px 0;font-size:12.5px;color:var(--label3);font-weight:500}
.empty{margin:18px 4px 0;padding:26px 20px;border-radius:24px;text-align:center;background:var(--fill)}
.empty .ei{width:56px;height:56px;margin:0 auto 12px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.empty .ei svg{width:28px;height:28px;fill:var(--label2)}
.empty h3{font-size:18px;font-weight:700}
.empty p{margin-top:6px;font-size:13.5px;color:var(--label2);font-weight:500;line-height:1.4}
.rw{display:flex;align-items:center;gap:12px;min-height:50px;border-bottom:1px solid var(--sep);padding:0 4px;font-size:15px;font-weight:600}
.rw:last-child{border-bottom:0}
.rw small{display:block;font-size:12.5px;font-weight:500;color:var(--label2);margin-top:1px}
.rw .gx{flex:1;min-width:0}
.rw .val{color:var(--label2);font-weight:600;font-size:14px;white-space:nowrap}
.rw .ck{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;flex:none;background:rgba(48,209,88,.22);box-shadow:inset 0 0 0 1px rgba(80,225,120,.6)}
.rw .ck svg{width:13px;height:13px;fill:#5fe487}
.rw .ck.no{background:rgba(255,159,10,.22);box-shadow:inset 0 0 0 1px rgba(255,180,70,.7)}
.sw{width:50px;height:30px;border-radius:999px;flex:none;position:relative;background:rgba(120,120,128,.32)}
.sw::after{content:"";position:absolute;left:2px;top:2px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.sw.on{background:var(--green)}.sw.on::after{left:22px}
.sw:disabled{opacity:.4}
.sec2{margin-top:16px}
.maint{display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px;border-radius:26px;padding:18px 20px;margin-bottom:16px;background:var(--fill)}
.maint .cnt{width:84px;height:84px;border-radius:50%;flex:none;display:grid;place-items:center;position:relative}
.maint .cnt svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.maint .cnt b{font-family:var(--num);font-size:38px;line-height:1}
.maint .mt{flex:1;min-width:160px}
.maint h3{font-size:19px;font-weight:700;letter-spacing:-.01em}
.maint p{margin-top:4px;font-size:13.5px;color:var(--label2);font-weight:500}
.toast{position:absolute;z-index:6;display:none;align-items:center;gap:12px;height:66px;padding:0 18px 0 12px;border-radius:26px;white-space:nowrap;right:24px;top:20px;width:452px}
.toast::before{background:linear-gradient(rgba(28,28,30,.5),rgba(28,28,30,.5))!important;-webkit-backdrop-filter:blur(30px) saturate(1.8)!important;backdrop-filter:blur(30px) saturate(1.8)!important}
.toast .ti{width:42px;height:42px;border-radius:12px;flex:none;display:grid;place-items:center;background:var(--green)}
.toast .ti svg{width:24px;height:24px;fill:#fff}
.toast .tt{min-width:0}
.toast b{display:block;font-size:15px;font-weight:700}
.toast small{display:block;font-size:13px;font-weight:500;color:var(--label2);margin-top:1px;overflow:hidden;text-overflow:ellipsis}
.toast time{margin-left:auto;padding-left:14px;font-size:12px;color:var(--label3);font-weight:600;align-self:flex-start;margin-top:13px}
.has-toast .toast{display:flex}
.scrim{position:absolute;inset:0;z-index:8;display:none;place-items:center;background:rgba(10,7,5,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.has-dlg .scrim{display:grid}
.dlg{width:400px;max-width:calc(100% - 32px);border-radius:34px;padding:26px 24px 20px;text-align:center}
.dlg::before{background:linear-gradient(rgba(28,28,30,.62),rgba(28,28,30,.62))!important;-webkit-backdrop-filter:blur(40px) saturate(1.8)!important;backdrop-filter:blur(40px) saturate(1.8)!important}
.dlg h3{font-size:22px;font-weight:700;letter-spacing:-.01em}
.dlg p{margin-top:8px;font-size:15px;color:var(--label2);font-weight:500;line-height:1.35}
.dlg .bt{display:flex;gap:10px;margin-top:20px}
.dlg .bt button{flex:1;height:54px;font-size:17px;font-weight:650}
.dlg .bt .danger{color:#fff}
.dlg .bt .danger::before{background:linear-gradient(rgba(255,69,58,.9),rgba(255,69,58,.9))}
.tabbar{display:none}
.close,.ptitle{display:none}
/* tablet: two-row dock, smaller left column */
.mid .dock{flex-wrap:wrap;height:auto;padding:14px 18px;border-radius:36px}
.mid .dock .vsep{display:none}
.mid .segrow{flex:1 1 100%}
.mid .best .tx{display:none}
.mid .best{width:60px;padding:0;justify-content:center;border-radius:50%}
.mid .best .orb{width:60px;height:60px;background:none;box-shadow:none}
.mid .best .orb svg{fill:#7be79a}
.mid .best .bsoon,.phone .best .bsoon{display:block;position:absolute;left:50%;bottom:-7px;transform:translateX(-50%);padding:2px 6px;border-radius:999px;font-size:9.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:rgba(40,44,52,.95);box-shadow:0 0 0 .5px rgba(255,255,255,.4);z-index:4;white-space:nowrap}
.mid .stats b{font-size:40px}
.port .stats{display:flex;justify-content:space-between}.port .stats div{margin-bottom:0}
.port .slider{flex:1 1 100%}
.mid .state h1{font-size:50px}.side .state h1{font-size:40px}.side .dock{padding:10px 16px;row-gap:8px}.side .start{height:56px}.side .dock .seg{height:46px} /* a slimmer bar, a bigger machine (0.1.20) */
/* phone */
.phone .state{left:22px;top:22px;right:22px}
.phone .eyebrow{font-size:11.5px}
.phone .state h1{font-size:40px;margin-top:4px}
.phone .state h1 .pc{margin-left:10px}
.phone .state p{font-size:14.5px;margin-top:7px}
.phone .dock{left:16px;right:16px;bottom:auto;padding:0;gap:12px;border-radius:0;flex-wrap:wrap;height:auto}
.phone .dock::before,.phone .dock::after{display:none}
.phone .row1{flex:1 1 100%;min-width:0}
.phone .start{flex:1;width:auto;min-width:0;max-width:none}
.phone .vsep,.phone .slider,.phone .segrow,.phone .stacts,.phone .lcaps,.phone .arc .lab{display:none}
.phone .best{width:60px;padding:0;justify-content:center;border-radius:50%}
.phone .best .tx{display:none}
.narrow .row1{gap:8px}.phone.narrow .rbtn,.phone.narrow .best,.phone.narrow .best .orb{width:52px;height:52px}.narrow .start{padding-right:14px}.narrow .start small{font-size:12px}
.narrow .best .bsoon{font-size:8.5px;padding:2px 4px;letter-spacing:.02em}
.phone .best .orb{width:60px;height:60px;background:none;box-shadow:none}
.phone .best .orb svg{fill:#7be79a}
.phone .steps{display:flex;flex:1 1 100%;gap:10px}
.steps .sp{flex:1;height:52px;display:flex;align-items:center;justify-content:space-between;padding:0 6px;font-size:15.5px;font-weight:700;min-width:0}
.steps .sp small{display:block;font-size:11px;font-weight:600;color:var(--label2);text-align:center;white-space:nowrap}
.steps .sp div{text-align:center;line-height:1.15;min-width:0;white-space:nowrap}
.steps .sp button{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08);flex:none}
.steps .sp button svg{width:20px;height:20px;fill:var(--label2)}
.steps .sp button:disabled{opacity:.3}
.phone .main{display:none;left:12px;right:12px;top:12px;bottom:92px;width:auto;border-radius:34px;padding:14px}
.phone .main::before{background:var(--p-fill),linear-gradient(rgba(28,28,30,.7),rgba(28,28,30,.7));-webkit-backdrop-filter:blur(40px) saturate(1.8);backdrop-filter:blur(40px) saturate(1.8)}
.phone.has-sheet .main{display:block;z-index:5}
.phone.sheet-open .close{display:grid;place-items:center;position:absolute;right:14px;top:14px;width:44px;height:44px;border-radius:50%;z-index:4}
.close svg{width:20px;height:20px;fill:#fff}
.phone .phead{display:block;height:auto}
.phone .ptabs{display:none}
.phone .ptitle{display:block;font-size:26px;font-weight:700;letter-spacing:-.02em;padding:6px 6px 0}
.phone .pane{left:16px;right:16px;top:62px;bottom:14px}
.phone .wk{gap:8px}.phone .wk .tot{width:112px}.phone .wk .tot b{font-size:38px}
.phone .bars{gap:5px;height:92px}
.phone .hr{grid-template-columns:34px 1fr 46px 60px 36px;gap:6px;font-size:13.5px;height:54px}
.phone .hr .pic{width:34px;height:34px}
.phone .hr .n{font-size:16px}
.phone .tabbar{display:flex;position:absolute;z-index:7;left:16px;right:16px;bottom:16px;height:64px;padding:4px}
.tabbar button{flex:1;position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:11.5px;font-weight:650;color:#fff;border-radius:999px;isolation:isolate}
.tabbar button svg.g{width:23px;height:23px}
.tabbar button.on svg.g{fill:#4da3ff}
.phone .toast{left:12px;right:12px;top:12px;width:auto;height:62px}
.phone.has-toast .state{top:88px}
.phone.has-sheet .toast{display:none}
.phone .stats{display:flex;justify-content:space-around;text-align:center;left:16px;right:16px}
.phone .stats div{margin:0}
.phone .stats b{font-size:34px}
.phone.short .state,.phone.short .toast,.phone.short .stats{left:var(--col)}
.phone.short .wake{display:none}
.phone.wide .dock{left:var(--col)}
.phone.short.has-toast .state{top:80px}
.phone.tight .eyebrow{display:none}.phone.tight .state h1{font-size:34px;margin-top:0}
.phone .stats small{font-size:12px}
.phone .added{display:flex;position:absolute;left:16px;right:16px;height:46px;align-items:center;gap:9px;padding:0 14px;font-size:13.5px;font-weight:600;white-space:nowrap}
.phone .added::before{background:linear-gradient(rgba(48,209,88,.22),rgba(48,209,88,.22))}
.phone .added svg.g{fill:#5fe487;width:18px;height:18px}
.phone .added i{font-style:normal;color:var(--label2);font-weight:500;margin-left:auto}
.phone .arc .pb,.arc.compact .pb{width:40px;height:40px;margin:-20px}
.phone .arc .pb .pic,.arc.compact .pb .pic{width:33px;height:33px}
.phone .arc .pb.on,.arc.compact .pb.on{width:56px;height:56px;margin:-28px}
.phone .arc .pb.on .pic,.arc.compact .pb.on .pic{width:47px;height:47px}
/* iPhone Duo: iOS keeps its camera and clock in the top right corner (--sar wide). Open, or folded and held upright (cover), only that corner
   is kept free and the rest runs to the edge; folded on its side the whole column stays free */
.cover .first,.screen:not(.phone) .first{right:0}
.screen:not(.phone) .toast{right:calc(24px + var(--sar,0px))}
.cover .eyebrow{display:none}
.cover .state{top:16px;right:calc(var(--sar,0px) + 2px)} /* Apple's default text sizes: Large Title 34, Headline 17, Subhead 15, Footnote 13, Caption 12 and 11 */
.cover .state h1{font-size:40px;line-height:46px;letter-spacing:-.02em;margin-top:0}
.cover .state p{font-size:15px;line-height:20px;margin-top:1px;white-space:normal;color:rgba(255,255,255,.94)}
.cover .toast{left:12px;right:calc(var(--sar,0px) + 2px);height:62px}
.cover.has-toast .state{top:84px}.cover.has-toast .state p{display:none} /* the toast says the same */
.cover .stats{display:none} /* in the door, or under the title */
.cover .doortx .kw{font-size:calc(var(--mw)*.15);margin-top:2px}.cover .doortx .kw u{font-size:max(12px,.42em)}.cover .doortx small{font-size:13px;color:#fff}.cover .doortx::before{inset:-26% -14%;background:radial-gradient(closest-side,rgba(0,0,0,.84),rgba(0,0,0,.74) 75%,transparent)}.cover .doortx:has(.kw) svg{width:calc(var(--mw)*.14);height:calc(var(--mw)*.14)}
/* secondary buttons in a column under the clock, where the Duo keeps them: a 48 px disc over its name */
.cover .stacts{display:flex;flex-direction:column;align-items:center;gap:14px;width:84px;transform:none}
.cover .stacts>button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:5px;width:100%;height:auto;min-height:66px;padding:0;font-size:12px;line-height:16px;font-weight:600;color:#fff;border-radius:24px}
.cover .stacts>button::before,.cover .stacts>button::after{inset:0 auto auto 18px;width:48px;height:48px;border-radius:50%}
.cover .stacts .rl svg{width:22px;height:22px;margin:13px 0;fill:#fff}
.cover .best .orb{width:48px;height:48px;background:none;box-shadow:none}.cover .best .orb svg{width:24px;height:24px}
.cover .best .tx{display:block;margin:0}.cover .best .tx b{font-size:12px;line-height:16px;font-weight:600;text-align:center;text-shadow:var(--txtsh)}.cover .best .tx small,.cover .best .soon,.cover .best.on .bsoon{display:none}
.cover .best .bsoon{display:block;position:static;transform:none;padding:0;margin-top:-5px;background:none;border:0;box-shadow:none;font-size:12px;line-height:16px;letter-spacing:0;text-transform:none;color:#7be79a;text-shadow:var(--txtsh)}
/* the controls in one sheet of glass */
.cover .dock{left:12px;right:12px;padding:12px;gap:10px;border-radius:34px}
.cover .dock::before,.cover .dock::after{display:block}
.cover .row1{gap:10px}.cover .start{height:52px;padding-left:7px}.cover .start .orb{width:38px;height:38px}.cover .start b{font-size:17px;line-height:20px}.cover .start small{font-size:13px;line-height:17px;margin:0;opacity:1}.cover .start.tint::before{background:linear-gradient(#0068da,#0068da)}
.cover .rbtn{width:52px;height:52px}
.cover .steps .sp{height:44px;padding:0;font-size:15px}.cover .steps .sp small{font-size:11px}.cover .steps .sp button{width:44px;height:44px;border:5px solid transparent;background-clip:padding-box}
.cover .tabbar{left:12px;right:12px;bottom:12px;height:62px}.cover .tabbar button{font-size:11px}
.cover .arc .pb{width:48px;height:48px;margin:-24px}.cover .arc .pb .pic{width:40px;height:40px}
.cover .arc .pb.on{width:66px;height:66px;margin:-33px}.cover .arc .pb.on .pic{width:56px;height:56px}
/* a page: its title at the very top, its content right under it, only the clock's corner kept free */
.cover .ptitle{font-size:40px;line-height:46px;padding:8px var(--sar,0px) 0 20px}
.cover .main{top:8px;bottom:84px;padding:0}.cover.has-sheet .dock,.cover.has-sheet .stacts{visibility:hidden}
.cover .pane{top:58px;left:0;right:0;bottom:0;padding:8px 18px 18px;
  -webkit-mask-image:linear-gradient(180deg,transparent 0,#000 var(--ft),#000 calc(100% - var(--fb)),transparent 100%),radial-gradient(ellipse 84px 112px at 100% 22px,transparent 78%,#000);-webkit-mask-composite:source-in;
  mask-image:linear-gradient(180deg,transparent 0,#000 var(--ft),#000 calc(100% - var(--fb)),transparent 100%),radial-gradient(ellipse 84px 112px at 100% 22px,transparent 78%,#000);mask-composite:intersect}
.cover .pane.ft{--ft:44px}.cover .pane.fb{--fb:52px}
.cover .empty{margin-top:104px}.cover .hl+.empty{margin-top:56px}.cover .rw{padding-top:8px;padding-bottom:8px}.cover .hl:first-child>:first-child small{white-space:normal}.cover .hr .wait{white-space:normal;width:78px;font-size:13px;line-height:17px}
.cover .pane>.maint:first-child,.cover .pane>.wk:first-child,.cover .pane>.hl:first-child>:first-child,.cover .pane>.sec:first-child+.rw{margin-right:58px}
.cover .rw{font-size:16.5px;min-height:56px}.cover .rw small{font-size:13.5px}
.cover .wk .tot{width:134px}
.cover .mr .n u,.cover .hr .n u,.cover .pane .tag,.cover .pane .soon{font-size:11px}.cover .mnav button{position:relative}.cover .sw::before,.cover .mnav button::after{content:"";position:absolute;inset:-7px} /* 44 px to tap */
.cover.sheet-open .close{right:calc(var(--sar,0px) + 2px)}
/* folded Duo: tab bar shaped and glazed like the iOS Dock (continuous corners, 26 on a 66 bar; concentric selection; Dock glass, darker at night for the OLED) */
.cover{--dk-r:26px;--dk-fill:rgba(255,255,255,.24);--dk-blur:blur(50px);
  --dk-sh:inset 0 1px .5px rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.14),inset 0 0 16px rgba(255,255,255,.09),0 0 0 .5px rgba(0,0,0,.18),0 10px 30px rgba(0,0,0,.2);
  --dk-rim:linear-gradient(155deg,rgba(255,255,255,.75),rgba(255,255,255,.14) 38%,rgba(255,255,255,.05) 62%,rgba(255,255,255,.38))}
.cover:not(.day){--dk-fill:rgba(0,0,0,.3)}
/* only the background shows through the tab bar: plain blur, no tint, no saturation, no lens */
/* folded column: no lens refraction and a centred soft shadow, so no crescent under the round buttons */
.cover .stacts .cap::before,.cover .stacts>button::before,.cover .hchips .hc::before{background:var(--g-fill)!important;-webkit-backdrop-filter:blur(16px) saturate(1.9) brightness(1.08)!important;backdrop-filter:blur(16px) saturate(1.9) brightness(1.08)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.7),inset 0 1px 0 rgba(255,255,255,.75),0 4px 14px rgba(0,0,0,.14)!important}
.cover:not(.day) .stacts .cap::before,.cover:not(.day) .stacts>button::before,.cover:not(.day) .hchips .hc::before{box-shadow:inset 0 0 0 .5px rgba(255,255,255,.34),inset 0 1px 0 rgba(255,255,255,.4),0 4px 16px rgba(0,0,0,.45)!important}
/* robot name above the state, like an eyebrow over a large title */
.cover .state .eyebrow{display:block;font-size:13px;line-height:16px;font-weight:600;letter-spacing:.01em;text-transform:none;color:var(--label2);margin:0}
.cover .tabbar{height:66px;padding:5px}
.cover .tabbar,.cover .tabbar::before,.cover .tabbar::after{border-radius:var(--dk-r)!important}
.cover .tabbar::before{background:var(--dk-fill)!important;-webkit-backdrop-filter:var(--dk-blur)!important;backdrop-filter:var(--dk-blur)!important;box-shadow:var(--dk-sh)!important}
.cover .tabbar::after{background:var(--dk-rim)!important}
.cover .tablens,.cover .tablens::before,.cover .tabbar .well{border-radius:calc(var(--dk-r) - 5px)!important}
/* folded Duo: Liquid Glass, clear and bright; OLED: black-based tints at night (no grey), more colour and contrast behind the glass */
@media (prefers-reduced-transparency:no-preference){
.screen:is(.cover,.side){--g-fill:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.07) 55%),linear-gradient(rgba(255,255,255,.04),rgba(255,255,255,.04));--g-filter:blur(14px) saturate(1.5) brightness(1.18);--r-filter:blur(14px) saturate(1.5) brightness(1.18);
  --g-rim:linear-gradient(135deg,rgba(255,255,255,.8) 0%,rgba(255,255,255,.22) 22%,rgba(255,255,255,.08) 50%,rgba(255,255,255,.22) 78%,rgba(255,255,255,.6) 100%);
  --g-shadow:inset 0 0 14px rgba(255,255,255,.08),0 1px 2px rgba(0,0,0,.2),0 10px 28px -8px rgba(0,0,0,.45);
  --p-fill:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04) 45%),linear-gradient(rgba(255,255,255,.03),rgba(255,255,255,.03));--p-filter:blur(30px) saturate(1.5) brightness(1.14);
  --fill:rgba(255,255,255,.1);--well-fill:rgba(255,255,255,.1);--fill-on:rgba(255,255,255,.26);--sep:rgba(255,255,255,.16);--txtsh:0 1px 3px rgba(0,0,0,.6);--label2:rgba(255,255,255,.86)}
.screen.cover.day{--g-fill:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.18) 55%),linear-gradient(rgba(255,255,255,.14),rgba(255,255,255,.14));--g-filter:blur(14px) saturate(1.9) brightness(1.08);--r-filter:blur(14px) saturate(1.9) brightness(1.08);
  --g-rim:linear-gradient(135deg,rgba(255,255,255,1) 0%,rgba(255,255,255,.45) 22%,rgba(255,255,255,.2) 50%,rgba(255,255,255,.45) 78%,rgba(255,255,255,.9) 100%);
  --g-shadow:inset 0 0 14px rgba(255,255,255,.35),0 1px 2px rgba(50,45,40,.08),0 10px 28px -8px rgba(50,45,40,.2);
  --p-fill:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,.1) 45%),linear-gradient(rgba(255,255,255,.2),rgba(255,255,255,.2));--p-filter:blur(30px) saturate(1.9) brightness(1.08);
  --fill:rgba(255,255,255,.4);--well-fill:rgba(255,255,255,.38);--fill-on:#fff;--sep:rgba(30,30,36,.1);--txtsh:none;--label2:rgba(22,24,29,.76)}
.screen:is(.cover,.side) .room,.screen:is(.cover,.side) .bg{filter:saturate(1.22) contrast(1.05)}
.screen:is(.cover,.side):not(.day) .room,.screen:is(.cover,.side):not(.day) .bg{filter:brightness(.62) contrast(1.25) saturate(1.5)} /* OLED: near-black room, the lit machine and the colours pop */
}
@supports (corner-shape:squircle){.cover .tabbar,.cover .tabbar::before,.cover .tabbar::after,.cover .tablens,.cover .tablens::before,.cover .tabbar .well{corner-shape:superellipse(1.6)}}
`;

const HTML = `<div class="screen" id="scr">
  <div class="room"><canvas class="scene" aria-hidden="true"></canvas></div>
  <div class="first">
    <div class="state"><div class="eyebrow t" id="eyebrow"></div><h1 class="t" id="h1"></h1><p class="t" id="sub"></p></div>
    <div class="stats t" id="stats"></div>
    <div class="lcaps" id="lcaps"></div>
    <div class="machine" id="machine">
      <div class="contact"></div><div class="contact tight"></div>
      <div class="cut refl"><img class="im" alt=""></div>
      <div class="cut"><img class="im photo" id="photo" alt=""><img class="im shade" alt=""><img class="im warm" alt="">
        <div class="glowin"></div><div class="drum"><img class="im" alt=""></div><div class="doorsh"></div>
        <div class="lcd" id="lcd"></div><div class="keysoff"></div><div class="occl"></div>
        <div id="ring"></div><div id="door"></div>
      </div>
    </div>
    <div class="arc" id="arc"><div id="wheel"></div><div id="wlab"></div></div>
    <div class="wake lg" id="wake"></div>
    <div class="stacts" id="stacts"></div>
    <div class="added lg" id="added"></div>
  </div>
  <section class="main lg panel" id="main">
    <div class="phead"><button class="close lg round" data-a="sheet" data-v="0" id="close"></button><div class="ptitle" id="ptitle"></div><div class="seg ptabs" id="ptabs"></div></div>
    <div class="pane" id="p-lavage"></div><div class="pane" id="p-historique"></div><div class="pane" id="p-entretien"></div><div class="pane" id="p-reglages"></div>
  </section>
  <div class="dock lg panel" id="dock"></div>
  <nav class="tabbar lg" id="tabbar"></nav>
  <div class="toast lg" id="toast" role="status"></div>
  <div class="scrim" id="scrim"><div class="dlg lg panel" role="alertdialog" id="dlg"></div></div>
</div>`;

const TABS = [["lavage", "drop"], ["historique", "hist"], ["entretien", "heart"], ["reglages", "tune"]];

class HisenseGlassCard extends HTMLElement {
  static getStubConfig() { return { language: "fr" }; }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: "full", rows: 12 }; }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("hisense-glass-card: config missing");
    const lang = config.language === "en" ? "en" : "fr";
    const E = {
      state: "sensor.washer_state", time_left: "sensor.washer_time_left", energy: "sensor.washer_cycle_energy", water: "sensor.washer_cycle_water",
      program: "select.washer_program", temperature: "select.washer_temperature", spin: "select.washer_spin", delay: "select.washer_delay_start",
      child_lock: "switch.washer_child_lock", drum_light: "switch.washer_drum_light",
      start: "button.washer_start", pause: "button.washer_pause", resume: "button.washer_resume", stop: "button.washer_stop",
      plug: "switch.hisense_wash_machine", power: "sensor.hisense_wash_machine_power",
      drum_count: "sensor.washer_cycles_since_drum_clean", drum_due: "binary_sensor.washer_drum_clean_due",
      last_cycle: "sensor.washer_last_cycle", cycle_done: "event.washer_cycle_done", mode: "sensor.washer_mode",
      best_plan: "sensor.washer_best_price_plan", best_armed: "input_boolean.washer_best_armed", best_start: "input_datetime.washer_best_start",
      best_arm: "script.washer_best_price_arm", best_cancel: "script.washer_best_price_cancel", // from the washer_best_price.yaml package; absent = the button stays "soon"
      quiet_hours: null, start_block: null, // no entity yet: set one in YAML to show them
    };
    OPTS.forEach((k) => { E["opt_" + k] = `switch.washer_${k}`; });
    Object.assign(E, config.entities || {});
    this._cfg = config; this._e = E; this._lang = lang; this._t = T[lang];
    this._every = Number.isFinite(+config.drum_clean_every) && +config.drum_clean_every > 0 ? +config.drum_clean_every : 30;
    this._model = config.model ?? "Hisense WF5I1045BWQ";
    this._histKey = undefined;
    if (this._root) this._full();
  }

  set hass(h) {
    const old = this._hass; this._hass = h;
    if (!this._root || !this._cfg) return;
    const ids = Object.values(this._e).filter(Boolean);
    if (old && old.states && ids.every((k) => old.states[k] === h.states[k])) return; // nothing this card shows changed
    Object.keys(this._pend).forEach((id) => { if (!old || !old.states || old.states[id] !== h.states[id]) delete this._pend[id]; });
    this._render();
    this._maybeHistory();
  }
  get hass() { return this._hass; }

  connectedCallback() {
    if (!this._root) this._build();
    this._ro = new ResizeObserver(() => { cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(() => this._full()); });
    this._ro.observe(this);
    this._onWin = () => this._full(); // iPhone toolbars show and hide without resizing the card's box
    window.addEventListener("resize", this._onWin);
    this._tick = setInterval(() => this._render(), 30000); // "fin vers", "Auj." and the toast age follow the clock
    if (this._cfg) this._full();
  }
  disconnectedCallback() {
    if (this._ro) this._ro.disconnect(); (this._rechk || []).forEach(clearTimeout);
    window.removeEventListener("resize", this._onWin);
    clearInterval(this._tick); clearTimeout(this._pendT); clearTimeout(this._wcT); clearTimeout(this._wexp);
    cancelAnimationFrame(this._wraf); this._wraf = 0;
  }

  // ---------- helpers ----------
  $(id) { return this._root.getElementById(id); }
  _s(k) { const id = this._e[k]; return (id && this._hass && this._hass.states && this._hass.states[id]) || null; }
  _v(k) { const s = this._s(k); return s ? s.state : undefined; }
  _n(k) { const v = parseFloat(this._v(k)); return Number.isFinite(v) ? v : null; }
  _a(k, a) { const s = this._s(k); return s && s.attributes ? s.attributes[a] : undefined; }
  _set(el, html) { if (el._h !== html) { el.innerHTML = html; el._h = html; } }
  _num(v, d = 0) { return v == null || !Number.isFinite(+v) ? "—" : (+v).toLocaleString(this._lang === "fr" ? "fr-FR" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  _hm(d) { return d.toLocaleTimeString(this._lang === "fr" ? "fr-FR" : "en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }); }
  _dur(min) { if (min == null) return "—"; min = Math.round(min); return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`; }
  _durBig(min) { if (min == null) return "—"; min = Math.round(min); return `${Math.floor(min / 60)}<u>h</u> ${String(min % 60).padStart(2, "0")}`; }
  _day(d) {
    const t = this._t, now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), dd = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const k = Math.round((d0 - dd) / 864e5);
    if (k === 0) return `${t.today} ${this._hm(d)}`;
    if (k === 1) return `${t.yesterday} ${this._hm(d)}`;
    const s = d.toLocaleDateString(this._lang === "fr" ? "fr-FR" : "en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(/,/g, "");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  _pname(o) { return (o && this._t.prog[o]) || o || "—"; }
  _tname(o) { return o === "Cold" ? this._t.o_Cold : o || "—"; }
  _sname(o) { return o === "No spin" ? this._t.o_nospin : o ? String(o).replace(/\s*rpm$/, "") : "—"; }
  _dname(o) { return o === "None" ? this._t.o_none : o || "—"; }
  _opts(k) { const o = this._a(k, "options"); return Array.isArray(o) && o.length ? o : k === "program" ? PROGS.map((p) => p[0]) : DEF[k] || []; }
  _known(k) { const v = this._v(k); return v != null && !["unknown", "unavailable", ""].includes(v); }
  _ts(v) { const d = v && !["unknown", "unavailable"].includes(v) ? new Date(v) : null; return d && !isNaN(d) ? d : null; }

  // a service call; a second tap on the same entity while it is sending is ignored
  _call(domain, service, id, data) {
    if (!this._hass || !id || this._pend[id]) return;
    this._pend[id] = Date.now() + 5000;
    clearTimeout(this._pendT); this._pendT = setTimeout(() => { const n = Date.now(); Object.keys(this._pend).forEach((k) => { if (this._pend[k] <= n) delete this._pend[k]; }); this._render(); }, 5100);
    try { const r = this._hass.callService(domain, service, data || {}, { entity_id: id }); if (r && r.catch) r.catch((e) => console.warn("hisense-glass-card:", e && e.message)); } catch (e) { console.warn("hisense-glass-card:", e && e.message); }
    this._render();
  }

  _build() {
    this._root = this.attachShadow({ mode: "open" });
    this._root.innerHTML = `<style>${STYLE}</style>${HTML}`;
    this._pend = {}; this._tab = null; this._sheet = false; this._dlg = null; this._hist = null; this._maxLeft = 0;
    this._root.querySelectorAll("img.im").forEach((i) => { i.src = ASSET + "washer.jpg"; });
    const scr = this.$("scr");
    scr.addEventListener("click", (ev) => this._click(ev));
    this._root.querySelectorAll(".pane").forEach((p) => p.addEventListener("scroll", () => this._fade(p), { passive: true }));
    this._bindTrack();
    this._bindWheel();
  }

  // ---------- size: the card's own box decides desktop, tablet or phone ----------
  // A foldable being opened or closed: iOS can report the old window (or side inset) for a moment, and send no event when it settles.
  _recheck() {
    const now = () => { const s = this._sap && getComputedStyle(this._sap); return [window.innerWidth, window.innerHeight, s && s.paddingLeft, s && s.paddingRight].join(); }, was = now();
    (this._rechk || []).forEach(clearTimeout);
    this._rechk = [250, 800, 2000, 4000].map((ms) => setTimeout(() => { if (this.isConnected && now() !== was) this._full(); }, ms));
  }
  _full() {
    if (!this._root || !this._cfg) return;
    const scr = this.$("scr");
    if (this._cfg.height) scr.style.height = this._cfg.height;
    else if (this.getBoundingClientRect().height < 300) scr.style.height = `calc(${window.CSS && CSS.supports("height", "100dvh") ? "100dvh" : "100vh"} - var(--header-height, 56px) - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))`;
    else {
      // HA gives a panel view 100vh: on iPhone that reaches behind the browser's toolbar and hides the tab bar.
      const r = this.getBoundingClientRect(), vis = Math.floor(window.innerHeight - r.top);
      scr.style.height = r.bottom > window.innerHeight + 1 && vis >= 300 ? vis + "px" : "";
    }
    // the side insets HA's page does not already keep free (kiosk dashboards zero HA's own)
    if (!this._sap || !this._sap.isConnected) { this._sap = document.createElement("i"); this._sap.style.cssText = "position:absolute;width:0;height:0;visibility:hidden;pointer-events:none;padding:0 var(--ihg-sa-r,env(safe-area-inset-right,0px)) 0 var(--ihg-sa-l,env(safe-area-inset-left,0px))"; scr.appendChild(this._sap); }
    const sc = getComputedStyle(this._sap), br = this.getBoundingClientRect(); this._recheck();
    const sar = Math.max(0, Math.round(parseFloat(sc.paddingRight) - Math.max(0, window.innerWidth - br.right))), sal = Math.max(0, Math.round(parseFloat(sc.paddingLeft) - Math.max(0, br.left)));
    scr.style.setProperty("--sar", sar + "px"); scr.style.setProperty("--sal", sal + "px"); this._sar = sar;
    const W0 = scr.clientWidth, H = scr.clientHeight; if (!W0 || !H) return;
    const cover = (sar >= 40 && W0 < 600 || W0 >= 600 && W0 < 760 && H >= 860 && H <= 1080) && H > W0; scr.classList.toggle("cover", cover); this._cover = cover; // also the open Duo held upright (≈669×951): the same big-machine layout
    const W = W0 - sal - (cover || Math.min(W0 - sar - sal, H) >= 600 ? 0 : sar);
    const phone = cover || Math.min(W0 - sar - sal, H) < 600, mid = !phone && W < 1200, short = phone && W > H && H <= 520; // short: a foldable's outer screen on its side
    const port = !phone && H > W && W < 900; // port: an unfolded foldable held upright
    scr.classList.toggle("phone", phone); scr.classList.toggle("mid", mid); scr.classList.toggle("narrow", W < 410); scr.classList.toggle("short", short); scr.classList.toggle("tight", short && H < (W >= 800 ? 410 : 460)); scr.classList.toggle("wide", short && W >= 800); scr.classList.toggle("port", port); // wide: stats beside the title, so the eyebrow stays down to 410
    this._W = W; this._H = H; this._phone = phone; this._mid = mid; this._short = short; this._wide = short && W >= 800; this._port = port; this._sceneKey = null;
    this._render();
    this._maybeHistory();
  }

  // ---------- state model ----------
  _m() {
    const t = this._t, raw = this._v("state"), plugOff = this._v("plug") === "off";
    let st = !this._s("state") ? "missing" : ON4.includes(raw) ? raw : raw === "unknown" ? "unknown" : "off"; // unknown: online maybe, status the add-on cannot name (bridge.py:311)
    if (st === "off" && plugOff) st = "plugoff";
    if ((st === "missing" || st === "unknown") && plugOff) st = "plugoff";
    const online = ON4.includes(st), off = !online;
    const busy = st === "running" || st === "stopped";
    const blockS = this._s("start_block"), blocked = st === "ready" && !!blockS && blockS.state === "on";
    const opts = this._opts("program");
    const sel = this._known("program") && opts.includes(this._v("program")) ? this._v("program") : null;
    const left = this._n("time_left");
    if (busy && left != null) this._maxLeft = Math.max(this._maxLeft, left); else if (!busy) this._maxLeft = 0;
    const lc = this._s("last_cycle"), rec = lc && this._ts(lc.state) ? { ...(lc.attributes || {}), end: lc.state } : null;
    const recEnd = rec ? this._ts(rec.end) : null, now = Date.now();
    // the record belongs to this done screen only when it ended in the last 12 h (a restart can show done without a new record)
    const recDone = st === "done" && recEnd && now - recEnd < 12 * 36e5 ? rec : null;
    const evAt = this._ts(this._v("cycle_done"));
    const toast = recDone || (evAt && now - evAt < 36e5 && rec && recEnd && Math.abs(recEnd - evAt) < 6e5) ? rec : null;
    const temp = this._known("temperature") ? this._v("temperature") : null, spin = this._known("spin") ? this._v("spin") : null;
    const progShown = sel || (off && rec && rec.program) || null;
    return { t, st, online, off, busy, blocked, opts, sel, progShown, left, rec, recEnd, recDone, toast, temp, spin, plugOff, now };
  }

  // "Coton · 40 °C · 1200 tr/min"
  _cyc(m, short) {
    const p = [this._pname(m.sel)];
    if (m.temp) p.push(this._tname(m.temp));
    if (m.spin) p.push(m.spin === "No spin" ? this._sname(m.spin) : this._sname(m.spin) + (short ? "" : " " + m.t.rpm));
    return p.join(" · ");
  }

  _render() {
    if (!this._root || !this._cfg || !this._W) return;
    const m = this._m(), t = m.t, scr = this.$("scr"), phone = this._phone;
    if (this._tab == null) this._tabAuto = phone ? "lavage" : m.st === "done" ? "historique" : "lavage";
    const tab = this._tab || this._tabAuto;
    scr.classList.toggle("st-off", m.off);
    scr.classList.toggle("has-toast", !!m.toast && !(phone && (this._sheet || tab !== "lavage")));
    scr.classList.toggle("has-dlg", !!this._dlg);
    scr.classList.toggle("has-sheet", phone && (this._sheet || tab !== "lavage"));
    scr.classList.toggle("sheet-open", phone && this._sheet);
    scr.setAttribute("lang", this._lang);

    // header
    this.$("eyebrow").textContent = t.eyebrow + (this._model ? " · " + this._model : "");
    const h = t["h_" + m.st];
    const pc = m.st === "running" && m.left != null ? `<span class="pc">${m.left < 60 ? this._num(m.left) + "<u>min</u>" : this._durBig(m.left)}</span>` : "";
    this._set(this.$("h1"), `<span class="ttl">${esc(h)}</span>${pc}`);
    let sub;
    if (m.st === "off") sub = t.sub_off;
    else if (m.st === "plugoff") sub = t.sub_plugoff;
    else if (m.st === "missing") sub = fill(t.sub_missing, { id: this._e.state });
    else if (m.st === "unknown") sub = t.sub_unknown;
    else {
      sub = this._cyc(m, phone);
      if (m.st === "ready" && m.left) sub += " · " + this._dur(m.left);
      if (m.st === "running" && m.left != null) sub += " · " + fill(t.ends_at, { t: this._hm(new Date(m.now + m.left * 6e4)) });
      if (m.st === "stopped" && m.left != null) sub += " · " + fill(t.left, { n: this._num(m.left) });
      if (m.st === "done" && m.recDone) sub += " · " + fill(t.finished_at, { t: this._hm(m.recEnd) });
    }
    if (this._cover && m.busy && this._n("power") != null) sub += " · " + this._num(this._n("power")) + " W";
    if (phone && m.off) sub = m.st === "plugoff" ? t.wake_plugoff : m.st === "off" ? t.wake_off : sub;
    this.$("sub").textContent = sub;

    this._left(m);
    this._dock(m);
    this._layout(m);
    this._machine(m);
    const sa = this.$("stacts"), mainL = this._phone ? 1e9 : this._W - 24 - this.$("main").offsetWidth;
    sa.style.cssText = `left:${Math.min(this._L.cx, mainL - 14 - sa.offsetWidth / 2)}px;top:${this._L.floor + 22}px`;
    if (this._cover) sa.style.cssText = `left:${this._W - 90}px;top:166px`;
    if (!this._phone) { // tablet with extra pills: drum light and child lock stay in the Entretien tab
      sa.hidden = false; const lc = this.$("lcaps"), r1 = lc.getBoundingClientRect(), r2 = sa.getBoundingClientRect();
      sa.hidden = this._noActs || (!lc.hidden && r1.right > r2.left && r1.bottom > r2.top);
    }
    this._panel(m, tab);
    this._toast(m);
    this._dialog(m);
  }

  // ---------- geometry ----------
  _layout(m) {
    const W = this._W, H = this._H, phone = this._phone, mid = this._mid, scr = this.$("scr");
    const main = this.$("main"), dock = this.$("dock"), state = scr.querySelector(".state");
    let mw, cx, top;
    main.style.cssText = dock.style.cssText = state.style.cssText = this.$("toast").style.cssText = ""; // each layout sets its own: none may outlive a fold
    this._noActs = false;
    if (!phone) {
      const pw = Math.round(mid ? Math.min(452, Math.max(380, W * .4)) : Math.min(560, Math.max(452, W * .36)));
      main.style.width = pw + "px"; this.$("toast").style.width = (pw - (this._sar || 0)) + "px";
      const dockH = dock.offsetHeight || 98, dockTop = H - 20 - dockH, side = mid && !this._port && W < 1000 && H >= 600; // side: the Duo open on its side, tight gaps for a bigger machine (0.1.19)
      scr.classList.toggle("side", side);
      main.style.bottom = (dockH + 38) + "px"; main.style.top = (this._sar ? 106 : 100) + "px"; // 106: under the Duo's clock
      main.style.setProperty("--cols", 4);
      const mainL = W - 24 - pw; this._mainL = mainL;
      state.style.maxWidth = (this._port ? W - 80 : mainL - 56) + "px"; // a long subtitle ends in an ellipsis before the panel
      const stateR = 40 + state.offsetWidth, stateB = 30 + state.offsetHeight;
      const st = this.$("stats"), lc = this.$("lcaps"), port = this._port;
      st.style.cssText = `left:40px;top:${stateB + (mid ? 26 : 40)}px`;
      lc.style.cssText = `left:36px;top:${stateB + (mid ? 26 : 40) + st.offsetHeight + 4}px`;
      lc.hidden = false;
      lc.hidden = port || stateB + (mid ? 26 : 40) + st.offsetHeight + 4 + lc.offsetHeight > dockTop - 16;
      if (port) { // header and a row of stats across the top; below, the machine on the left and the panel (toast above it) on the right
        st.style.cssText = `left:40px;right:40px;top:${stateB + 18}px`;
        const pt = stateB + 36 + st.offsetHeight, toast = scr.classList.contains("has-toast"), colR = mainL - 16;
        this.$("toast").style.top = pt + "px"; main.style.top = (toast ? pt + 80 : pt) + "px";
        mw = Math.max(120, Math.min((colR - 24 - 40) / .8, (dockTop - 16 - pt - 46) / 1.577)); // 46: the dial's top icon; .8 mw + 40: the dial's width
        cx = (24 + colR) / 2; top = dockTop - 16 - 1.357 * mw;
        this._noLab = this._noActs = true;
      } else {
        let colW = Math.max(st.offsetWidth, lc.hidden ? 0 : lc.offsetWidth, side ? 160 : mid ? 200 : 260);
        if (!lc.hidden && (mainL - 88 - colW) * .92 < 170) { lc.hidden = true; colW = Math.max(st.offsetWidth, mid ? 200 : 260); } // narrow: the machine keeps its room, the pill is in Entretien too
        const x0 = 40 + colW + 24, x1 = mainL - 24;
        cx = (x0 + x1) / 2;
        // machine top: each constraint is top >= c + k * mw. The dial and its label sit above the machine (hidden while off);
        // when the dial or the wake bubble would reach the header horizontally, they go below it, and the dial loses its label.
        // 86 keeps room under the machine for the drum light and child lock pills; short of it they go (they are in Entretien too).
        let res = 86;
        const free = (c, k) => (dockTop - res - c) / (1.357 + k);
        const mw1 = Math.min(380, (x1 - x0) * .92, free(74, .22));
        const cons = [];
        if (cx - .5 * mw1 < stateR + 12) cons.push([stateB + 16, 0]); // the machine itself would cover the header
        if (m.off) { cons.push([98, -.065]); if (cx + .425 * mw1 - 230 < stateR + 12) cons.push([stateB + 88, -.065]); }
        else if (cx - .43 * mw1 - 32 < stateR + 12) { cons.push([stateB + (side ? 22 : 50), .22]); this._noLab = true; }
        else { cons.push([74, .22]); this._noLab = false; }
        const fit = () => Math.min(380, (x1 - x0) * .92, ...cons.map(([c, k]) => free(c, k)));
        mw = fit();
        if (mw < 170 || side) { res = side ? 4 : 16; this._noActs = true; mw = Math.max(120, fit()); } else mw = Math.max(170, mw);
        top = Math.max(...cons.map(([c, k]) => c + k * mw));
        const slack = dockTop - res - (top + 1.357 * mw); if (slack > 0) top += slack * .4;
      }
    } else {
      const cov = this._cover, tabTop = H - (cov ? 74 : 80), dockTop = tabTop - (cov ? 10 + 130 : 16 + 128), addH = 46, stH = 58, dial = cov ? 42 : 40; // dial: the programme bubbles above the machine
      const stateB = state.offsetTop + state.offsetHeight;
      const added = this.$("added");
      let showAdded = !!m.recDone && !cov;
      const fit = (withAdded) => {
        const statsTop = (withAdded ? dockTop - 12 - addH - 12 : dockTop - 16) - stH;
        return { statsTop, floor: statsTop - 10 };
      };
      let f = fit(showAdded);
      mw = (f.floor - stateB - dial) / 1.579;
      if (showAdded && mw < 170) { showAdded = false; f = fit(false); mw = (f.floor - stateB - dial) / 1.579; }
      mw = Math.max(110, Math.min(260, W * .6, mw));
      cx = W / 2;
      if (cov) { f.floor = dockTop - 12; mw = Math.min(W * .6, m.off ? (f.floor - stateB - 16) / 1.357 : (f.floor - stateB - dial) / 1.579); cx = (W - 92) / 2 + 4; } // folded Duo: no row of figures (they are in the door), the machine left of the column under the clock
      top = f.floor - 1.357 * mw;
      if (this._short) { // no height to stack them: the machine and its dial take a left column (--col), the text the rest
        // wide (an iPhone on its side): the column runs down beside the dock too; under the toast the stats sit beside the title,
        // without it they have room below it (and keep clear of whatever sits in the top right corner)
        showAdded = false; const wide = this._wide, floor = (wide ? tabTop : dockTop) - 16, st = this.$("stats");
        mw = Math.max(90, Math.min(wide ? 190 : 150, (floor - 46) / 1.579)); // 46: the dial's top icon above the machine, up to y 12
        const half = .4 * mw + 20, col = Math.round(16 + 2 * half + 8); cx = 16 + half; top = floor - 1.357 * mw; // half: the dial's outer icons reach wider than the machine
        scr.style.setProperty("--col", col + "px");
        if (wide && scr.classList.contains("has-toast")) {
          const sl = Math.min(col + 24 + Math.max(...[...state.children].map((e) => e.scrollWidth)), W - 16 - 330); // 330: room for the three stats
          state.style.right = (W - sl + 16) + "px"; // a longer title ends in an ellipsis before the stats
          f = { statsTop: state.offsetTop + (state.offsetHeight - st.offsetHeight) / 2, left: sl };
        } else f = { statsTop: wide ? stateB + 8 : (stateB + dockTop - st.offsetHeight) / 2 };
      }
      main.style.setProperty("--cols", Math.min(4, Math.floor((W - 84 + 8) / 88)));
      added.hidden = !showAdded;
      this.$("stats").style.cssText = `top:${f.statsTop}px` + (f.left ? `;left:${f.left}px` : "");
      added.style.top = (dockTop - 12 - addH) + "px";
      dock.style.top = dockTop + "px";
    }
    const mh = mw * 1500 / 1080, mx = cx - mw / 2;
    this._L = { mw, cx, top, mh, doorY: top + mh * .4613, floor: top + mh * .977 };
    this.$("machine").style.cssText = `left:${mx}px;top:${top}px;width:${mw}px;--mw:${mw}px`;
    const key = [W, H, this._sar, Math.round(mw), Math.round(cx), Math.round(top)].join();
    if (key !== this._sceneKey) {
      this._sceneKey = key;
      const sw = mw * 460 / 600;
      const ox = this._root.querySelector(".first").offsetLeft;
      drawScene(this._root.querySelector(".scene"), scr.clientWidth, H, { left: ox + cx - sw / 2, top, width: sw, height: mh * .977 / .985 }, phone, phone ? Infinity : ox + this._mainL);
    }
  }

  _machine(m) {
    const t = m.t, L = this._L, lit = this._v("drum_light") === "on" && m.online;
    const mach = this.$("machine");
    mach.classList.toggle("spin", m.st === "running"); mach.classList.toggle("lit", lit || m.st === "running" || m.st === "stopped");
    this.$("photo").alt = t.alt;
    const pn = this._pname(m.sel), deg = m.temp ? (m.temp === "Cold" ? t.o_Cold : m.temp.replace(" °C", "°")) : "";
    let lcd = "", door = "", ring = 0, rc = "#2f95ff";
    if (m.online) {
      const tl = m.left != null ? `${Math.floor(m.left / 60)}:${String(Math.round(m.left % 60)).padStart(2, "0")}` : "";
      lcd = `<span>${esc(pn)}</span><span>${esc(deg)}</span><b>${m.st === "done" ? esc(t.lcd_end) : tl}</b>`;
      if (m.busy) {
        const prog = PROG[m.sel], total = Math.max(this._maxLeft, prog ? prog[2] : 0, m.left || 0, 1);
        ring = Math.max(.02, 1 - (m.left || 0) / total); if (m.st === "stopped") rc = "#ff9f0a";
        door = `<b>${m.left != null ? (m.left < 60 ? this._num(m.left) + "<u>min</u>" : this._durBig(m.left).replace("<u>h</u> ", ":")) : "—"}</b><small>${esc(m.st === "stopped" ? t.h_stopped : pn + (m.left != null ? " · " + fill(t.ends_at, { t: this._hm(new Date(m.now + m.left * 6e4)) }) : ""))}</small>`;
      } else if (m.st === "done") {
        ring = 1; rc = "#30d158";
        const kwh = this._n("energy") ?? (m.recDone ? m.recDone.kwh : null), wat = this._n("water") ?? (m.recDone ? m.recDone.water_l : null), dur = m.recDone ? m.recDone.duration_min : null;
        if (this._cover && kwh != null) door = `${g("check")}<b class="kw">${this._num(kwh, 2)}<u>kWh</u></b><small>${[wat != null && this._num(wat) + " L", dur != null && this._dur(dur)].filter(Boolean).map(esc).join(" · ")}</small>`;
        else door = `${g("check")}<small>${esc(m.recDone ? t.h_done + " · " + this._hm(m.recEnd) : t.h_done)}</small>`;
      } else if (m.st === "ready") {
        door = `<b>${m.left ? `${Math.floor(m.left / 60)}:${String(m.left % 60).padStart(2, "0")}` : esc(pn)}</b><small>${esc(m.left ? pn + (m.temp ? " · " + this._tname(m.temp) : "") : this._tname(m.temp))}</small>`;
      }
    }
    this._set(this.$("lcd"), lcd);
    const C = 2 * Math.PI * 462;
    this._set(this.$("ring"), ring ? `<svg class="ring" viewBox="0 0 1080 1500" preserveAspectRatio="none" style="--rc:${rc}"><circle class="trk" cx="543" cy="692" r="462"/><circle class="arcp" cx="543" cy="692" r="462" transform="rotate(-90 543 692)" stroke-dasharray="${(C * ring).toFixed(1)} ${C.toFixed(1)}"/></svg>` : "");
    this._set(this.$("door"), door ? `<div class="doortx">${door}</div>` : "");
    // wake bubble pointing at the power button (or at nothing: the plug)
    const wk = this.$("wake");
    wk.hidden = !(m.st === "off" || m.st === "plugoff");
    if (!wk.hidden) {
      const txt = m.st === "plugoff" ? t.wake_plugoff : t.wake_off;
      this._set(wk, g("power") + esc(txt) + "<s></s>");
      const bx = L.cx - L.mw / 2 + L.mw * .925, by = L.top + L.mh * .047;
      wk.classList.toggle("below", this._phone);
      wk.style.cssText = `right:${this._W - bx - 27}px;top:${this._phone ? by + 30 : by - 78}px;--stem:${this._phone ? 22 : 34}px`;
    }
    // program dial around the door: selected on top, neighbours either side
    const ph = this._phone || L.mw < 300, R = L.mw * (ph ? .862 : .86), n = ph ? 2 : 3, sweep = (px) => 360 / Math.PI * Math.asin(Math.min(1, px / 2 / R)), step = this._cover ? sweep(52) : ph ? 12.5 : 9.2; // cover: spaced by the bubbles' own size, side by side; a small machine gets the phone's dial
    this.$("arc").classList.toggle("compact", ph && !this._phone);
    const order = PROGS.map((p) => p[0]).filter((o) => m.opts.includes(o)).concat(m.opts.filter((o) => !PROG[o]));
    const can = m.st === "ready" || m.st === "done";
    // a program picked on the wheel shows at once; it gives way when the washer reports it, or 15 s after it was sent
    const p = this._wpick;
    if (p && (p.o === m.sel || !order.includes(p.o) || !can || (p.sent && Date.now() - p.sent > 15000))) this._wpick = null;
    const pick = this._wpick ? this._wpick.o : null;
    const center = pick || (m.progShown && order.includes(m.progShown) ? m.progShown : order[0]);
    const wh = this.$("wheel"), sig = order.join("|");
    if (wh._sig !== sig) {
      wh._sig = sig;
      wh.innerHTML = order.map((o, i) => `<button class="pb lg" style="display:none" aria-label="${esc(this._pname(o))}" data-a="prog" data-w="${i}" data-v="${esc(o)}">${pic(PROG[o] && PROG[o][1])}</button>`).join("");
      this._wpos = null;
    }
    const N = order.length, ic = Math.max(0, order.indexOf(center));
    this._wg = { N, R, step, n, gap: this._cover ? sweep(62) - step : ph ? 2.5 : 2, fade: ph ? .14 : .11, cx: L.cx + .005 * L.mw, cy: L.doorY, can, on: !!(m.sel || pick), wait: !!pick, hide: !N || m.off };
    if (this._wpos == null || this._wpos >= N) this._wpos = ic;
    if (!this._wdrag) this._wto = ic;
    this._wturn();
    let lab = "";
    const ln = pick || m.sel;
    if (!ph && N && !m.off && m.online && ln && !this._noLab) lab = `<div class="lab t" style="left:${L.cx}px;top:${L.doorY - R - 58}px">${esc(this._pname(ln))}${!pick && m.left && m.st === "ready" ? ` <i>· ${esc(this._dur(m.left))}</i>` : ""}</div>`;
    this._set(this.$("wlab"), lab);
  }

  // ---------- program wheel ----------
  // signed distance from a to b in steps, the short way round a wheel of N
  _wwrap(x, N) { return ((x % N) + N * 1.5) % N - N / 2; }
  // one frame: each program at its angle from the top; the ones past the visible arc are hidden
  _wplace() {
    const g = this._wg, w = this.$("wheel"); if (!g || !w) return;
    [...w.children].forEach((b, i) => {
      const d = this._wwrap(i - this._wpos, g.N), ad = Math.abs(d);
      const show = !g.hide && ad <= g.n + .5 && !(g.N < 2 * g.n + 1 && ad > (g.N - 1) / 2 + .5);
      b.style.display = show ? "" : "none";
      if (!show) return;
      const a = (-90 + d * g.step + Math.sign(d) * Math.min(1, ad) * g.gap) * Math.PI / 180, r = g.R + 6 * Math.max(0, 1 - ad);
      b.style.left = g.cx + r * Math.cos(a) + "px"; b.style.top = g.cy + r * Math.sin(a) + "px";
      b.style.opacity = Math.max(0, 1 - ad * g.fade - Math.max(0, ad - g.n) * 2);
      const top = ad < .5;
      b.classList.toggle("on", top && g.on); b.classList.toggle("wait", top && g.wait);
      b.disabled = !g.can;
      if (top) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
  }
  // turn towards _wto (eased), or jump there when motion is reduced
  _wturn() {
    const g = this._wg; if (!g || !g.N) return this._wplace();
    if (this._wdrag) return this._wplace();
    const still = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      this._wraf = 0;
      const d = this._wwrap(this._wto - this._wpos, g.N);
      if (Math.abs(d) < .004 || still) this._wpos = this._wto;
      else { this._wpos = (this._wpos + d * .2 + g.N) % g.N; this._wraf = requestAnimationFrame(tick); }
      this._wplace();
    };
    if (!this._wraf) tick();
  }
  // the wheel comes to rest on program i: show it, send it once the wheel has rested 0.7 s
  _wgo(i) {
    const g = this._wg; if (!g || !g.N || !g.can) return;
    const order = [...this.$("wheel").children].map((b) => b.dataset.v), k = ((Math.round(i) % g.N) + g.N) % g.N, o = order[k];
    this._wto = k;
    this._wpick = o === this._m().sel ? null : this._wpick && this._wpick.o === o ? this._wpick : { o };
    clearTimeout(this._wcT);
    if (this._wpick) this._wcT = setTimeout(() => this._wsend(), 700);
    this._render();
  }
  _wsend() {
    const p = this._wpick, m = this._m();
    if (!p || p.sent || !(m.st === "ready" || m.st === "done") || p.o === m.sel) return;
    delete this._pend[this._e.program]; // one send per rest: the wheel is the debounce
    p.sent = Date.now();
    this._call("select", "select_option", this._e.program, { option: p.o });
    clearTimeout(this._wexp); this._wexp = setTimeout(() => this._render(), 15100);
  }
  _bindWheel() {
    // drag a program sideways to turn the wheel; it snaps to the nearest one on release
    this._root.addEventListener("pointerdown", (ev) => {
      const b = ev.target.closest && ev.target.closest(".arc .pb"), g = this._wg;
      if (!b || !g || !g.can || !g.N || (ev.pointerType === "mouse" && ev.button)) return;
      const px = g.R * g.step * Math.PI / 180, d = { x: ev.clientX, p0: this._wpos, moved: false, done: false };
      this._wdrag = d;
      cancelAnimationFrame(this._wraf); this._wraf = 0;
      b.setPointerCapture && b.setPointerCapture(ev.pointerId);
      const move = (e) => {
        const dx = e.clientX - d.x; if (!d.moved && Math.abs(dx) < 6) return;
        d.moved = true; this._wpos = (((d.p0 - dx / px) % g.N) + g.N) % g.N; this._wplace();
      };
      const up = () => {
        if (d.done) return; d.done = true;
        b.removeEventListener("pointermove", move); this._wdrag = null;
        if (d.moved) { this._wnoclick = Date.now(); this._wgo(Math.round(this._wpos)); } else this._wturn();
      };
      b.addEventListener("pointermove", move); b.addEventListener("pointerup", up, { once: true }); b.addEventListener("pointercancel", up, { once: true });
    });
    // a program picture must not start the browser's own image drag (it cancels the pointer)
    this._root.addEventListener("dragstart", (ev) => { if (ev.target.closest && ev.target.closest(".arc")) ev.preventDefault(); });
    // arrow keys on a focused program turn the wheel one step
    this._root.addEventListener("keydown", (ev) => {
      if (!(ev.key === "ArrowLeft" || ev.key === "ArrowRight") || !(ev.target.closest && ev.target.closest(".arc .pb"))) return;
      ev.preventDefault(); this._wgo(this._wto + (ev.key === "ArrowRight" ? 1 : -1));
    });
  }

  _left(m) {
    const t = m.t;
    // stats: the cycle's own totals when done, live plug power otherwise
    let stats;
    if (m.st === "done") {
      const kwh = this._n("energy") ?? (m.recDone ? m.recDone.kwh : null), wat = this._n("water") ?? (m.recDone ? m.recDone.water_l : null);
      const dur = m.recDone ? m.recDone.duration_min : null;
      stats = `<div><b>${dur != null ? this._durBig(dur) : "—"}</b><small>${esc(t.st_time)}</small></div><div><b>${this._num(kwh, 2)}<u>kWh</u></b><small>${esc(t.st_kwh)}</small></div><div><b>${this._num(wat)}<u>L</u></b><small>${esc(t.st_water)}</small></div>`;
    } else {
      const w = this._n("power");
      stats = `<div><b>${this._num(w, w != null && w < 10 && w % 1 ? 1 : 0)}<u>W</u></b><small>${esc(t.st_plug)}</small></div><div><b>—<u>kWh</u></b><small>${esc(t.st_kwh_wait)}</small></div><div><b>—<u>L</u></b><small>${esc(t.st_water_wait)}</small></div>`;
    }
    if (this._phone) stats = stats.replace(t.st_kwh_wait, t.st_kwh).replace(t.st_water_wait, t.st_water);
    this._set(this.$("stats"), stats);
    // pills: drum clean, quiet hours, start block (the last two only with an entity)
    let caps = "";
    const cnt = this._n("drum_count"), due = this._v("drum_due") === "on";
    if (cnt != null || due) {
      const rest = cnt != null ? Math.max(0, this._every - cnt) : null;
      caps += `<span class="cap lg${due ? " warn" : ""}">${g("drop")}${esc(t.drum)} <i>· ${esc(due || rest === 0 ? t.drum_due : rest === 1 ? t.drum_in1 : fill(t.drum_in, { n: rest }))}</i></span>`;
    }
    const q = this._s("quiet_hours");
    if (q && !["unknown", "unavailable", ""].includes(q.state)) caps += `<span class="cap lg">${g("moon")}${esc(t.quiet)} <i>· ${esc(q.state.replace("-", "–"))}</i></span>`;
    if (m.blocked) caps += `<span class="cap lg warn">${g("bolt")}${esc(t.blocked)}</span>`;
    this._set(this.$("lcaps"), caps);
    // drum light and child lock under the machine (desktop); on the phone they live in the Care tab
    const on = (k) => this._v(k) === "on", kn = (k) => this._known(k), pend = (k) => (this._pend[this._e[k]] ? " sending" : "");
    const dis = m.online ? "" : " disabled";
    let sa = "";
    if (this._s("drum_light")) sa += `<button class="cap lg${on("drum_light") ? " act" : ""}${pend("drum_light")}" data-a="sw" data-k="drum_light"${dis}>${g("bulb")}${esc(t.light)}</button>`;
    if (this._s("child_lock")) sa += `<button class="cap lg${pend("child_lock")}" data-a="sw" data-k="child_lock"${dis}>${g("lock")}${esc(t.lock)} <i>· ${esc(kn("child_lock") ? (on("child_lock") ? t.yes : t.no) : "—")}</i></button>`;
    if (this._cover) sa = `<button class="rl lg" data-a="sheet" data-v="1" aria-label="${esc(t.tune)}">${g("tune")}<span class="t">${esc(t.tune_s)}</span></button>${m.busy ? "" : this._bestBtn(m)}`; // folded Duo: the column under the clock
    this._set(this.$("stacts"), sa);
    this._set(this.$("added"), m.recDone ? g("check") + esc(t.added) + `<i>${esc(this._day(m.recEnd))}</i>` : "");
  }

  _dock(m) {
    if (this._drag) return;
    const t = m.t, ph = this._phone;
    const can = (k) => !!this._s(k) && this._v(k) !== "unavailable";
    let pri;
    if (m.st === "plugoff") pri = ["power", t.plug_on, t.plug_on_sub, "plug", "plugon"];
    else if (m.off) pri = ["power", t["h_" + m.st], m.st === "missing" ? this._e.state : m.st === "unknown" ? t.ctl_off : t.wake_short, "dis", ""];
    else if (m.blocked) pri = ["bolt", t.blocked, fill(t.blocked_sub, { n: (this._s("start_block").attributes || {}).friendly_name || t.active }), "warn", ""];
    else if (m.st === "running") pri = ["pause", t.pause, this._pname(m.sel) + (m.left != null ? " · " + fill(t.left, { n: this._num(m.left) }) : ""), can("pause") ? "tint" : "dis", can("pause") ? "pause" : ""];
    else if (m.st === "stopped") pri = ["play", t.resume, this._pname(m.sel) + (m.left != null ? " · " + fill(t.left, { n: this._num(m.left) }) : ""), can("resume") ? "tint" : "dis", can("resume") ? "resume" : ""];
    else pri = ["play", t.start, [this._pname(m.sel), m.temp && !FIXED_TEMP.has(m.sel) && this._tname(m.temp), m.left && this._dur(m.left)].filter(Boolean).join(" · "), can("start") && m.sel ? "tint" : "dis", can("start") && m.sel ? "start" : ""];
    const pk = pri[4] === "plugon" ? this._e.plug : pri[4] ? this._e[pri[4]] : null;
    const ro = m.busy, lockTxt = ro ? `<span class="locked"><svg viewBox="0 0 24 24"><path d="${IC.lock}"/></svg>${esc(t.during)}</span>` : "";
    const editable = m.st === "ready" || m.st === "done";
    const temps = this._opts("temperature"), spins = this._opts("spin");
    const ti = temps.indexOf(m.temp), si = spins.indexOf(m.spin);
    const pct = (i, n) => n > 1 ? i / (n - 1) * 100 : 0;
    const dis = editable ? "" : " disabled";
    const tfix = FIXED_TEMP.has(m.sel), tdis = editable && !tfix ? "" : " disabled";
    const tlock = ro ? lockTxt : tfix ? `<span class="locked"><svg viewBox="0 0 24 24"><path d="${IC.lock}"/></svg>${esc(t.temp_fixed)}</span>` : "";
    const tv = ti >= 0 ? ti : -1;
    const slider = `<div class="slider${tfix ? " tfix" : ""}"><div class="shead"><span>${esc(t.temp)}${tlock}</span><b>${esc(m.temp ? this._tname(m.temp) : "—")}</b></div>
      <div class="track" id="track"><div class="well"></div>${tv >= 0 ? `<div class="fillv" style="width:${pct(tv, temps.length)}%"></div>` : ""}${temps.map((_, i) => i > tv ? `<i class="dt" style="left:${pct(i, temps.length)}%"></i>` : "").join("")}${tv >= 0 ? `<div class="thumb" style="left:${pct(tv, temps.length)}%"></div>` : ""}</div>
      <div class="ticks">${temps.map((o, i) => `<button style="left:${pct(i, temps.length)}%"${i === ti ? ' class="on"' : ""} data-a="sel" data-k="temperature" data-v="${esc(o)}"${tdis}>${esc(this._tname(o))}</button>`).join("")}</div></div>`;
    const seg = `<div class="segrow"><div class="seg"><div class="well"></div>${spins.map((o, i) => `<button${i === si ? ' class="on"' : ""} data-a="sel" data-k="spin" data-v="${esc(o)}"${dis}>${esc(this._sname(o))}</button>`).join("")}</div></div>`;
    const step = (k, idx, list, val, lab, on = editable) => `<div class="sp lg"><button data-a="step" data-k="${k}" data-d="-1" aria-label="−"${on && idx > 0 ? "" : " disabled"}><svg viewBox="0 0 24 24"><path d="${IC.left}"/></svg></button><div>${esc(val)}<small>${esc(lab)}</small></div><button data-a="step" data-k="${k}" data-d="1" aria-label="+"${on && idx >= 0 && idx < list.length - 1 ? "" : " disabled"}><svg viewBox="0 0 24 24"><path d="${IC.right}"/></svg></button></div>`;
    const html = `<div class="row1">
      <button class="start lg ${pri[3]}${pk && this._pend[pk] ? " sending" : ""}" data-a="${pri[4]}"${pri[4] ? "" : " disabled"}><span class="orb">${g(pri[0])}</span><span class="tx"><b>${esc(pri[1])}</b><small>${esc(pri[2])}</small></span></button>
      ${m.busy && can("stop") ? `<button class="rbtn lg round stop" data-a="stop" aria-label="${esc(t.stop)}">${g("stop")}</button>` : ""}
      ${ph && !this._cover ? `<button class="rbtn lg round" data-a="sheet" data-v="1" aria-label="${esc(t.tune)}">${g("tune")}</button>` : ""}
      ${ph && (m.busy || this._cover) ? "" : this._bestBtn(m)}
    </div><span class="vsep"></span>${slider}<span class="vsep"></span>${seg}
    <div class="steps">${step("temperature", ti, temps, m.temp ? this._tname(m.temp) : "—", tfix ? t.temp_fixed_s : t.temp, editable && !tfix)}${step("spin", si, spins, m.spin ? this._sname(m.spin) : "—", `${t.spin} ${t.rpm}`)}</div>`;
    const dock = this.$("dock");
    dock.classList.toggle("ro", !editable);
    this._set(dock, html);
  }

  _bindTrack() {
    // temperature: drag along the track, the option nearest to the finger is sent on release
    const idx = (ev, tr, n) => { const r = tr.getBoundingClientRect(); return Math.max(0, Math.min(n - 1, Math.round((ev.clientX - r.left) / r.width * (n - 1)))); };
    this._root.addEventListener("pointerdown", (ev) => {
      const tr = ev.target.closest && ev.target.closest("#track");
      if (!tr || this.$("dock").classList.contains("ro") || tr.closest(".tfix")) return;
      const list = this._opts("temperature"); this._drag = { tr, list, i: idx(ev, tr, list.length) };
      tr.setPointerCapture && tr.setPointerCapture(ev.pointerId);
      const move = (e) => { this._drag.i = idx(e, tr, list.length); const th = tr.querySelector(".thumb"); if (th) th.style.left = (this._drag.i / (list.length - 1) * 100) + "%"; };
      const up = () => { tr.removeEventListener("pointermove", move); const d = this._drag; this._drag = null; if (d && list[d.i] !== this._v("temperature")) this._call("select", "select_option", this._e.temperature, { option: list[d.i] }); else this._render(); };
      tr.addEventListener("pointermove", move); tr.addEventListener("pointerup", up, { once: true }); tr.addEventListener("pointercancel", up, { once: true });
    });
  }

  _panel(m, tab) {
    const t = m.t, ph = this._phone;
    this._set(this.$("ptabs"), `<div class="well"></div>` + TABS.map(([k]) => `<button class="${k === tab ? "on" : ""}" data-a="tab" data-v="${k}">${esc(t["tab_" + k])}</button>`).join(""));
    this._set(this.$("tabbar"), `<div class="well"></div>` + TABS.map(([k, ic]) => `<button class="${k === tab && !this._sheet ? "on" : ""}" data-a="tab" data-v="${k}">${g(ic)}${esc(t["tab_" + k])}</button>`).join(""));
    this._set(this.$("close"), `<svg viewBox="0 0 24 24"><path d="${IC.close}"/></svg>`);
    this.$("close").setAttribute("aria-label", t.close);
    this.$("main").setAttribute("aria-label", t.details);
    const shown = ph && this._sheet ? "lavage" : tab;
    this.$("ptitle").textContent = ph && this._sheet ? t.tune : t["tab_" + tab];
    TABS.forEach(([k]) => this.$("p-" + k).classList.toggle("on", k === shown));
    this._set(this.$("p-lavage"), this._paneLavage(m));
    this._set(this.$("p-historique"), this._paneHist(m));
    this._set(this.$("p-entretien"), this._paneCare(m));
    this._set(this.$("p-reglages"), this._paneSettings(m));
    this._fade(this.$("p-" + shown));
  }
  _fade(p) { // fade the edge that still has more to scroll
    if (!p) return;
    p.classList.toggle("ft", p.scrollTop > 2);
    p.classList.toggle("fb", p.scrollTop + p.clientHeight < p.scrollHeight - 2);
  }

  _paneLavage(m) {
    const t = m.t, editable = m.st === "ready" || m.st === "done", dis = editable ? "" : " disabled";
    const order = PROGS.map((p) => p[0]).filter((o) => m.opts.includes(o)).concat(m.opts.filter((o) => !PROG[o]));
    const head = m.sel ? `<b>${esc(this._pname(m.sel))}</b>${m.left && m.st === "ready" ? " · " + esc(this._dur(m.left)) : ""}${m.busy ? " · " + esc(t.locked) : ""}` : "";
    let h = `<div class="sec">${esc(t.sec_prog)}<span>${head}</span></div>
      <div class="pgrid">${order.map((o) => `<button class="pg${o === m.sel ? " on" : ""}" data-a="prog" data-v="${esc(o)}"${dis}>${pic(PROG[o] && PROG[o][1])}${esc(this._pname(o))}</button>`).join("")}</div>`;
    const sws = OPTS.filter((k) => this._s("opt_" + k));
    const nOn = sws.filter((k) => this._v("opt_" + k) === "on").length;
    h += `<div class="sec">${esc(t.sec_opts)}<span>${esc(!sws.length ? "" : m.off ? t.opts_sleep : nOn === 1 ? t.opts_on1 : fill(t.opts_on, { n: nOn }))}</span></div>`;
    h += sws.length ? `<div class="chips">${sws.map((k) => { const v = this._v("opt_" + k); return `<button class="chip${v === "on" && !m.off ? " on" : ""}${["on", "off"].includes(v) ? "" : " unk"}${this._pend[this._e["opt_" + k]] ? " sending" : ""}" data-a="sw" data-k="opt_${k}"${dis}>${esc(t.opt[k])}</button>`; }).join("")}</div>`
      : `<p class="hfoot" style="margin:0 4px 16px">${esc(t.opts_none)}</p>`;
    // delay start and a second card: plug, or why controls are off
    let cards = "";
    if (this._s("delay")) {
      const list = this._opts("delay"), dv = this._known("delay") ? this._v("delay") : null, di = list.indexOf(dv);
      cards += `<div class="card"><h4>${g("clock")}${esc(t.delay)}</h4><div class="v">${esc(dv ? this._dname(dv) : "—")} <span class="stp"><button data-a="step" data-k="delay" data-d="-1" aria-label="−"${editable && di > 0 ? "" : " disabled"}>−</button><button data-a="step" data-k="delay" data-d="1" aria-label="+"${editable && di < list.length - 1 ? "" : " disabled"}>+</button></span></div><p>${esc(dv || m.off ? t.delay_p : t.delay_unknown)}</p></div>`;
    }
    if (m.off) cards += `<div class="card warn"><h4>${g("power")}${esc(t["h_" + m.st])}</h4><div class="v">${esc(t.ctl_off)}</div><p>${esc(m.st === "plugoff" ? t.wake_plugoff : m.st === "off" ? t.wake_off : m.st === "unknown" ? t.sub_unknown : this._e.state)}</p></div>`;
    else if (m.blocked) cards += `<div class="card warn"><h4>${g("bolt")}${esc(t.blocked)}</h4><div class="v">${esc((this._s("start_block").attributes || {}).friendly_name || t.active)}</div></div>`;
    else { const w = this._n("power"); cards += `<div class="card"><h4>${g("bolt")}${esc(t.plug)}</h4><div class="v">${this._num(w)} W <small>${esc(t.plug_live)}</small></div><p>${esc(m.busy ? t.plug_run_p : t.plug_p)}</p></div>`; }
    return h + `<div class="two">${cards}</div>`;
  }

  // Best-price start (package washer_best_price.yaml): null when the package is not installed.
  _best(m) {
    const pl = this._s("best_plan");
    if (!pl) return null;
    const a = pl.attributes || {}, armed = this._v("best_armed") === "on", at = armed ? this._ts(this._v("best_start")) : null;
    const start = this._ts(a.start), end = this._ts(a.end), ok = !!start && (m.st === "ready" || m.st === "done") && !m.blocked;
    return { armed, at, start, end, ok, price: a.price, now: a.price_now };
  }

  // ---------- history ----------
  _maybeHistory() {
    const s = this._s("last_cycle"), key = s ? s.state + "|" + s.last_updated : "none";
    if (key === this._histKey || !this._hass) return;
    this._histKey = key;
    this._loadHistory();
  }
  async _loadHistory() {
    const id = this._e.last_cycle, h = this._hass;
    if (this._cfg.cycles_url && await this._loadCycles()) return this._render();
    // shortcut: reads the recorder, which keeps about 10 days by default (purge_keep_days), so older cycles drop out of the list and the bars; upgrade when the add-on exposes its own cycles.json (it keeps 500) through an entity attribute or an endpoint.
    const start = new Date(Date.now() - 42 * 864e5);
    let rows = [];
    if (h && h.callWS) {
      try {
        const r = await h.callWS({ type: "history/history_during_period", start_time: start.toISOString(), entity_ids: [id], minimal_response: false, no_attributes: false, significant_changes_only: false });
        rows = (r && r[id]) || [];
        this._histErr = false;
      } catch (e) { this._histErr = true; console.warn("hisense-glass-card: history", e && e.message); }
    }
    const cur = this._s("last_cycle");
    if (cur) rows = rows.concat([{ s: cur.state, a: cur.attributes }]);
    const by = new Map();
    for (const x of rows) { // compressed rows {s, a} or full {state, attributes}
      const st = x.s ?? x.state, a = x.a ?? x.attributes ?? {}, end = this._ts(st);
      if (!end) continue;
      by.set(end.getTime(), { ...a, end: st, _end: end });
    }
    this._hist = [...by.values()].sort((a, b) => b._end - a._end);
    this._render();
  }
  // A cycle store that keeps months, e.g. {cycles: [{start, end, minutes, kwh (plug), program, temperature, spin, machine_kwh, water_l}]}; false = use the recorder.
  async _loadCycles() {
    try {
      const u = this._cfg.cycles_url, h = this._hass; // HA's token only goes to a same-origin path, through fetchWithAuth (it refreshes the token)
      const r = u.startsWith("/") && h && h.fetchWithAuth ? await h.fetchWithAuth(u, { cache: "no-store" }) : await fetch(u, { cache: "no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json(), cs = Array.isArray(j) ? j : j && j.cycles;
      if (!Array.isArray(cs)) throw new Error("no cycles");
      this._hist = cs.filter((c) => c && +c.end > 0).map((c) => {
        const end = new Date(c.end * 1000);
        return { program: c.program, temperature: c.temperature, spin: c.spin, kwh: c.kwh, kwh_washer: c.machine_kwh, water_l: c.water_l,
          duration_min: +c.minutes > 0 && +c.minutes < 600 ? +c.minutes : null, end: end.toISOString(), _end: end }; // over 10 h is a detector artefact, not a wash
      }).sort((a, b) => b._end - a._end);
      this._histErr = false; this._histPlug = true;
      return true;
    } catch (e) { console.warn("hisense-glass-card: cycles_url", e && e.message); this._histPlug = false; return false; }
  }
  _months(list) { return [...new Set(list.map((c) => c._end.getFullYear() * 12 + c._end.getMonth()))].sort((a, b) => a - b); }
  _paneMonth(t, list) {
    const ms = this._months(list);
    if (!ms.length) return "";
    const now = new Date(), prev = now.getFullYear() * 12 + now.getMonth() - 1;
    if (this._mon == null || !ms.includes(this._mon)) this._mon = ms.includes(prev) ? prev : ms[ms.length - 1]; // opens on last month
    const i = ms.indexOf(this._mon), y = Math.floor(this._mon / 12), mo = this._mon % 12;
    const cs = list.filter((c) => c._end.getFullYear() === y && c._end.getMonth() === mo);
    const kwh = cs.reduce((s, c) => s + (+c.kwh || 0), 0), wc = cs.filter((c) => c.water_l != null && +c.water_l > 0), l = wc.reduce((s, c) => s + +c.water_l, 0);
    const by = new Map();
    for (const c of cs) { const k = c.program || ""; const b = by.get(k) || { n: 0, kwh: 0, l: 0, nl: 0 }; b.n++; b.kwh += +c.kwh || 0; if (c.water_l != null && +c.water_l > 0) { b.l += +c.water_l; b.nl++; } by.set(k, b); }
    const rows = [...by.entries()].sort((a, b) => (!a[0]) - (!b[0]) || b[1].n - a[1].n || b[1].kwh - a[1].kwh);
    const name = new Date(y, mo, 1).toLocaleDateString(this._lang === "en" ? "en-GB" : "fr-BE", { month: "long", year: "numeric" });
    let h = `<div class="sec">${esc(t.month)}<span class="mnav"><button data-a="mon" data-v="-1" aria-label="${esc(t.m_prev)}"${i > 0 ? "" : " disabled"}>‹</button><b>${esc(name)}</b><button data-a="mon" data-v="1" aria-label="${esc(t.m_next)}"${i < ms.length - 1 ? "" : " disabled"}>›</button></span></div>
      <div class="mk"><div><b>${cs.length}</b><small>${esc((cs.length === 1 ? t.cycles_1 : fill(t.cycles_n, { n: cs.length })).replace(/^\d+\s*/, ""))}</small></div><div><b>${this._num(kwh, kwh < 10 ? 2 : 1)}<u>kWh</u></b><small>${esc(t.m_kwh)}</small></div><div><b>${wc.length ? this._num(l) : "—"}<u>L</u></b><small>${esc(wc.length && wc.length < cs.length ? fill(t.m_water_of, { n: wc.length, of: cs.length }) : t.m_water)}</small></div></div>
      <div class="ml">`;
    h += rows.map(([p, b]) => `<div class="mr">${pic(PROG[p] && PROG[p][1])}<div class="nm"><b>${esc(p ? this._pname(p) : t.m_unknown)}</b></div><div class="n">${esc(fill(t.m_times, { n: b.n }))}</div><div class="n">${this._num(b.kwh, 2)}<u>kWh</u></div><div class="n">${b.nl ? this._num(b.l) : "—"}<u>L</u></div></div>`).join("");
    return h + `</div>`;
  }
  _week(d) { // ISO week number
    const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - day);
    return Math.ceil(((x - Date.UTC(x.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
  }
  _paneHist(m) {
    const t = m.t, list = this._hist;
    if (list == null) return `<p class="hfoot">${esc(this._histErr ? t.hist_err : t.loading)}</p>`;
    const live = m.busy ? `<div class="hr">${pic(PROG[m.sel] && PROG[m.sel][1])}<div class="nm"><b>${esc(this._pname(m.sel))}<span class="tag live">${esc(t.live)}</span></b><small>${esc([this._day(new Date()), m.temp && this._tname(m.temp), m.spin && this._sname(m.spin)].filter(Boolean).join(" · "))}</small></div><div class="n wait">${esc(t.at_end)}</div></div>` : "";
    if (!list.length) {
      return (live ? `<div class="hl">${live}</div>` : "") + `<div class="empty"><div class="ei">${g("hist")}</div><h3>${esc(t.empty_h)}</h3><p>${esc(t.empty_p)}</p></div>`;
    }
    // six weeks of kWh, this week last; weeks start on Monday
    const now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    const wk = [];
    for (let i = 5; i >= 0; i--) { const a = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() - 7 * i), b = new Date(a.getFullYear(), a.getMonth(), a.getDate() + 7); const cs = list.filter((c) => c._end >= a && c._end < b); wk.push({ n: this._week(a), cs, kwh: cs.reduce((s, c) => s + (+c.kwh || 0), 0), l: cs.reduce((s, c) => s + (+c.water_l || 0), 0) }); }
    const max = Math.max(...wk.map((w) => w.kwh), .01), cur = wk[5];
    const cyc = cur.cs.length === 0 ? t.cycles_0 : cur.cs.length === 1 ? t.cycles_1 : fill(t.cycles_n, { n: cur.cs.length });
    let h = `<div class="wk"><div class="tot"><b>${this._num(cur.kwh, 2)}<u>kWh</u></b><small>${esc(t.week)}<br>${esc(cyc)}${cur.l ? " · " + this._num(cur.l) + "\u00a0L" : ""}</small></div>
      <div class="bars">${wk.map((w, i) => `<div class="bar${i === 5 ? " now" : ""}"><em>${w.cs.length ? this._num(w.kwh, w.kwh < 10 ? (i === 5 ? 2 : 1) : 0) : "—"}</em><i style="height:${Math.round(w.kwh / max * 62)}px"></i><span>${esc(t.wk)}${w.n}</span></div>`).join("")}</div></div>
      ${this._paneMonth(t, list)}<div class="sec">${esc(t.sec_cycles)}<span>${esc(t.cols)}</span></div><div class="hl">${live}`;
    h += list.slice(0, 40).map((c, i) => {
      const isNew = !i && m.recDone && m.recEnd && c._end.getTime() === m.recEnd.getTime();
      const det = [this._day(c._end), c.temperature && this._tname(c.temperature), c.spin && this._sname(c.spin)].filter(Boolean).join(" · ");
      const p = PROG[c.program];
      return `<div class="hr${isNew ? " new" : ""}">${pic(p && p[1])}<div class="nm"><b>${esc(this._pname(c.program))}${isNew ? `<span class="tag">${esc(t.new)}</span>` : ""}</b><small>${esc(det)}</small></div>` +
        `<div class="n">${c.duration_min != null ? this._durBig(c.duration_min) : "—"}</div><div class="n">${this._num(c.kwh, 2)}<u>kWh</u></div><div class="n">${this._num(c.water_l)}<u>L</u></div></div>`;
    }).join("");
    return h + `</div><div class="hfoot">${esc(this._histPlug ? t.hfoot_plug : t.hfoot)}</div>`;
  }

  _paneCare(m) {
    const t = m.t, cnt = this._n("drum_count"), due = this._v("drum_due") === "on", e = this._every;
    let h = "";
    if (cnt != null || due) {
      const rest = cnt != null ? Math.max(0, e - cnt) : 0, todo = due || rest === 0, frac = cnt != null ? Math.min(1, cnt / e) : 1;
      h += `<div class="maint"><div class="cnt"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="37" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="6"/><circle cx="42" cy="42" r="37" fill="none" stroke="${todo ? "#ff9f0a" : "#4da3ff"}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(232.5 * frac).toFixed(1)} 232.5"/></svg><b>${todo ? "!" : rest}</b></div>
        <div class="mt"><h3>${esc(todo ? t.drum_todo : rest === 1 ? t.drum_next1 : fill(t.drum_next, { n: rest }))}</h3><p>${esc(fill(cnt === 1 ? t.drum_p1 : t.drum_p, { n: cnt ?? "—", e }))}</p></div>
        ${m.opts.includes("Drum clean") ? `<button class="cap lg" data-a="prog" data-v="Drum clean"${m.st === "ready" || m.st === "done" ? "" : " disabled"}>${pic("drum")}${esc(t.drum_pick)}</button>` : ""}</div>`;
    }
    const dis = m.online ? "" : " disabled", on = (k) => this._v(k) === "on";
    h += `<div class="sec">${esc(t.sec_machine)}</div>`;
    if (this._s("drum_light")) h += `<div class="rw"><div class="gx">${esc(t.light)}<small>${esc(t.light_p)}</small></div><button class="sw${on("drum_light") ? " on" : ""}" data-a="sw" data-k="drum_light" aria-label="${esc(t.light)}"${dis}></button></div>`;
    if (this._s("child_lock")) h += `<div class="rw"><div class="gx">${esc(t.lock)}<small>${esc(t.lock_p)}</small></div><button class="sw${on("child_lock") ? " on" : ""}" data-a="sw" data-k="child_lock" aria-label="${esc(t.lock)}"${dis}></button></div>`;
    if (this._s("plug")) {
      const pOn = on("plug"), w = this._n("power"), lock = pOn && (m.busy || (w ?? 0) > 15); // never cut the power mid-cycle, even when the washer's link dropped
      h += `<div class="rw"><div class="gx">${esc(t.plug)}<small>${esc(lock ? t.plug_busy : t.plug_row_p)}</small></div><span class="val">${pOn ? this._num(w) + " W" : ""}</span><button class="sw${pOn ? " on" : ""}" data-a="sw" data-k="plug" aria-label="${esc(t.plug)}"${lock || this._v("plug") === "unavailable" ? " disabled" : ""}></button></div>`;
    }
    return h;
  }

  _bestBtn(m) {
    const t = m.t, b = this._best(m);
    if (!b) return `<button class="best lg pbtn" aria-label="${esc(t.best_aria)}" disabled><span class="orb">${g("down")}</span><span class="tx"><b>${esc(t.best)}<span class="soon">${esc(t.soon)}</span></b><small>${esc(t.best_sub)}</small></span><span class="bsoon">${esc(t.soon)}</span></button>`;
    if (b.armed && b.at) { const hm = this._hm(b.at); return `<button class="best lg pbtn on" data-a="best-cancel" aria-label="${esc(fill(t.best_aria_on, { t: hm }))}"><span class="orb">${g("down")}</span><span class="tx"><b>${esc(fill(t.best_at, { t: hm }))}</b><small>${esc(t.best_cancel_sub)}</small></span><span class="bsoon">${esc(hm)}</span></button>`; }
    const sub = b.start ? `${this._hm(b.start)} · ${this._num(b.price, 2)} €/kWh` : t.best_none;
    return `<button class="best lg pbtn" data-a="best" aria-label="${esc(t.best_row)}"${b.ok ? "" : " disabled"}><span class="orb">${g("down")}</span><span class="tx"><b>${esc(t.best)}</b><small>${esc(sub)}</small></span>${b.start ? `<span class="bsoon">${esc(this._hm(b.start))}</span>` : ""}</button>`;
  }

  _paneSettings(m) {
    const t = m.t, ck = (ok) => `<span class="ck${ok ? "" : " no"}">${ok ? `<svg viewBox="0 0 24 24"><path d="${IC.check}"/></svg>` : ""}</span>`;
    let h = `<div class="sec">${esc(t.sec_start)}</div>`;
    const q = this._s("quiet_hours"), b = this._s("start_block");
    if (q) h += `<div class="rw"><div class="gx">${esc(t.quiet)}</div><span class="val">${esc(String(q.state).replace("-", "–"))}</span></div>`;
    if (b) h += `<div class="rw"><div class="gx">${esc(t.block_row)}<small>${esc((b.attributes || {}).friendly_name || "")}</small></div><span class="val">${esc(b.state === "on" ? t.active : t.inactive)}</span></div>`;
    const bb = this._best(m);
    if (!bb) h += `<div class="rw"><div class="gx">${esc(t.best_row)} <span class="soon">${esc(t.soon)}</span><small>${esc(t.best_row_p)}</small></div><button class="sw" disabled aria-label="${esc(t.best_row)}"></button></div>`;
    else h += `<div class="rw"><div class="gx">${esc(t.best_row)}<small>${esc(t.best_row_p)}</small></div><span class="val">${esc(bb.armed && bb.at ? fill(t.best_at, { t: this._hm(bb.at) }) : bb.start ? this._hm(bb.start) : t.best_none)}</span><button class="sw${bb.armed ? " on" : ""}" data-a="${bb.armed ? "best-cancel" : "best"}" aria-label="${esc(t.best_row)}"${bb.armed || bb.ok ? "" : " disabled"}></button></div>`;
    const mode = this._v("mode"), plug = this._v("plug"), w = this._n("power"), rec = m.recEnd;
    h += `<div class="sec sec2">${esc(t.sec_status)}</div>`;
    if (this._s("mode")) h += `<div class="rw">${ck(this._known("mode"))}<div class="gx">${esc(t.mode)}</div><span class="val">${esc(this._known("mode") ? mode : "—")}</span></div>`;
    h += `<div class="rw">${ck(m.online)}<div class="gx">${esc(t.machine)}</div><span class="val">${esc(m.online ? t.connected : m.st === "plugoff" ? t.h_plugoff.toLowerCase() : m.st === "off" ? t.asleep : "—")}</span></div>`;
    if (this._s("plug")) h += `<div class="rw">${ck(plug === "on")}<div class="gx">${esc(t.plug)}</div><span class="val">${esc(plug === "on" ? t.plug_onv + (w != null ? " · " + this._num(w, w < 10 && w % 1 ? 1 : 0) + " W" : "") : plug === "off" ? t.plug_offv : "—")}</span></div>`;
    h += `<div class="rw">${ck(!!rec)}<div class="gx">${esc(t.last)}</div><span class="val">${esc(rec ? this._day(rec) : t.none)}</span></div>`;
    return h;
  }

  _toast(m) {
    const t = m.t, r = m.toast;
    if (!r) return;
    const parts = [this._pname(r.program), r.duration_min != null ? this._dur(r.duration_min) : null, r.kwh != null ? this._num(r.kwh, 2) + " kWh" : null, r.water_l != null ? this._num(r.water_l) + " L" : null].filter(Boolean);
    const end = this._ts(r.end);
    this._set(this.$("toast"), `<span class="ti">${g("check")}</span><span class="tt"><b>${esc(t.toast)}</b><small>${esc(parts.join(" · "))}</small></span><time>${end ? this._hm(end) : ""}</time>`);
  }

  _dialog(m) {
    const t = m.t, d = this._dlg;
    if (!d) return this._set(this.$("dlg"), "");
    if (((d === "start" || d === "best") && !(m.st === "ready" || m.st === "done")) || (d === "stop" && !m.busy) || (d === "plug" && m.busy)) { this._dlg = null; this.$("scr").classList.remove("has-dlg"); return this._set(this.$("dlg"), ""); }
    let h;
    if (d === "start") {
      const dv = this._known("delay") ? this._v("delay") : null, dh = dv && dv !== "None" ? parseInt(dv, 10) || 0 : 0;
      const s = [this._cyc(m), m.left ? this._dur(m.left) : null, dh ? fill(t.dlg_start_delay, { d: this._dname(dv) }) : null].filter(Boolean).join(" · ");
      const end = m.left ? this._hm(new Date(m.now + (dh * 60 + m.left) * 6e4)) : null;
      const p = (end ? fill(t.dlg_start_p, { s, t: end }) : s + ".") + " " + t.dlg_start_q;
      h = `<h3>${esc(fill(t.dlg_start, { p: this._pname(m.sel) }))}</h3><p>${esc(p)}</p><div class="bt"><button class="lg" data-a="dlg-no">${esc(t.cancel)}</button><button class="lg tint" data-a="dlg-ok">${esc(t.start)}</button></div>`;
    } else if (d === "best") {
      const b = this._best(m);
      if (!b || !b.start) { this._dlg = null; this.$("scr").classList.remove("has-dlg"); return this._set(this.$("dlg"), ""); }
      const p = fill(t.dlg_best_p, { t: this._hm(b.start), e: b.end ? this._hm(b.end) : "—", a: this._num(b.price, 2), b: this._num(b.now, 2) }) + " " + t.dlg_start_q;
      h = `<h3>${esc(fill(t.dlg_best, { p: this._pname(m.sel) }))}</h3><p>${esc(p)}</p><div class="bt"><button class="lg" data-a="dlg-no">${esc(t.cancel)}</button><button class="lg tint" data-a="dlg-ok">${esc(t.dlg_best_ok)}</button></div>`;
    } else if (d === "plug") {
      h = `<h3>${esc(t.dlg_plug)}</h3><p>${esc(t.dlg_plug_p)}</p><div class="bt"><button class="lg" data-a="dlg-no">${esc(t.cancel)}</button><button class="lg danger" data-a="dlg-ok">${esc(t.plug_cut)}</button></div>`;
    } else {
      h = `<h3>${esc(t.dlg_stop)}</h3><p>${esc(fill(t.dlg_stop_p, { p: this._pname(m.sel), n: this._num(m.left) }))}</p><div class="bt"><button class="lg" data-a="dlg-no">${esc(t.cancel)}</button><button class="lg danger" data-a="dlg-ok">${esc(t.stop)}</button></div>`;
    }
    this._set(this.$("dlg"), h);
  }

  // ---------- taps ----------
  _click(ev) {
    const b = ev.target.closest("[data-a]"); if (!b || b.disabled) return;
    const a = b.dataset.a, v = b.dataset.v, k = b.dataset.k, E = this._e, m = this._m();
    const editable = m.st === "ready" || m.st === "done";
    switch (a) {
      case "tab": this._tab = v; this._sheet = false; return this._render();
      case "mon": { const ms = this._months(this._hist || []), i = ms.indexOf(this._mon) + (+v || 0); if (i >= 0 && i < ms.length) this._mon = ms[i]; return this._render(); }
      case "sheet": this._sheet = v === "1"; if (!this._sheet && this._phone) this._tab = "lavage"; return this._render();
      case "prog":
        if (b.dataset.w != null) { // on the wheel: turn to it (a tap at the end of a drag is not a tap)
          if (editable && !(this._wnoclick && Date.now() - this._wnoclick < 400)) this._wgo(this._wto + this._wwrap(+b.dataset.w - this._wto, this._wg.N));
          return;
        }
        if (editable && v !== m.sel && !this._pend[E.program]) { clearTimeout(this._wcT); this._wpick = { o: v, sent: Date.now() }; this._call("select", "select_option", E.program, { option: v }); }
        return;
      case "sel": if (editable && v !== this._v(k) && !(k === "temperature" && FIXED_TEMP.has(m.sel))) this._call("select", "select_option", E[k], { option: v }); return;
      case "step": {
        if (!editable || (k === "temperature" && FIXED_TEMP.has(m.sel))) return;
        const list = this._opts(k), i0 = list.indexOf(this._v(k)), i = k === "delay" && i0 < 0 ? 0 : i0, j = i + +b.dataset.d; // the delay is often unknown (known only once acked): + starts from None
        if (i >= 0 && j >= 0 && j < list.length) this._call("select", "select_option", E[k], { option: list[j] });
        return;
      }
      case "sw": {
        if (k === "plug") {
          const on = this._v("plug") === "on"; if (on && (m.busy || (this._n("power") ?? 0) > 15)) return;
          if (on) { this._dlg = "plug"; return this._render(); }
          return this._call("switch", "turn_on", E.plug);
        }
        if (!m.online || (k.startsWith("opt_") && !editable)) return;
        return this._call("switch", this._v(k) === "on" ? "turn_off" : "turn_on", E[k]);
      }
      case "plugon": if (m.st === "plugoff") this._call("switch", "turn_on", E.plug); return;
      case "start": if (editable && !m.blocked) { this._dlg = "start"; this._render(); } return;
      case "stop": if (m.busy) { this._dlg = "stop"; this._render(); } return;
      case "best": { const b = this._best(m); if (b && b.ok && !b.armed) { this._dlg = "best"; this._render(); } return; }
      case "best-cancel": if (this._v("best_armed") === "on") this._call("script", "turn_on", E.best_cancel); return;
      case "pause": if (m.st === "running") this._call("button", "press", E.pause); return;
      case "resume": if (m.st === "stopped") this._call("button", "press", E.resume); return;
      case "dlg-no": this._dlg = null; return this._render();
      case "dlg-ok": { const d = this._dlg; this._dlg = null; if (d === "start" && editable) this._call("button", "press", E.start); else if (d === "best" && editable) { const b = this._best(m); if (b && b.start) this._call("script", "turn_on", E.best_arm, { variables: { expect: b.start.toISOString() } }); } else if (d === "stop" && m.busy) this._call("button", "press", E.stop); else if (d === "plug" && !m.busy) this._call("switch", "turn_off", E.plug); else this._render(); return; }
    }
  }
}

if (!customElements.get("hisense-glass-card")) {
  customElements.define("hisense-glass-card", HisenseGlassCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: "hisense-glass-card", name: "Hisense glass card", description: "Hisense washer from the hisense-local add-on: state, program, options, history.", preview: false });
  console.info(`%c HISENSE-GLASS-CARD %c ${VERSION} `, "color:#fff;background:#0A84FF;font-weight:700", "color:#0A84FF;background:#fff");
}
export { T as STRINGS, VERSION };
