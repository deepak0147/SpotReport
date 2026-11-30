// SpotReport: voice-first incident reporter (prototype). No keys needed.
const $ = s => document.querySelector(s);
const LANG = { en: "en-IN", hi: "hi-IN", te: "te-IN", ta: "ta-IN" };

const T = {
  en: {
    open: "Tell me what happened. Take your time.",
    terrified: "I understand. You are safe with me now, I’m here. Take one slow breath. We’ll do this together.",
    anxious: "I understand. I’m here. We’ll go step by step.",
    calm: "Thanks, I’ve got it. A few quick questions.",
    hurt: "Are you or anyone else hurt?",
    kind: "Was this an accident or a theft?",
    retry: "I couldn’t hear that clearly. Please say it again.",
    still: "I’m still here. Take your time.",
    sure: v => "I heard " + v + ". Is that correct?",
    confirm: "I have everything. Say yes and I’ll prepare your draft.",
    done: "Your draft is ready below. Please check it before sending.",
    sos: "Please call 112 now. I have paused the report.",
    q: {
      acc: {
        loc: "Where did this happen? Say a road name or landmark.",
        own: "Please say your vehicle number plate.",
        other: "Please say the other vehicle’s number plate, if you saw it.",
        wit: "Are there witnesses nearby? Say their names, or say none.",
        stay: "Did the other driver stay at the scene?"
      },
      thf: {
        item: "What was taken?",
        loc: "Where did this happen? Say a road name or landmark.",
        person: "Describe the person or vehicle, and which way they went.",
        id: "Any identifier, like a vehicle number or phone IMEI? Say none if not.",
        wit: "Are there witnesses nearby? Say their names, or say none."
      }
    }
  },
  hi: {
    open: "क्या हुआ, बताइए। जल्दी नहीं है।",
    terrified: "मैं समझता हूँ। अब आप मेरे साथ सुरक्षित हैं, मैं यहीं हूँ। एक धीमी साँस लीजिए। हम साथ मिलकर करेंगे।",
    anxious: "मैं समझता हूँ। मैं यहीं हूँ। एक-एक कदम करके चलेंगे।",
    calm: "ठीक है, समझ गया। कुछ छोटे सवाल पूछता हूँ।",
    hurt: "क्या आपको या किसी और को चोट लगी है?",
    kind: "यह दुर्घटना थी या चोरी?",
    retry: "साफ़ सुनाई नहीं दिया। कृपया दोबारा बोलिए।",
    still: "मैं यहीं हूँ। आराम से बोलिए।",
    q: {
      acc: {
        loc: "यह कहाँ हुआ? सड़क का नाम या कोई निशानी बताइए।",
        own: "अपनी गाड़ी का नंबर बोलिए।",
        other: "दूसरी गाड़ी का नंबर बोलिए, अगर देखा हो।",
        wit: "कोई गवाह है? नाम बताइए या ‘नहीं’ बोलिए।",
        stay: "क्या दूसरा चालक रुका?"
      },
      thf: {
        item: "क्या ले गए?",
        loc: "यह कहाँ हुआ? सड़क का नाम या कोई निशानी बताइए।",
        person: "उस व्यक्ति या गाड़ी का हुलिया और जाने की दिशा बताइए।",
        id: "कोई पहचान, जैसे गाड़ी नंबर या फ़ोन IMEI? नहीं तो ‘नहीं’ बोलिए।",
        wit: "कोई गवाह है? नाम बताइए या ‘नहीं’ बोलिए।"
      }
    }
  },
  te: {
    open: "ఏమి జరిగిందో చెప్పండి. తొందర లేదు.",
    terrified: "నాకు అర్థమైంది. నేను మీతో ఉన్నాను. ఒకసారి నెమ్మదిగా శ్వాస తీసుకోండి. కలిసి చేద్దాం.",
    anxious: "నాకు అర్థమైంది. నేను ఇక్కడే ఉన్నాను. అడుగడుగునా చూద్దాం.",
    calm: "సరే, అర్థమైంది. కొన్ని ప్రశ్నలు అడుగుతాను.",
    hurt: "మీకు లేదా ఇంకెవరికైనా గాయాలయ్యాయా?",
    retry: "స్పష్టంగా వినపడలేదు. దయచేసి మళ్లీ చెప్పండి.",
    still: "నేను ఇక్కడే ఉన్నాను. నిదానంగా చెప్పండి."
  },
  ta: {
    open: "என்ன நடந்தது என்று சொல்லுங்கள். அவசரம் இல்லை.",
    terrified: "புரிகிறது. நான் உங்களுடன் இருக்கிறேன். மெதுவாக ஒரு மூச்சு விடுங்கள். சேர்ந்து செய்வோம்.",
    anxious: "புரிகிறது. நான் இங்கேயே இருக்கிறேன். படிப்படியாகப் போகலாம்.",
    calm: "சரி, புரிந்தது. சில கேள்விகள் கேட்கிறேன்.",
    hurt: "உங்களுக்கோ வேறு யாருக்கோ காயம் ஏற்பட்டதா?",
    retry: "தெளிவாகக் கேட்கவில்லை. மீண்டும் சொல்லுங்கள்.",
    still: "நான் இங்கேயே இருக்கிறேன். நிதானமாகச் சொல்லுங்கள்."
  }
};

