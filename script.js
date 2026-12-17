"use strict";

const $ = (id) => document.getElementById(id);

const samples = [
  {
    label: "🎓 Placement",
    title: "Placement Training Registration",
    text: `All final year and pre-final year students are hereby informed that the Placement Cell will conduct a special placement training programme for students who are interested in campus recruitment. The training will cover aptitude, communication skills, resume preparation, group discussion and mock interviews. Interested students must register through the placement portal on or before 20 December 2026. The first session will be held on 22 December 2026 at 9:30 AM in the Main Seminar Hall. Students should bring their college ID card, updated resume and a notebook. Attendance is compulsory for registered students. For any clarification, students may contact the Placement Cell office during working hours.`
  },
  {
    label: "📝 Exam",
    title: "Internal Assessment Examination Schedule",
    text: `This is to inform all students that the second internal assessment examinations will commence from 5 January 2027. The detailed timetable has been displayed on the department notice boards and uploaded to the student portal. Students must report to the examination hall 15 minutes before the scheduled time. The morning session will begin at 9:00 AM and the afternoon session will begin at 1:30 PM. Students should bring their hall ticket and college ID card without fail. Mobile phones and smart watches are strictly prohibited inside the examination hall. Any student who is unable to attend the examination due to medical reasons must submit a medical certificate to the Head of the Department within two working days.`
  },
  {
    label: "💰 Fees",
    title: "Semester Fee Payment Reminder",
    text: `All students are reminded that the semester fee for the academic year 2026-2027 must be paid on or before 10 January 2027. Students can pay the fee through the online student portal using UPI, debit card, credit card or net banking. A late fee will be collected from students who fail to pay within the due date. Students who have applied for educational loans or scholarships should submit the supporting documents to the accounts section before 8 January 2027. The accounts office will remain open from 9:00 AM to 4:00 PM on all working days for fee-related queries. Students are advised not to wait until the last day to avoid payment failures.`
  },
  {
    label: "🏆 Hackathon",
    title: "Inter-College Hackathon Registration",
    text: `The Department of Computer Science is organising a 24-hour inter-college hackathon on 18 January 2027 at the Innovation Centre. Students from all departments can participate in teams of two to four members. Each team must submit a project idea under one of the themes: smart campus, healthcare, agriculture, environment or education technology. Registration will close on 12 January 2027. Selected teams must bring their own laptops and college ID cards. Food and participation certificates will be provided to all participants. The winning team will receive a cash prize and an opportunity to present the project before industry experts. Interested students should register through the event link shared by the department.`
  },
  {
    label: "🌧️ Holiday",
    title: "Holiday Due to Heavy Rain",
    text: `Due to heavy rain and waterlogging in several parts of the city, the college will remain closed tomorrow, 15 December 2026. All regular classes, laboratory sessions and internal tests scheduled for tomorrow are postponed. The revised dates for postponed tests will be announced by the respective departments. Hostel students are advised to remain inside the campus and avoid travelling unless it is essential. Students should follow official college announcements for further updates. Regular classes will resume on the next working day unless another announcement is issued by the college administration.`
  }
];

let currentResult = null;
let history = loadHistory();

function loadHistory() {
  try { return JSON.parse(localStorage.getItem("solli_ai_history_v1")) || []; }
  catch (e) { return []; }
}
function saveHistory() {
  try { localStorage.setItem("solli_ai_history_v1", JSON.stringify(history.slice(0, 30))); }
  catch (e) {}
}
function words(text) {
  return (text.trim().match(/\S+/g) || []).length;
}
function cleanSentence(s) {
  return s.replace(/\s+/g, " ").trim();
}
function splitSentences(text) {
  return (text.replace(/\n+/g, " ").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [])
    .map(cleanSentence)
    .filter((s) => s.length > 18);
}
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

const categoryRules = [
  ["Placement", ["placement", "recruitment", "resume", "interview", "company", "job"]],
  ["Examination", ["examination", "exam", "hall ticket", "internal assessment", "test"]],
  ["Fees", ["fee", "payment", "scholarship", "loan", "accounts"]],
  ["Event / Hackathon", ["hackathon", "workshop", "seminar", "competition", "event", "symposium"]],
  ["Holiday", ["holiday", "college will remain closed", "remain closed", "classes are suspended"]],
  ["Academics", ["class", "laboratory", "assignment", "timetable", "department"]]
];

function classify(text) {
  const lower = text.toLowerCase();
  let best = ["General Notice", 0];
  categoryRules.forEach(([name, keys]) => {
    const score = keys.reduce((sum, key) => sum + (lower.includes(key) ? 1 : 0), 0);
    if (score > best[1]) best = [name, score];
  });
  return best[0];
}

