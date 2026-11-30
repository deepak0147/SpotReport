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
    tap: "Please tap one of the buttons below.",
    hurtGo: "I’m sorry you’re hurt. If it’s serious, tap Call 112 now. I’ll keep noting the details so nothing is lost.",
    yes: "Yes", no: "No", acc: "Accident", thf: "Theft",
    heard: "Here is what I understood:", fled: "the other person left the scene",
    q: {
      acc: {
        loc: "Where did this happen? Say a road name or landmark.",
        own: "Please say your vehicle number plate.",
        other: "Please say the other vehicle’s number plate, if you saw it.",
        veh: "What type and colour was the other vehicle? For example, white car or black bike.",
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
    sure: v => "मैंने सुना " + v + "। क्या यह सही है?",
    confirm: "सारी जानकारी मिल गई। ‘हाँ’ बोलिए, मैं आपका ड्राफ्ट बना दूँगा।",
    done: "आपका ड्राफ्ट नीचे तैयार है। भेजने से पहले एक बार जाँच लीजिए।",
    sos: "कृपया अभी 112 पर कॉल कीजिए। मैंने रिपोर्ट रोक दी है।",
    tap: "कृपया नीचे दिए बटन में से एक दबाइए।",
    hurtGo: "मुझे दुख है कि आपको चोट लगी है। अगर गंभीर है, तो अभी 112 दबाइए। मैं जानकारी लिखता रहूँगा ताकि कुछ छूटे नहीं।",
    yes: "हाँ", no: "नहीं", acc: "दुर्घटना", thf: "चोरी",
    heard: "मैंने यह समझा:", fled: "दूसरा व्यक्ति भाग गया",
    q: {
      acc: {
        loc: "यह कहाँ हुआ? सड़क का नाम या कोई निशानी बताइए।",
        own: "अपनी गाड़ी का नंबर बोलिए।",
        other: "दूसरी गाड़ी का नंबर बोलिए, अगर देखा हो।",
        veh: "दूसरी गाड़ी किस तरह की और किस रंग की थी? जैसे सफ़ेद कार या काली बाइक।",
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
    still: "నేను ఇక్కడే ఉన్నాను. నిదానంగా చెప్పండి.",
    kind: "ఇది ప్రమాదమా లేక దొంగతనమా?",
    sure: v => "నేను విన్నది " + v + ". ఇది సరైనదేనా?",
    confirm: "అన్ని వివరాలు వచ్చాయి. ‘అవును’ అంటే మీ డ్రాఫ్ట్ తయారు చేస్తాను.",
    done: "మీ డ్రాఫ్ట్ కింద సిద్ధంగా ఉంది. పంపే ముందు ఒకసారి చూడండి.",
    sos: "దయచేసి వెంటనే 112కి కాల్ చేయండి. రిపోర్ట్‌ని ఆపాను.",
    tap: "దయచేసి కింద ఉన్న బటన్‌లలో ఒకటి నొక్కండి.",
    hurtGo: "మీకు గాయమైనందుకు బాధగా ఉంది. తీవ్రంగా ఉంటే వెంటనే 112 నొక్కండి. ఏ వివరమూ మిస్ కాకుండా నేను నోట్ చేస్తూనే ఉంటాను.",
    yes: "అవును", no: "లేదు", acc: "ప్రమాదం", thf: "దొంగతనం",
    heard: "నేను అర్థం చేసుకున్నది:", fled: "అవతలి వ్యక్తి అక్కడి నుంచి వెళ్ళిపోయారు",
    q: {
      acc: {
        loc: "ఇది ఎక్కడ జరిగింది? రోడ్డు పేరు లేదా దగ్గరలోని గుర్తు చెప్పండి.",
        own: "మీ వాహనం నంబర్ ప్లేట్ చెప్పండి.",
        other: "అవతలి వాహనం నంబర్ కనిపించి ఉంటే చెప్పండి.",
        veh: "అవతలి వాహనం ఏ రకం, ఏ రంగు? ఉదాహరణకు తెల్ల కారు లేదా నల్ల బైక్.",
        wit: "దగ్గరలో సాక్షులు ఉన్నారా? పేర్లు చెప్పండి, లేకపోతే ‘లేదు’ అనండి.",
        stay: "అవతలి డ్రైవర్ అక్కడే ఆగారా?"
      },
      thf: {
        item: "ఏమి దొంగిలించారు?",
        loc: "ఇది ఎక్కడ జరిగింది? రోడ్డు పేరు లేదా దగ్గరలోని గుర్తు చెప్పండి.",
        person: "ఆ వ్యక్తి లేదా వాహనం ఎలా ఉంది, ఏ వైపు వెళ్లారు?",
        id: "వాహనం నంబర్ లేదా ఫోన్ IMEI లాంటి గుర్తింపు ఏదైనా ఉందా? లేకపోతే ‘లేదు’ అనండి.",
        wit: "దగ్గరలో సాక్షులు ఉన్నారా? పేర్లు చెప్పండి, లేకపోతే ‘లేదు’ అనండి."
      }
    }
  },
  ta: {
    open: "என்ன நடந்தது என்று சொல்லுங்கள். அவசரம் இல்லை.",
    terrified: "புரிகிறது. நான் உங்களுடன் இருக்கிறேன். மெதுவாக ஒரு மூச்சு விடுங்கள். சேர்ந்து செய்வோம்.",
    anxious: "புரிகிறது. நான் இங்கேயே இருக்கிறேன். படிப்படியாகப் போகலாம்.",
    calm: "சரி, புரிந்தது. சில கேள்விகள் கேட்கிறேன்.",
    hurt: "உங்களுக்கோ வேறு யாருக்கோ காயம் ஏற்பட்டதா?",
    retry: "தெளிவாகக் கேட்கவில்லை. மீண்டும் சொல்லுங்கள்.",
    still: "நான் இங்கேயே இருக்கிறேன். நிதானமாகச் சொல்லுங்கள்.",
    kind: "இது விபத்தா அல்லது திருட்டா?",
    sure: v => "நான் கேட்டது " + v + ". இது சரியா?",
    confirm: "எல்லா விவரங்களும் கிடைத்தன. ‘ஆம்’ என்று சொன்னால் உங்கள் வரைவைத் தயார் செய்கிறேன்.",
    done: "உங்கள் வரைவு கீழே தயாராக உள்ளது. அனுப்பும் முன் ஒருமுறை சரிபாருங்கள்.",
    sos: "உடனே 112-ஐ அழையுங்கள். அறிக்கையை நிறுத்தி வைத்துள்ளேன்.",
    tap: "கீழே உள்ள பொத்தான்களில் ஒன்றை அழுத்துங்கள்.",
    hurtGo: "உங்களுக்குக் காயம் ஏற்பட்டதற்கு வருந்துகிறேன். தீவிரமாக இருந்தால் உடனே 112 அழுத்துங்கள். எந்த விவரமும் தவறாமல் நான் குறித்துக்கொண்டே இருப்பேன்.",
    yes: "ஆம்", no: "இல்லை", acc: "விபத்து", thf: "திருட்டு",
    heard: "நான் புரிந்துகொண்டது:", fled: "மற்றவர் அங்கிருந்து போய்விட்டார்",
    q: {
      acc: {
        loc: "இது எங்கே நடந்தது? சாலைப் பெயர் அல்லது அருகிலுள்ள அடையாளம் சொல்லுங்கள்.",
        own: "உங்கள் வாகன எண்ணைச் சொல்லுங்கள்.",
        other: "மற்ற வாகனத்தின் எண்ணைப் பார்த்திருந்தால் சொல்லுங்கள்.",
        veh: "மற்ற வாகனம் என்ன வகை, என்ன நிறம்? உதாரணமாக வெள்ளை கார் அல்லது கருப்பு பைக்.",
        wit: "அருகில் சாட்சிகள் இருக்கிறார்களா? பெயர்களைச் சொல்லுங்கள், இல்லையென்றால் ‘இல்லை’ என்று சொல்லுங்கள்.",
        stay: "மற்ற ஓட்டுநர் அங்கேயே நின்றாரா?"
      },
      thf: {
        item: "என்ன திருடப்பட்டது?",
        loc: "இது எங்கே நடந்தது? சாலைப் பெயர் அல்லது அருகிலுள்ள அடையாளம் சொல்லுங்கள்.",
        person: "அந்த நபர் அல்லது வாகனம் எப்படி இருந்தது, எந்தப் பக்கம் போனார்கள்?",
        id: "வாகன எண் அல்லது போன் IMEI போன்ற அடையாளம் ஏதாவது உள்ளதா? இல்லையென்றால் ‘இல்லை’ என்று சொல்லுங்கள்.",
        wit: "அருகில் சாட்சிகள் இருக்கிறார்களா? பெயர்களைச் சொல்லுங்கள், இல்லையென்றால் ‘இல்லை’ என்று சொல்லுங்கள்."
      }
    }
  }
};

const FEAR = /help|bleed|blood|scared|afraid|dying|please|panic|मदद|बचाओ|खून|डर|भाग|భయ|సహాయం|సాయం|రక్త|కాపాడ|పారిపో|వెళ్ళిపో|பயம்|உதவி|ரத்த|காப்பாத்து|ஓடி/gi;
const THEFT = /stole|steal|snatch|theft|robb|chain|pickpocket|चोरी|छीन|लूट|चुरा|దొంగ|దోచ|లాక్కె|లాక్కు|ఎత్తుకెళ్ళ|చోరీ|స్నాచ్|కొల్లగొట్ట|கொள்ளை|திருட|பறி|தெஃப்ட்/i;
const HURT = /\b(yes|yeah|yep|hurt|injur\w*|bleed\w*|blood|pain|broken)\b|हाँ|हां|घायल|चोट लगी|खून|అవును|గాయ|ஆம்|காயம்/i;
const NOT_HURT = /\b(no|not|nobody|none|fine|okay|ok|safe)\b|नहीं|नही|ठीक|కాదు|లేదు|లేవు|బాగున్నా|இல்லை|பரவாயில்ல/i;
const ACCIDENT = /accident|\bhit\b|touched|bump|dent|scratch|knock|skid|collid|collision|crash|wrong side|टक्कर|दुर्घटना|एक्सीडेंट|ठोक|ప్రమాద|ఆక్సిడెంట్|యాక్సిడెంట్|గుద్ద|గుద్ది|ఢీ|కొట్ట|விபத்து|மோத|இடி|ஆக்சிடென்ட்|ஆக்ஸிடென்ட்/i;
const YES = /\b(yes|yeah|yep|correct|right|sure|ok|okay)\b|हाँ|हां|सही|అవును|ఔను|సరే|సరైన|ஆம்|ஆமா|சரி/i;
const NO = /\b(no|nope|wrong|not|none|nothing|didn't)\b|नहीं|नही|कोई नहीं|కాదు|లేదు|లేరు|వద్దు|இல்லை|வேண்டாம்|யாரும்/i;

let S;
const lang = () => $("#lang").value;
const tr = k => (T[lang()] && T[lang()][k]) || T.en[k];
const trq = (kind, k) => {
  const L = T[lang()];
  return (L && L.q && L.q[kind][k]) || T.en.q[kind][k];
};

// ---- Audio recording: on by default, saved on this device and uploaded to SpotReport storage ----
async function startRec() {
  if (!$("#save").checked || !navigator.mediaDevices || !window.MediaRecorder) return;
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(st);
    S.chunks = [];
    mr.ondataavailable = e => { if (e.data.size) S.chunks.push(e.data); };
    mr.start(1000);
    S.mr = mr; S.stream = st;
    $("#rec").hidden = false;
  } catch (e) { hint("Audio recording is off: microphone not allowed."); }
}

function stopRec() {
  return new Promise(res => {
    const mr = S.mr;
    if (!mr || mr.state === "inactive") return res(null);
    mr.onstop = () => {
      S.stream.getTracks().forEach(t => t.stop());
      $("#rec").hidden = true;
      res(new Blob(S.chunks, { type: mr.mimeType || "audio/webm" }));
    };
    mr.stop();
  });
}

function idbSave(id, rec) {
  return new Promise((res, rej) => {
    const o = indexedDB.open("spotreport", 1);
    o.onupgradeneeded = () => o.result.createObjectStore("audio");
    o.onsuccess = () => {
      const tx = o.result.transaction("audio", "readwrite");
      tx.objectStore("audio").put(rec, id);
      tx.oncomplete = res; tx.onerror = rej;
    };
    o.onerror = rej;
  });
}

async function saveAudio(blob) {
  if (!blob || !blob.size) return;
  const id = S.id, out = [];
  const url = URL.createObjectURL(blob);
  $("#player").src = url; $("#player").hidden = false;
  $("#audioDl").href = url; $("#audioDl").download = id + ".webm"; $("#audioDl").hidden = false;
  try { await idbSave(id, { blob, created: Date.now(), mode: $("#mode").value, lang: lang() }); out.push("Saved on this device (" + Math.round(blob.size / 1024) + " KB)."); }
  catch (e) { out.push("Could not save on this device."); }
  if ($("#mode").value === "anon") {
    out.push("Anonymous mode: audio not uploaded, because a voice can identify you.");
  } else {
    try {
      const r = await fetch("/api/audio?id=" + encodeURIComponent(id), { method: "POST", body: blob, headers: { "Content-Type": blob.type } });
      const j = await r.json();
      out.push(j.ok ? "Uploaded to SpotReport storage as " + j.file + "." : "Upload failed.");
    } catch (e) { out.push("Storage server not reachable, so the audio is kept on this device only."); }
  }
  $("#audioStatus").textContent = out.join(" ");
}

function reset() {
  S = { stage: "idle", kind: null, emo: "Calm", nar: "", ans: {}, qs: [], qi: 0,
        pend: null, fails: 0, loc: null, secs: 0, vtry: 0, id: "SR-" + Date.now() };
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
  r.continuous = true; // keep listening through short pauses
  let fin = "", inter = "", t0 = Date.now(), err = "", quiet;
  // Stop only after the user has been quiet for a while (longer for the free story)
  const pause = S.stage === "open" ? 3000 : 2200;
  const arm = ms => { clearTimeout(quiet); quiet = setTimeout(() => { try { r.stop(); } catch (e) {} }, ms); };
  S.rec = r;
  $("#mic").classList.add("on");
  $("#live").textContent = "Listening…";
  r.onresult = e => {
    fin = ""; inter = "";
    for (const x of e.results) { if (x.isFinal) fin += x[0].transcript + " "; else inter += x[0].transcript; }
    $("#live").textContent = (fin + inter).trim();
    S.secs = (Date.now() - t0) / 1000;
    arm(pause);
  };
  r.onerror = e => { err = e.error; };
  r.onend = () => {
    clearTimeout(quiet);
    $("#mic").classList.remove("on");
    $("#live").textContent = "";
    const got = (fin + inter).trim();
    if (got) { S.fails = 0; handle(got); return; }
    if (err === "not-allowed") { hint("Microphone blocked. Allow it in the browser, or type below."); return; }
    if (S.stage === "idle" || S.stage === "done" || S.stage === "sos") return;
    S.fails++;
    if (S.fails >= 2) { hint("Trouble hearing you? Tap a button or type your answer below."); }
    say(S.fails % 2 ? tr("retry") : tr("still"), S.fails < 3 ? listen : null);
  };
  arm(10000); // nothing said for 10 s: end this turn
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

const ITEMS = /\b(phone|mobile|chain|wallet|purse|bag|laptop|bike|scooter|cash|money|gold|watch|ring)\b|फ़ोन|फोन|मोबाइल|चेन|पर्स|बटुआ|बैग|ఫోన్|మొబైల్|చైన్|పర్సు|బ్యాగ్|బంగారు|போன்|மொபைல்|செயின்|பர்ஸ்|பை|நகை/gi;
const FLED = /ran away|run away|fled|drove off|drove away|hit and run|escaped|भाग गया|भाग गए|भागा|పారిపో|వెళ్ళిపో|వెళ్లిపో|ஓடி|தப்பி/i;
const PLACE = /\b(?:near|at|on|opposite|beside|in front of|behind)\s+([A-Za-z0-9 ]{3,40}?)(?=[,.!?]|\s+(?:and|but|when|then|because|so)\b|$)|(\S+(?:\s\S+)?)\s+(?:के पास|के सामने|దగ్గర|ముందు|அருகில்|பக்கத்தில்)/i;

// Pull facts out of what the user already said, so we don't ask again
function extract(text) {
  const f = {};
  const up = text.toUpperCase().replace(/[^A-Z0-9 ]/g, " ");
  const plates = (up.replace(/\s+/g, "").match(/[A-Z]{2}\d{1,2}[A-Z]{1,3}\d{4}/g) || []);
  if (plates.length) {
    // "my" in the few words just before the plate means it is the user's own vehicle
    const at = text.search(/[A-Z]{2}[\s-]?\d{1,2}[\s-]?[A-Z]{1,3}[\s-]?\d{4}/i);
    const mine = at > 0 && /\b(my|mine)\b|मेरी|मेरा|నా|என்/i.test(text.slice(Math.max(0, at - 18), at));
    if (plates.length > 1) { f.own = plates[0]; f.other = plates[1]; }
    else f[mine ? "own" : "other"] = plates[0];
  }
  const pl = text.match(PLACE);
  if (pl) f.loc = (pl[1] || pl[2]).trim();
  const items = [...new Set((text.match(ITEMS) || []).map(x => x.toLowerCase()))];
  if (items.length && THEFT.test(text)) f.item = items.join(", ");
  if (FLED.test(text)) { f.stay = "No, left the scene (from the account)"; }
  return f;
}

const LABEL = { kind: "Type", loc: "Location", own: "Your vehicle", other: "Other vehicle",
  stay: "Other driver stayed", veh: "Other vehicle type", hurt: "Injuries", wit: "Witnesses", item: "Taken", person: "Person / vehicle", id: "Identifier" };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function renderFacts() {
  const rows = [["State (estimated)", S.emo]];
  if (S.kind) rows.push([LABEL.kind, S.kind === "acc" ? "Road accident" : "Theft"]);
  if (S.loc) rows.push(["GPS", S.loc.lat.toFixed(4) + ", " + S.loc.lon.toFixed(4)]);
  for (const k in S.ans) if (S.ans[k]) rows.push([LABEL[k] || k, S.ans[k]]);
  $("#factList").innerHTML = rows.map(([k, v]) => "<dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd>").join("");
  $("#facts").hidden = false;
}

// Short spoken echo, so the user knows they were heard
function heard() {
  const a = S.ans, bits = [];
  if (S.kind) bits.push(tr(S.kind));
  if (a.loc) bits.push(a.loc);
  if (a.other) bits.push(a.other.split("").join(" "));
  if (a.item) bits.push(a.item);
  if (a.stay) bits.push(tr("fled"));
  return bits.length ? tr("heard") + " " + bits.join(", ") + "." : "";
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

// Tap buttons so a shaken user is never stuck in a voice loop
function chips(opts) {
  const c = $("#chips");
  c.innerHTML = "";
  opts.forEach(([label, val]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = tr(label);
    b.onclick = () => {
      if (S.rec) { S.rec.onend = null; try { S.rec.abort(); } catch (e) {} }
      $("#mic").classList.remove("on");
      handle(val);
    };
    c.appendChild(b);
  });
}

function sos() {
  S.stage = "sos";
  window.speechSynthesis && speechSynthesis.cancel();
  if (S.rec) { S.rec.onend = null; try { S.rec.abort(); } catch (e) {} }
  hint(tr("sos") || T.en.sos);
  stopRec().then(saveAudio); // keep the evidence even in an emergency
  add("bot", tr("sos") + " (Demo: this would open the phone dialler and alert your saved contact with GPS.)");
}

function startQuestions() {
  S.qs = Object.keys(T.en.q[S.kind]).filter(k => !S.ans[k]); // skip what was already said
  S.qi = 0;
  nextQ();
}

function nextQ() {
  if (S.qi >= S.qs.length) { S.stage = "confirm"; say(tr("confirm"), listen); chips([["yes","yes"],["no","no"]]); return; }
  S.stage = "q";
  const key = S.qs[S.qi];
  $("#step").textContent = "Question " + (S.qi + 1) + " of " + S.qs.length;
  say(trq(S.kind, key), listen);
}

function handle(text) {
  $("#chips").innerHTML = "";
  add("user", text);
  const st = S.stage;
  if (st === "open") {
    S.nar = text;
    S.emo = emotion(text, S.secs ? text.split(/\s+/).length / S.secs : 0);
    S.kind = detectKind(text);
    Object.assign(S.ans, extract(text));
    showBadge();
    renderFacts();
    say((tr(S.emo.toLowerCase()) + " " + heard()).trim(), () => { S.stage = "hurt"; say(tr("hurt"), listen); chips([["yes","yes hurt"],["no","no"]]); });
  } else if (st === "hurt") {
    if (HURT.test(text) && !NOT_HURT.test(text)) {
      // Injured but able to talk: point to 112, but keep collecting details so nothing is lost
      S.ans.hurt = text; renderFacts();
      hint(tr("sos"));
      $("#sos").classList.add("pulse");
      return say(tr("hurtGo"), () => { if (S.kind) startQuestions(); else { S.stage = "kind"; S.kfail = 0; say(tr("kind"), listen); chips([["acc","accident"],["thf","theft"]]); } });
    }
    if (S.kind) startQuestions();
    else { S.stage = "kind"; S.kfail = 0; say(tr("kind"), listen); chips([["acc","accident"],["thf","theft"]]); }
  } else if (st === "kind") {
    S.kind = detectKind(text);
    if (S.kind) return startQuestions();
    S.kfail = (S.kfail || 0) + 1;
    // Guardrail: after 2 misses stop the voice loop and wait for a tap
    if (S.kfail >= 2) say(tr("tap")); else say(tr("retry"), listen);
    chips([["acc","accident"],["thf","theft"]]);
  } else if (st === "q") {
    const key = S.qs[S.qi];
    if (key === "own" || key === "other") {
      const p = plate(text);
      if (p) {
        S.pend = { key, v: p };
        S.stage = "vconf";
        say(tr("sure")(p.split("").join(" ")), listen); return chips([["yes","yes"],["no","no"]]);
      }
      if (!NO.test(text) && S.vtry < 1) { S.vtry++; return say(tr("retry"), listen); }
    }
    S.ans[key] = text; renderFacts();
    S.vtry = 0; S.qi++; nextQ();
  } else if (st === "vconf") {
    if (NO.test(text)) { S.stage = "q"; return say(trq(S.kind, S.pend.key), listen); }
    S.ans[S.pend.key] = S.pend.v; renderFacts();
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
  L.push("Injuries: " + (a.hurt || "none reported"));
  if (a.loc) L.push("Location (as spoken): " + a.loc);
  L.push("", "Account in the user’s own words:", S.nar, "");
  if (S.kind === "acc") {
    L.push("Own vehicle: " + (m === "anon" ? "withheld for anonymity" : a.own || "not given"));
    L.push("Other vehicle: " + (a.other || "not given"));
    L.push("Other vehicle type: " + (a.veh || "not given"));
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
  $("#step").textContent = "";
  renderFacts();
  stopRec().then(saveAudio);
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
  $("#facts").hidden = true;
  $("#player").hidden = true; $("#audioDl").hidden = true; $("#audioStatus").textContent = "";
  getLocation();
  startRec();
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
  $("#ack").textContent = m === "priv" ? "Report saved on this device. Nothing was sent to the police."
    : m === "anon" ? "Demo: anonymous tip queued, reference " + id + "."
    : "Demo: draft sent to the state e-FIR portal, reference " + id + ". Sign it within 3 days.";
});
$("#adv").addEventListener("click", () => {
  const brief = $("#rep").value.replace(/Informant:.*\n/, "").replace(/Own vehicle:.*\n/, "");
  $("#ack").textContent = "Demo: anonymized brief (" + brief.length + " characters) shared with the verified advocate network.";
});
reset();