const FEAR = /help|bleed|blood|scared|afraid|dying|please|panic|मदद|बचाओ|खून|डर|భయ|సహాయం|రక్త|பயம்|உதவி/gi;
const THEFT = /stole|steal|snatch|theft|robb|chain|pickpocket|चोरी|छीन|लूट|దొంగ|கொள்ளை|திருட/i;
const HURT = /\b(yes|yeah|yep|hurt|injur\w*|bleed\w*|blood|pain|broken)\b|हाँ|हां|घायल|चोट लगी|खून|అవును|గాయ|ஆம்|காயம்/i;
const NOT_HURT = /\b(no|not|nobody|none|fine|okay|ok|safe)\b|नहीं|नही|ठीक|కాదు|లేదు|இல்லை/i;
const ACCIDENT = /accident|\bhit\b|touched|bump|dent|scratch|knock|skid|collid|collision|crash|wrong side|टक्कर|दुर्घटना|ప్రమాదం|விபத்து|மோத/i;
const YES = /\b(yes|yeah|yep|correct|right|sure|ok|okay)\b|हाँ|हां|सही|అవును|ஆம்|சரி/i;
const NO = /\b(no|nope|wrong|not|none|nothing|didn't)\b|नहीं|नही|కాదు|இல்லை/i;

let S;
const lang = () => $("#lang").value;
const tr = k => (T[lang()] && T[lang()][k]) || T.en[k];
const trq = (kind, k) => {
  const L = T[lang()];
  return (L && L.q && L.q[kind][k]) || T.en.q[kind][k];
};

function reset() {
  S = { stage: "idle", kind: null, emo: "Calm", nar: "", ans: {}, qs: [], qi: 0,
        pend: null, fails: 0, loc: null, secs: 0, vtry: 0 };
}

function add(role, text) {
  const d = document.createElement("div");
  d.className = "msg " + role;
  d.textContent = text;
  $("#log").appendChild(d);
  d.scrollIntoView({ block: "end", behavior: "smooth" });
}

function hint(t) { $("#hint").textContent = t || ""; }

let sayId = 0;
function say(text, next) {
  add("bot", text);
  const id = ++sayId; // only the latest line may trigger the next step
  const go = () => { if (id === sayId && next) next(); };
  if (!window.speechSynthesis) { setTimeout(go, 300); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANG[lang()];
  u.onend = u.onerror = go;
  speechSynthesis.speak(u);
}

function listen() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { hint("Voice input is not supported here. Use Chrome, or type below."); return; }
  if (S.rec) { S.rec.onend = null; try { S.rec.abort(); } catch (e) {} }
  const r = new SR();
  r.lang = LANG[lang()];
  r.interimResults = true;
  let got = "", t0 = Date.now(), err = "";
  S.rec = r;
  $("#mic").classList.add("on");
  r.onresult = e => {
    got = [...e.results].map(x => x[0].transcript).join(" ");
    $("#live").textContent = got;
    S.secs = (Date.now() - t0) / 1000;
  };
  r.onerror = e => { err = e.error; };
  r.onend = () => {
    $("#mic").classList.remove("on");
    $("#live").textContent = "";
    if (got.trim()) { S.fails = 0; handle(got.trim()); return; }
    if (err === "not-allowed") { hint("Microphone blocked. Allow it in the browser, or type below."); return; }
    if (S.stage === "idle" || S.stage === "done" || S.stage === "sos") return;
    S.fails++;
    if (S.fails >= 2) { hint("Trouble hearing you? Type your answer below."); $("#txt").focus(); }
    say(S.fails % 2 ? tr("retry") : tr("still"), S.fails < 3 ? listen : null);
  };
  r.start();
}

function emotion(text, wps) {
  let s = (text.match(FEAR) || []).length * 2;
  s += (text.match(/!/g) || []).length;
  const w = text.toLowerCase().split(/\s+/);
  s += w.filter((x, i) => i && x === w[i - 1]).length;
  if (wps > 3.2) s += 2;
  return s >= 4 ? "Terrified" : s >= 2 ? "Anxious" : "Calm";
}

function showBadge() {
  const b = $("#badge");
  b.hidden = false;
  b.dataset.e = S.emo;
  b.textContent = "Sounds: " + S.emo + " (tap to correct)";
}

function plate(t) {
  const c = t.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const m = c.match(/[A-Z]{2}\d{1,2}[A-Z]{1,3}\d{4}/);
  return m ? m[0] : null;
}

function detectKind(t) {
  if (THEFT.test(t)) return "thf";
  if (ACCIDENT.test(t)) return "acc";
  return null;
}

function getLocation() {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    p => { S.loc = { lat: p.coords.latitude, lon: p.coords.longitude }; },
    () => { hint("Location off. We’ll ask for a landmark instead."); },
    { timeout: 8000 }
  );
}