function sentenceScore(sentence, index) {
  const lower = sentence.toLowerCase();
  const important = [
    "must", "should", "register", "submit", "bring", "attend", "pay",
    "deadline", "before", "compulsory", "selected", "will be held",
    "will commence", "remain closed", "postponed", "last date", "close"
  ];
  let score = Math.max(0, 5 - index);
  important.forEach((word) => { if (lower.includes(word)) score += 3; });
  if (/\d/.test(sentence)) score += 4;
  if (/(january|february|march|april|may|june|july|august|september|october|november|december)/i.test(sentence)) score += 4;
  if (sentence.length > 220) score -= 2;
  return score;
}

function summarize(text) {
  const sentences = splitSentences(text);
  if (!sentences.length) return text.trim();
  const ranked = sentences
    .map((sentence, index) => ({ sentence, index, score: sentenceScore(sentence, index) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.min(3, sentences.length))
    .sort((a, b) => a.index - b.index);
  return ranked.map((item) => item.sentence).join(" ");
}

function extractDates(text) {
  const patterns = [
    /\b\d{1,2}\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}\b/gi,
    /\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+\d{4}\b/gi,
    /\b\d{1,2}[\/-]\d{1,2}[\/-]\d{4}\b/g
  ];
  const found = [];
  patterns.forEach((pattern) => {
    (text.match(pattern) || []).forEach((date) => {
      if (!found.includes(date)) found.push(date);
    });
  });
  return found;
}
function parseDate(value) {
  if (!value) return null;
  const normalized = value.replace(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/, "$3-$2-$1");
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}
function extractTime(text) {
  const match = text.match(/\b\d{1,2}:\d{2}\s*(AM|PM)?\b/i);
  return match ? match[0].toUpperCase() : "Not mentioned";
}
function extractVenue(text) {
  const match = text.match(/\b(?:in|at)\s+(?:the\s+)?([A-Z][A-Za-z ]*(?:Hall|Centre|Center|Auditorium|Laboratory|Lab|Campus|Office|Portal))\b/);
  if (match) return match[1].trim();
  if (/online|student portal|placement portal/i.test(text)) return "Online portal";
  return "Not mentioned";
}
function extractAudience(text) {
  const rules = [
    [/final year and pre-final year students/i, "Final & pre-final year students"],
    [/all students/i, "All students"],
    [/hostel students/i, "Hostel students"],
    [/students from all departments/i, "Students from all departments"],
    [/interested students/i, "Interested students"],
    [/registered students/i, "Registered students"]
  ];
  const found = rules.find(([pattern]) => pattern.test(text));
  return found ? found[1] : "Students";
}
function extractActions(text) {
  const verbs = ["register", "submit", "bring", "attend", "pay", "report", "contact", "follow", "remain", "avoid", "apply", "download", "check"];
  const actions = splitSentences(text).filter((sentence) => {
    const lower = sentence.toLowerCase();
    return verbs.some((verb) => lower.includes(verb)) &&
      /(must|should|are advised|are requested|interested|selected|students)/i.test(sentence);
  });
  const unique = [...new Set(actions)].slice(0, 5);
  return unique.length ? unique : ["Read the full notice carefully and follow the department instructions."];
}
function priorityFor(text, dates) {
  const lower = text.toLowerCase();
  let score = 0;
  ["urgent", "compulsory", "strictly", "last date", "deadline", "late fee", "without fail", "remain closed"].forEach((word) => {
    if (lower.includes(word)) score += 2;
  });
  const parsed = dates.map(parseDate).filter(Boolean).sort((a, b) => a - b)[0];
  if (parsed) {
    const days = Math.ceil((parsed - new Date()) / 86400000);
    if (days <= 3) score += 4;
    else if (days <= 10) score += 2;
  }
  if (score >= 6) return "High Priority";
  if (score >= 3) return "Medium Priority";
  return "Low Priority";
}
function tanglishFor(result) {
  const categoryMap = {
    "Placement": "Idhu placement sambandhamana notice.",
    "Examination": "Idhu exam sambandhamana notice.",
    "Fees": "Idhu fees payment sambandhamana notice.",
    "Event / Hackathon": "Idhu oru event / hackathon notice.",
    "Holiday": "Idhu holiday sambandhamana notice.",
    "Academics": "Idhu class / academics sambandhamana notice.",
    "General Notice": "Idhu oru general college notice."
  };
  const datePart = result.date !== "Not mentioned"
    ? ` Mukkiyamana date: ${result.date}. Andha date-a miss pannadheenga.`
    : " Notice-la clear-a date sollala, department-la confirm pannikonga.";
  const venuePart = result.venue !== "Not mentioned"
    ? ` Venue: ${result.venue}.`
    : "";
  const actionPart = result.actions.length
    ? ` Neenga panna vendiyadhu: ${result.actions[0].replace(/\.$/, "")}.`
    : "";
  return `${categoryMap[result.category] || categoryMap["General Notice"]}${datePart}${venuePart}${actionPart} Summary-a padichitu, action checklist-la irukura velaiya mudichidunga.`;
}

function analyze(title, text, save = true) {
  const cleanText = text.trim();
  if (words(cleanText) < 25) {
    showToast("Konjam periya notice paste pannunga — at least 25 words venum.");
    return null;
  }
  const dates = extractDates(cleanText);
  const deadlineSentence = splitSentences(cleanText).find((s) =>
    /(on or before|last date|deadline|will close|due date)/i.test(s));
  const deadlineDate = deadlineSentence ? extractDates(deadlineSentence)[0] : null;
  const mainDate = deadlineDate || dates[0] || "Not mentioned";
  const parsed = parseDate(mainDate);
  const daysLeft = parsed
    ? Math.ceil((parsed - new Date()) / 86400000)
    : null;

  const result = {
    id: Date.now(),
    title: title.trim() || "College Notice",
    text: cleanText,
    summary: summarize(cleanText),
    category: classify(cleanText),
    date: mainDate,
    allDates: dates,
    time: extractTime(cleanText),
    venue: extractVenue(cleanText),
    audience: extractAudience(cleanText),
    actions: extractActions(cleanText),
    priority: priorityFor(cleanText, dates),
    daysLeft,
    originalWords: words(cleanText),
    createdAt: new Date().toISOString()
  };
  result.summaryWords = words(result.summary);
  result.tanglish = tanglishFor(result);
  currentResult = result;
  renderResult(result);

  if (save) {
    history = [result, ...history.filter((item) => item.text !== result.text)].slice(0, 30);
    saveHistory();
    renderHistory();
  }
  return result;
}

function renderResult(result) {
  $("emptyResult").hidden = true;
  $("resultContent").hidden = false;
  $("summaryText").textContent = result.summary;
  $("infoCategory").textContent = result.category;
  $("infoDate").textContent = result.date;
  $("infoTime").textContent = result.time;
  $("infoVenue").textContent = result.venue;
  $("infoAudience").textContent = result.audience;
  $("infoDaysLeft").textContent = result.daysLeft === null
    ? "Not mentioned"
    : result.daysLeft < 0
      ? `${Math.abs(result.daysLeft)} days ago`
      : result.daysLeft === 0
        ? "Today"
        : `${result.daysLeft} days`;
  $("tanglishText").textContent = result.tanglish;

  const badge = $("priorityBadge");
  badge.textContent = result.priority;
  badge.className = "priority " + (
    result.priority.startsWith("High") ? "high" :
    result.priority.startsWith("Medium") ? "medium" : "low"
  );

  const savedPercent = Math.max(0, Math.round((1 - result.summaryWords / result.originalWords) * 100));
  $("compressionText").textContent =
    `${result.originalWords} words → ${result.summaryWords} words (${savedPercent}% shorter)`;
  $("compressionBar").style.width = `${Math.max(8, 100 - savedPercent)}%`;

  $("actionList").innerHTML = result.actions.map((action) => `
    <li><input type="checkbox" aria-label="Mark action done" /><span>${escapeHtml(action)}</span></li>
  `).join("");
}
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}
function renderHistory() {
  $("emptyHistory").hidden = history.length > 0;
  $("historyGrid").innerHTML = history.map((item) => `
    <button class="history-card" type="button" data-history-id="${item.id}">
      <span>${escapeHtml(item.category)} · ${escapeHtml(item.priority)}</span>
      <strong>${escapeHtml(item.title)}</strong>
      <p>${escapeHtml(item.summary)}</p>
      <small>Date: ${escapeHtml(item.date)}</small>
    </button>
  `).join("");
  $("statNotices").textContent = history.length;
  const savedMinutes = history.reduce((sum, item) =>
    sum + Math.max(0, (item.originalWords - item.summaryWords) / 180), 0);
  $("statSaved").textContent = `${savedMinutes.toFixed(1)} min`;
}
function shareText() {
  if (!currentResult) return "";
  return `📌 ${currentResult.title}\n\n${currentResult.summary}\n\n` +
    `Category: ${currentResult.category}\nDate: ${currentResult.date}\n` +
    `Time: ${currentResult.time}\nVenue: ${currentResult.venue}\n` +
    `Priority: ${currentResult.priority}\n\n✅ Actions:\n` +
    currentResult.actions.map((a) => `- ${a}`).join("\n") +
    `\n\n🗣️ Tanglish: ${currentResult.tanglish}\n\n— Solli AI Notice Summarizer`;
}
function loadSample(index) {
  const sample = samples[index];
  $("noticeTitle").value = sample.title;
  $("noticeText").value = sample.text;
  document.querySelectorAll(".sample-chip").forEach((chip, i) =>
    chip.classList.toggle("active", i === index));
  updateWordCount();
  analyze(sample.title, sample.text);
  document.getElementById("result").scrollIntoView({ behavior: "smooth", block: "start" });
}
function updateWordCount() {
  $("wordCount").textContent = `${words($("noticeText").value)} words`;
}

