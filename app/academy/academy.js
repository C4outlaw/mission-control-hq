const $ = (s) => document.querySelector(s),
  main = $("#main"),
  key = "myrie.academy.public.v1";
let state = { fields: {}, notes: {}, done: {}, joined: {}, saved: {}, name: "" };
try {
  Object.assign(state, JSON.parse(localStorage.getItem(key)));
} catch {}
const save = () => {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    alert("Storage unavailable. Download your notes before leaving.");
  }
};
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const link = (url, title, cls = "cta") =>
  `<a class="${cls}" href="#${url}">${title}</a>`;
const count = (i) =>
  courses[i].lessons.filter((_, j) => state.done[i + "-" + j]).length;
const next = (i) =>
  Math.max(
    0,
    courses[i].lessons.findIndex((_, j) => !state.done[i + "-" + j]),
  );
function cards(ids) {
  return (
    '<div class="grid">' +
    ids
      .map((i) => {
        const c = courses[i];
        return `<a class="card" href="#course-${i}"><div class="art"><img src="${c.image}" alt="" width="1080" height="1440"></div>
 <div class="pad"><div class="course-meta"><b>${i === 0 ? "Free" : "Coming soon"}</b><small>${c.level} &nbsp; • &nbsp; ${c.lessons.length} lessons</small></div><h3>${c.title}</h3>
 ${state.joined[i] ? `<progress value="${count(i)}" max="${c.lessons.length}"></progress><small>${count(i)} complete</small>` : `<p>${c.summary}</p>`}<strong class="course-action">${i ? "View syllabus" : state.joined[i] ? "View progress" : "Explore free course"} →</strong></div></a>`;
      })
      .join("") +
    "</div>"
  );
}
function resumePoint() {
  const id = [state.last?.course, 0, 1, 2].find(
    (i) =>
      courses[i] && state.joined[i] && count(i) < courses[i].lessons.length,
  );
  if (id === undefined) return null;
  const recent = state.last?.course === id ? state.last.lesson : undefined;
  const lesson =
    Number.isInteger(recent) &&
    courses[id].lessons[recent] &&
    !state.done[id + "-" + recent]
      ? recent
      : next(id);
  return {
    url: "lesson-" + id + "-" + lesson,
    label: courses[id].title + " · Lesson " + (lesson + 1),
    title: courses[id].lessons[lesson][0],
  };
}
function home() {
  const resume = resumePoint();
  const finished = Object.keys(state.joined).length > 0 && !resume;
  const action = resume
    ? link(resume.url, "Resume lesson →")
    : finished
      ? link("learning", "View my learning →")
      : link("lesson-0-0", "Start lesson one →");
  return `<section class="hero"><div class="wrap"><div class="eyebrow">THE LOST JAMAICAN</div>
<h1>Make AI videos<br><em>worth watching.</em></h1>
<p>Use one photo on your phone to plan a three-shot story with Myrie&nbsp;O’Neil.</p>
<div class="actions">${action} <a class="plain" href="#catalogue">See courses ↓</a></div>
<small class="hint">${resume ? esc(resume.label + " · " + resume.title) : finished ? "Review your projects and certificates" : "5 free lessons · No signup required"}</small>
</div></section>
<section class="wrap proof" aria-label="The Lost Jamaican on Facebook, 13 November to 10 December 2026"><div><b>2.2M</b><span>views in 28 days</span></div><div><b>801K</b><span>people reached</span></div><div><b>10.1K</b><span>new followers</span></div><small>The Lost Jamaican on Facebook, 13 Nov – 10 Dec 2026. Every film made with AI.</small></section>
<section id="catalogue" class="wrap block" tabindex="-1"><div class="line"><h2>Courses</h2><a href="#learning">My learning →</a></div>${cards([0, 1, 2])}</section>
<section class="wrap split block sample"><div>${storyboard()}</div><div><div class="eyebrow">INSIDE THE FREE COURSE</div><h2>One tee, three shots.</h2><p>Start with the crest, show the shirt, then show the fit. Try the sequence with your own photo.</p>${link("resources", "Try the free prompt builder →", "outline")}</div></section><section class="wrap block how"><div class="eyebrow">HOW IT WORKS</div><h2>From one photo to a finished video.</h2><ol><li><b>01</b><h3>Pick a photo</h3><p>Start with a picture already on your phone. No camera, no crew.</p></li><li><b>02</b><h3>Brief the AI</h3><p>Fill in a tested prompt: subject, action, place and light.</p></li><li><b>03</b><h3>Cut three shots</h3><p>Detail, reveal, action. Fifteen seconds, ready to post.</p></li></ol></section>
<section class="wrap block split teach"><img src="/assets/profile/myrie.jpg" alt="Myrie O’Neil" loading="lazy" width="900" height="600"><div><div class="eyebrow">YOUR INSTRUCTOR</div><h2>Learn from the person making the films.</h2><p>Myrie O’Neil created The Lost Jamaican and builds every film with AI. The lessons are the same steps he uses each day.</p>${link("about", "Meet Myrie →", "outline")}</div></section>
<section class="wrap block line packs"><div><div class="eyebrow">PROMPT PACKS</div><h2>Try a video prompt pack.</h2><p>Scene prompts and editing exercises from $4.99.</p></div><a class="cta" href="/prompts">Shop prompt packs →</a></section>`;
}
function detail(i) {
  const c = courses[i],
    joined = state.joined[i];
  if (i > 0)
    return `<div class="split course-detail"><div><div class="eyebrow">Coming soon · ${c.lessons.length} lessons</div><h2>${c.title}</h2><p>${c.summary}</p>${link("lesson-0-0", "Try a free lesson →")}</div><img class="course-cover" src="${c.image}" alt="" width="1080" height="1440"></div><h3>Course outline</h3>${c.lessons.map(([title], n) => `<div class="row"><b>${n + 1}</b>${title}</div>`).join("")}`;
  return `<div class="split course-detail"><div><div class="eyebrow">${c.level} • ${c.lessons.length} LESSONS</div><h2>${c.title}</h2><p>${c.summary}</p><p>Includes a workbook and printable certificate. Optional AI tools may cost extra.</p>
 ${joined ? link("lesson-" + i + "-" + next(i), count(i) === c.lessons.length ? "Review course" : "Continue learning →") : `<button class="cta" id="enrol">${i === 0 ? "Start my free lesson" : "Course · " + c.price} →</button>`}
 ${count(i) === c.lessons.length ? link("certificate-" + i, "View certificate", "outline") : ""}</div><img class="course-cover" src="${c.image}" alt="" width="1080" height="1440"></div>${project(i)}<h3>Course outline</h3>${c.lessons.map(([title], j) => `<a class="row" href="#${joined || i === 0 ? "lesson-" + i + "-" + j : "course-" + i}" ${joined || i === 0 ? "" : "data-enrol"}><b>${state.done[i + "-" + j] ? "✓" : String(j + 1).padStart(2, "0")}</b>${title}<span>→</span></a>`).join("")}`;
}
const examples = [
  ["a black T-shirt with a gold crest on the left chest", "people choosing their first shirt"],
  ["the gold crest on a black tee"],
  ["Look closer at the gold crest", "one black T-shirt, a hanger and a doorway"],
  ["This handmade silk tee has a gold crest.", "I see a black shirt with a gold crest. The label is hidden."],
  ["0–5s crest detail, 5–10s shirt on hanger, 10–15s shirt worn outdoors"]
];
function filledPrompt(j) {
  let n = 0;
  return courses[0].lessons[j][3].replace(/\[([^\]]+)\]/g, () => {
    const k = n++;
    return (state.fields[j + "-" + k] ?? examples[j][k]).trim();
  });
}
function practiceFields(j, prompt) {
  return [...prompt.matchAll(/\[([^\]]+)\]/g)].map((m,k) =>
    '<label>' + esc(m[1]) + '<input required maxlength="800" data-field="' + k +
    '" value="' + esc(state.fields[j + "-" + k] ?? examples[j][k]) + '"></label>'
  ).join("");
}
function lesson(i, j) {
  let c = courses[i],
    id = i + "-" + j,
    [title, text, task, prompt] = c.lessons[j];
  return `<div class="study"><article><div class="eyebrow">LESSON ${j + 1} OF ${c.lessons.length}</div><h2>${title}</h2><p>${text}</p>${demo(i, j)}
 <section class="box"><small>TRY THIS PROMPT</small><p>Edit the example and copy it into a text assistant.</p>${practiceFields(j,prompt)}<p id="prompt" aria-live="polite">${esc(filledPrompt(j))}</p><button class="outline" id="copy">Copy prompt</button>${j === 1 ? '<label>Check your two lines<textarea id="hooks" maxlength="600" placeholder="Paste one opening per line"></textarea></label><small id="counts" role="status">Aim for eight words or fewer per line.</small>' : ""}</section>${checkup(i, j)}<h3>Your assignment</h3><p>${task}</p>
 <label>Project notes<textarea id="notes" placeholder="My first attempt… My revision… What changed…">${esc(state.notes[id] || "")}</textarea></label><small id="status">Autosaved on this device</small>
 ${j === c.lessons.length - 1 ? project(i) : ""}<div class="actions"><button class="cta" id="finish">${state.done[id] ? "Continue" : "Mark complete"} →</button><button class="outline" id="download">Download notebook</button></div></article>
 <aside><h3>${c.title}</h3><progress value="${count(i)}" max="${c.lessons.length}"></progress>${c.lessons.map(([t], n) => link("lesson-" + i + "-" + n, (state.done[i + "-" + n] ? "✓ " : n + 1 + ". ") + t, n === j ? "row gold" : "row")).join("")}</aside></div>`;
}
function dashboard() {
  let ids = [0].filter((i) => state.joined[i]);
  return `<h2>${state.name ? "Welcome, " + esc(state.name) : "My learning"}</h2>${ids.length ? "" : "<p>Turn one photo into a three-shot story.</p>"}${ids.length ? cards(ids) : link("lesson-0-0", "Start the free course →")}
 ${ids
   .filter((i) => count(i) === courses[i].lessons.length)
   .map((i) =>
     link("certificate-" + i, "Certificate • " + courses[i].title, "row"),
   )
   .join(
     "",
   )}<p>Progress and notes are private to this browser.</p>${ids.length ? '<button id="reset" class="outline">Clear learning data</button>' : ""}`;
}
function resources() {
  return `<div class="eyebrow">RESOURCES</div><h2>Three-shot prompt builder</h2><p>Choose a subject, setting and detail. Copy the result into your AI tool.</p><div class="study"><form class="box" id="builder">${["Subject", "Location", "Detail to reveal"].map((label, i) => `<label>${label}<input required maxlength="120" value="${["a black Lost Jamaican tee", "a window-lit studio", "the gold crest"][i]}"></label>`).join("")}</form><article><h3>Your prompt</h3><p id="prompt"></p><button class="cta" id="copy">Copy prompt</button></article></div><h3>Check your answer</h3><p>Check for three five-second shots of the same subject. Show the detail before the full reveal.</p><div class="actions"><a class="outline" href="#lesson-0-2">Practice the three shots →</a><a href="/prompts" class="plain">Browse prompt packs →</a></div><h3>Free downloads</h3>${courses
    .slice(0, 1)
    .map(
      (c, i) =>
        `<button class="row" data-kit="${i}">${c.title} · Full workbook <span>↓</span></button>`,
    )
    .join("")}`;
}
function download(i, personal) {
  let c = courses[i],
    a = document.createElement("a");
  a.download = c.title + (personal ? " - Notes" : " - Workbook") + ".txt";
  a.href = URL.createObjectURL(
    new Blob(
      [
        "Myrie AI Academy\n" +
          c.title +
          "\n" +
          outcomes[i].join("\n") +
          "\n\n" +
          c.lessons

            .map(([t, text, task, p], j) =>
              [
                t,
                text,
                labs[i][j][0],
                task,
                labs[i][j][1],
                labs[i][j][4],
                personal ? filledPrompt(j) + (j === 1 && state.hooks ? "\n" + state.hooks : "") : p,
                personal ? state.notes[i + "-" + j] || "" : "Your notes:",
              ].join("\n"),
            )
            .join("\n\n"),
      ],
      { type: "text/plain" },
    ),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const pages = {
  about: `<div class="split"><img src="/assets/profile/myrie.jpg" alt="Myrie O’Neil"><article><div class="eyebrow">MEET YOUR INSTRUCTOR</div><h1 class="about-name">Myrie O’Neil</h1><p>Myrie created The Lost Jamaican to tell Caribbean stories, and makes every film with AI from his studio in Daytona Beach, Florida. In the Academy he shows the same steps he uses on his own films: how to frame a shot, write an opening line and keep a face consistent from scene to scene.</p><div class="actions">${link("lesson-0-0", "Try the first class →")}<a class="outline" href="/projects">See Myrie’s work</a></div></article></div>
  <section class="block about-grid">
  <article><div class="eyebrow">WHAT YOU LEARN</div><h3>Three skills, in order</h3><ol class="about-steps"><li><b>See the story.</b> Find the one detail in a photo that a stranger would miss.</li><li><b>Brief the AI.</b> Give it a subject, an action, a place and a light.</li><li><b>Cut three shots.</b> Detail, reveal, action. Fifteen seconds, ready to post.</li></ol></article>
  <article><div class="eyebrow">WORK WITH MYRIE</div><h3>Hire the studio</h3><p>Short films, music videos and websites for people and local businesses.</p><div class="actions"><a class="outline" href="/studio#rates">Studio rates</a><a class="outline" href="/agency#contact">Contact Myrie</a></div></article>
  <article><div class="eyebrow">FOLLOW</div><h3>The Lost Jamaican</h3><p>New films every day.</p><div class="actions about-social"><a href="https://www.youtube.com/@Thelostjamaican" target="_blank" rel="noopener">YouTube ↗</a><a href="https://www.instagram.com/thelostjamaican876" target="_blank" rel="noopener">Instagram ↗</a><a href="https://www.tiktok.com/@thelostjamaican" target="_blank" rel="noopener">TikTok ↗</a><a href="https://www.facebook.com/100091255320275" target="_blank" rel="noopener">Facebook ↗</a></div></article>
  </section>`,
  faq:
    "<h2>Help & FAQ</h2>" +
    [
      [
        "Do I need a computer?",
        "A phone, a text assistant and a mobile editor are enough to start. You can film your own footage if you have no generation credits.",
      ],
      [
        "Will I be charged?",
        "The five starter lessons and workbook are free. Advanced courses are coming soon. Prompt packs are separate purchases.",
      ],
      [
        "How do I start a prompt pack?",
        "Download within 72 hours using your receipt link. Unzip the folder and open the PDF or text file. Try the first prompt in a text assistant. Reply to the receipt if your link expires."
      ],
      [
        "Where are the videos?",
        "Start with the written lessons, photo examples and exercises. Instructor videos are planned.",
      ],
      [
        "How do I get my certificate?",
        "Mark every lesson complete and open My learning. Print or save the certificate as PDF. This is a record of self-reported completion, not a professional qualification.",
      ],
      [
        "Can I move my work to another device?",
        "Use Download notebook in a lesson to keep a text copy. Your enrollment and progress stay in this browser.",
      ],
    ]
      .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
      .join(""),
};
function render() {
  let [view, x, y] = location.hash.slice(1).split("-"),
    i = Number(x),
    j = Number(y),
    c = Number.isInteger(i) && courses[i],
    body;
  if (view === "courses")
    body = '<h2>Courses</h2>' + cards([0, 1, 2]);
  else if (view === "learning") body = dashboard();
  else if (view === "resources") body = resources();
  else if (view === "course" && c) body = detail(i);
  else if (
    view === "lesson" &&
    c &&
    i === 0 &&
    Number.isInteger(j) &&
    c.lessons[j]
  ) {
    state.joined[i] = true;
    state.last = { course: i, lesson: j };
    save();
    body = lesson(i, j);
  } else if (
    view === "certificate" &&
    i === 0 &&
    c &&
    count(i) === c.lessons.length
  )
    body = `<article class="cert"><div class="eyebrow">MYRIE AI ACADEMY</div><h2>Certificate of completion</h2><p>Presented to</p><h2><em>${esc(state.name || "Academy learner")}</em></h2><p>for completing all ${c.lessons.length} lessons of</p><h3>${c.title}</h3><p>Myrie O’Neil · The Lost Jamaican</p><small>SELF-REPORTED COMPLETION</small></article><button id="print" class="cta">Print / Save PDF</button>`;
  else if (["faq", "about"].includes(view)) body = pages[view];
  else if (view !== "catalogue") view = "home";
  const heading = view === "lesson" ? c.lessons[j][0] : view === "course" ? c.title : ({courses:"Courses",learning:"My learning",resources:"Free tools",about:"About Myrie",faq:"Help & FAQ",certificate:"Certificate"})[view];
  document.title = heading ? heading + " | Myrie AI Academy" : "Myrie AI Academy • The Lost Jamaican";
  main.innerHTML =
    view === "home" || view === "catalogue"
      ? home()
      : `<section class="wrap block">${link(view === "lesson" ? "course-" + i : view === "course" ? "courses" : "home", view === "lesson" ? "← Course overview" : view === "course" ? "← All courses" : "← Academy home", "back")}${body}</section>`;
  document
    .querySelectorAll("header a")
    .forEach((a) =>
      a.classList.toggle(
        "active",
        a.hash ===
          "#" + (["course", "lesson", "catalogue"].includes(view) ? "courses" : view) &&
          !a.classList.contains("hq-logo"),
      ),
    );
  document.querySelectorAll("[data-enrol],#enrol").forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        if (i === 0) location.hash = "lesson-0-0";
      }),
  );
  wireWorkshop(i, j);
  if ($("#hooks")) {
    const hooks = $("#hooks");
    hooks.value = state.hooks || "";
    function countLines() {
      const lines = hooks.value.split(/\r?\n/).map(line => line.replace(/^\s*(?:\d+[.)]|[-*•])\s+/, "").trim()).filter(Boolean);
      const counts = lines.map(line => line.split(/\s+/).length);
      $("#counts").textContent = counts.length === 2
        ? counts.map((n,k) => "Line " + (k+1) + " · " + n + " words · " + (n <= 8 ? "within limit" : "trim " + (n-8))).join(" / ")
        : "Paste two lines, one opening per line. Aim for eight words or fewer.";
    }
    hooks.oninput = () => { state.hooks = hooks.value; save(); countLines(); };
    countLines();
  }
  if ($("#notes")) {
    const fields = [...document.querySelectorAll("[data-field]")];
    function refresh() {
      const valid = fields.every(el => el.value.trim());
      $("#copy").disabled = !valid;
      $("#prompt").textContent = valid ? filledPrompt(j) : "Fill in each field to build your prompt.";
    }
    fields.forEach(el => el.oninput = () => {
      state.fields[j + "-" + el.dataset.field] = el.value;
      refresh();
      save();
    });
    refresh();
    $("#notes").oninput = (e) => {
      state.notes[i + "-" + j] = e.target.value;
      save();
    };
    $("#finish").onclick = () => {
      state.done[i + "-" + j] = true;
      save();
      location.hash =
        count(i) === c.lessons.length
          ? "certificate-" + i
          : "lesson-" + i + "-" + (j + 1 < c.lessons.length ? j + 1 : next(i));
    };
    $("#download").onclick = () => download(i, true);
  }
  if ($("#builder")) {
    const build = () => {
      const [s, l, d] = Array.from(
        document.querySelectorAll("#builder input"),
        (el) => el.value.trim(),
      );
      $("#copy").disabled = !(s && l && d);
      $("#prompt").textContent = $("#copy").disabled ? "Fill in all three fields to build your prompt." :
        `Plan a 15-second vertical video about ${s} at ${l}. Open on ${d}, widen to reveal the subject, then finish with one visible action. Give each shot five seconds. Include one camera direction and one short spoken line per shot. Keep the subject and light consistent.`;
    };
    $("#builder").oninput = build;
    $("#builder").onsubmit = (e) => e.preventDefault();
    build();
  }
  if ($("#copy"))
    $("#copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText($("#prompt").textContent);
        $("#copy").textContent = "Copied ✓";
        setTimeout(() => {
          if ($("#copy")) $("#copy").textContent = "Copy prompt";
        }, 1600);
      } catch {
        $("#copy").textContent = "Select the prompt and copy manually";
      }
    };
  document
    .querySelectorAll("[data-kit]")
    .forEach((b) => (b.onclick = () => download(+b.dataset.kit, false)));
  if ($("#reset"))
    $("#reset").onclick = () => {
      if (confirm("Remove all local Academy progress and notes?")) {
        localStorage.removeItem(key);
        location.reload();
      }
    };
  if ($("#print")) {
    const name = document.createElement("button");
    name.className = "outline editName";
    name.textContent = "Edit certificate name";
    $("#print").after(name);
    name.onclick = () => {
      const value = window.prompt("Name for your certificate", state.name);
      if (value?.trim()) {
        state.name = value.trim().slice(0, 45);
        save();
        render();
      }
    };
    $("#print").onclick = () => window.print();
  }
  if (view === "catalogue") { $("#catalogue").focus({preventScroll:true}); $("#catalogue").scrollIntoView(); return; }
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}
window.addEventListener("hashchange", render);
render();