function sos() {
  S.stage = "sos";
  window.speechSynthesis && speechSynthesis.cancel();
  if (S.rec) { S.rec.onend = null; try { S.rec.abort(); } catch (e) {} }
  hint(tr("sos") || T.en.sos);
  add("bot", T.en.sos + " (Demo: this would open the phone dialler and alert your saved contact with GPS.)");
}

function startQuestions() {
  S.qs = Object.keys(T.en.q[S.kind]);
  S.qi = 0;
  nextQ();
}

function nextQ() {
  if (S.qi >= S.qs.length) { S.stage = "confirm"; say(T.en.confirm, listen); return; }
  S.stage = "q";
  const key = S.qs[S.qi];
  say(trq(S.kind, key), listen);
}

function handle(text) {
  add("user", text);
  const st = S.stage;
  if (st === "open") {
    S.nar = text;
    S.emo = emotion(text, S.secs ? text.split(/\s+/).length / S.secs : 0);
    S.kind = detectKind(text);
    showBadge();
    say(tr(S.emo.toLowerCase()), () => { S.stage = "hurt"; say(tr("hurt"), listen); });
  } else if (st === "hurt") {
    if (HURT.test(text) && !NOT_HURT.test(text)) return sos();
    if (S.kind) startQuestions();
    else { S.stage = "kind"; say(tr("kind"), listen); }
  } else if (st === "kind") {
    S.kind = detectKind(text);
    if (!S.kind) say(tr("retry"), listen); else startQuestions();
  } else if (st === "q") {
    const key = S.qs[S.qi];
    if (key === "own" || key === "other") {
      const p = plate(text);
      if (p) {
        S.pend = { key, v: p };
        S.stage = "vconf";
        return say((T.en.sure)(p.split("").join(" ")), listen);
      }
      if (!NO.test(text) && S.vtry < 1) { S.vtry++; return say(tr("retry"), listen); }
    }
    S.ans[key] = text;
    S.vtry = 0; S.qi++; nextQ();
  } else if (st === "vconf") {
    if (NO.test(text)) { S.stage = "q"; return say(trq(S.kind, S.pend.key), listen); }
    S.ans[S.pend.key] = S.pend.v;
    S.pend = null; S.qi++; nextQ();
  } else if (st === "confirm") {
    finish();
  }
}