$("sampleRow").innerHTML = samples.map((sample, index) =>
  `<button class="sample-chip" type="button" data-sample="${index}">${sample.label}</button>`
).join("");
$("sampleRow").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-sample]");
  if (btn) loadSample(Number(btn.dataset.sample));
});
$("demoBtn").addEventListener("click", () => loadSample(0));
$("analyzeBtn").addEventListener("click", () => {
  const result = analyze($("noticeTitle").value, $("noticeText").value);
  if (result) {
    showToast("Summary ready! Deadline, actions and Tanglish explanation below.");
    document.getElementById("result").scrollIntoView({ behavior: "smooth" });
  }
});
$("clearBtn").addEventListener("click", () => {
  $("noticeTitle").value = "";
  $("noticeText").value = "";
  updateWordCount();
  document.querySelectorAll(".sample-chip").forEach((chip) => chip.classList.remove("active"));
});
$("noticeText").addEventListener("input", updateWordCount);
$("fileInput").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  $("noticeText").value = text;
  if (!$("noticeTitle").value) $("noticeTitle").value = file.name.replace(/\.txt$/i, "");
  updateWordCount();
  showToast("Notice file loaded. Ippo Summarize click pannunga.");
});
$("historyGrid").addEventListener("click", (e) => {
  const card = e.target.closest("[data-history-id]");
  if (!card) return;
  const item = history.find((entry) => String(entry.id) === card.dataset.historyId);
  if (!item) return;
  $("noticeTitle").value = item.title;
  $("noticeText").value = item.text;
  updateWordCount();
  currentResult = item;
  renderResult(item);
  document.getElementById("result").scrollIntoView({ behavior: "smooth" });
});
$("clearHistoryBtn").addEventListener("click", () => {
  history = [];
  saveHistory();
  renderHistory();
  showToast("Summary history cleared.");
});
$("voiceBtn").addEventListener("click", () => {
  if (!currentResult) return showToast("First oru notice summarize pannunga.");
  if (!("speechSynthesis" in window)) return showToast("Voice is not supported in this browser.");
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(
    `${currentResult.title}. ${currentResult.summary} Important date: ${currentResult.date}. ${currentResult.tanglish}`
  );
  utter.lang = "en-IN";
  utter.rate = 0.95;
  speechSynthesis.speak(utter);
  showToast("Playing voice summary.");
});
$("copyBtn").addEventListener("click", async () => {
  if (!currentResult) return showToast("First oru notice summarize pannunga.");
  try {
    await navigator.clipboard.writeText(shareText());
    showToast("Summary copied.");
  } catch (e) {
    showToast("Copy failed. Download .txt use pannunga.");
  }
});
$("whatsappBtn").addEventListener("click", () => {
  if (!currentResult) return showToast("First oru notice summarize pannunga.");
  window.open(`https://wa.me/?text=${encodeURIComponent(shareText())}`, "_blank", "noopener");
});
$("downloadBtn").addEventListener("click", () => {
  if (!currentResult) return showToast("First oru notice summarize pannunga.");
  const blob = new Blob([shareText()], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${currentResult.title.replace(/[^\w]+/g, "-")}-summary.txt`;
  a.click();
  URL.revokeObjectURL(url);
});
$("remindBtn").addEventListener("click", async () => {
  if (!currentResult) return showToast("First oru notice summarize pannunga.");
  const body = `${currentResult.title} — Date: ${currentResult.date}. ${currentResult.actions[0] || ""}`;
  if ("Notification" in window) {
    const permission = Notification.permission === "default"
      ? await Notification.requestPermission()
      : Notification.permission;
    if (permission === "granted") {
      new Notification("Solli AI Reminder", { body, icon: "images/logo.png" });
      showToast("Reminder set. Browser notification vandhirukkum.");
      return;
    }
  }
  showToast("Reminder: " + body);
});

function tickClock() {
  $("liveClock").textContent = new Date().toLocaleTimeString("en-IN", { hour12: true });
}
setInterval(tickClock, 1000);
tickClock();
renderHistory();
updateWordCount();

window.addEventListener("load", () => {
  setTimeout(() => $("splash").classList.add("hide"), 1900);
});
setTimeout(() => $("splash").classList.add("hide"), 3600);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".panel, .hero-card, .stats article").forEach((el) => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});