function build() {
  const m = $("#mode").value, a = S.ans;
  const name = $("#name").value.trim() || "[enter name]";
  const where = S.loc
    ? S.loc.lat.toFixed(5) + ", " + S.loc.lon.toFixed(5) + " (https://maps.google.com/?q=" + S.loc.lat + "," + S.loc.lon + ")"
    : "GPS not available";
  const head = {
    priv: "PRIVATE EVIDENCE RECORD (kept on this device only)",
    anon: "ANONYMOUS TIP (no name or contact; information only, not an FIR)",
    full: "DRAFT e-FIR / ZERO FIR INFORMATION (BNSS Section 173)"
  }[m];
  const L = [head, "Created: " + new Date().toLocaleString("en-IN"), ""];
  L.push("Type: " + (S.kind === "acc" ? "Road accident" : "Theft"));
  L.push("Reporter state (estimated): " + S.emo);
  if (m === "full") L.push("Informant: " + name);
  L.push("Location (GPS): " + where);
  if (a.loc) L.push("Location (as spoken): " + a.loc);
  L.push("", "Account in the user’s own words:", S.nar, "");
  if (S.kind === "acc") {
    L.push("Own vehicle: " + (m === "anon" ? "withheld for anonymity" : a.own || "not given"));
    L.push("Other vehicle: " + (a.other || "not given"));
    L.push("Witnesses: " + (a.wit || "not given"));
    L.push("Other driver stayed: " + (a.stay || "not given"));
  } else {
    L.push("Items taken: " + (a.item || "not given"));
    L.push("Person or vehicle: " + (a.person || "not given"));
    L.push("Identifiers: " + (a.id || "not given"));
    L.push("Witnesses: " + (a.wit || "not given"));
  }
  L.push("");
  if (m === "full") {
    L.push("Note: Any police station can register a Zero FIR, which is then transferred.");
    L.push("An e-FIR must be signed within 3 days to become a legal record.");
  }
  if (S.kind === "acc" && m !== "anon") L.push("Insurance note: report made at the scene; attach photos and any claim details.");
  L.push("This is an auto-generated draft. Check every line before use.");
  return L.join("\n");
}

function finish() {
  S.stage = "done";
  $("#rep").value = build();
  $("#out").hidden = false;
  $("#out").scrollIntoView({ behavior: "smooth" });
  if ($("#mode").value === "priv") {
    try { localStorage.setItem("spotreport:" + Date.now(), $("#rep").value); } catch (e) {}
  }
  say(tr("done"));
}

function startFlow() {
  reset();
  S.stage = "open";
  $("#log").innerHTML = "";
  $("#out").hidden = true;
  $("#badge").hidden = true;
  hint("");
  getLocation();
  say(tr("open"), listen);
}

$("#mic").addEventListener("click", () => {
  if (S && S.rec && $("#mic").classList.contains("on")) { S.rec.stop(); return; }
  startFlow();
});
$("#sos").addEventListener("click", () => { reset(); sos(); });
$("#badge").addEventListener("click", () => {
  const order = ["Calm", "Anxious", "Terrified"];
  S.emo = order[(order.indexOf(S.emo) + 1) % 3];
  showBadge();
});
$("#mode").addEventListener("change", () => { $("#nameBox").hidden = $("#mode").value !== "full"; });
$("#typed").addEventListener("submit", e => {
  e.preventDefault();
  const t = $("#txt").value.trim();
  if (!t) return;
  $("#txt").value = "";
  if (!S || S.stage === "idle" || S.stage === "done") { startFlow(); setTimeout(() => handle(t), 50); return; }
  S.rec && S.rec.abort();
  handle(t);
});
$("#copy").addEventListener("click", () => { navigator.clipboard.writeText($("#rep").value); $("#ack").textContent = "Copied."; });
$("#dl").addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([$("#rep").value], { type: "text/plain" }));
  a.download = "spotreport-draft.txt";
  a.click();
});
$("#send").addEventListener("click", () => {
  const id = "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const m = $("#mode").value;
  $("#ack").textContent = m === "priv" ? "Saved on this device only. Nothing was sent."
    : m === "anon" ? "Demo: anonymous tip queued, reference " + id + "."
    : "Demo: draft sent to the state e-FIR portal, reference " + id + ". Sign it within 3 days.";
});
$("#adv").addEventListener("click", () => {
  const brief = $("#rep").value.replace(/Informant:.*\n/, "").replace(/Own vehicle:.*\n/, "");
  $("#ack").textContent = "Demo: anonymized brief (" + brief.length + " characters) shared with the verified advocate network.";
});
reset();
