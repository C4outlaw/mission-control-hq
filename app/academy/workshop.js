const labs = [
  [
    [
      "Zoom into the lettering on the cream tee. Write “gold 876 on a light shirt.” Now separate the meaning you attach to it. “That number reminds me of home” works as a personal reflection. You cannot tell where the wearer grew up from a photograph.",
      "Which note belongs in the observation column?",
      "Gold lettering",
      "The wearer lives in Kingston",
      "You can see the letters. A location requires separate confirmation.",
    ],
    [
      "Compare “Make this go viral” with “Give someone who grew up away from Jamaica two eight-word openings for a close-up of 876. Keep the reveal for the next frame.” Try both. Save the one that points to something the viewer can see.",
      "What gives AI a usable direction?",
      "A promise of views",
      "An audience and a visible detail",
      "A clear instruction can be checked against the result. Reach cannot be guaranteed.",
    ],
    [
      "Cover the last two pictures below. What might the gold mark belong to? Reveal the second picture to answer that question, then the third to show scale. You can build this sequence with three stills before spending a single generation credit.",
      "Which shot answers how the tee looks on someone?",
      "The model view",
      "Another close-up of the crest",
      "The third frame supplies scale and context.",
    ],
    [
      "An AI caption claims the tee was sewn in Kingston with organic cotton. Only the crest and colour are visible. Keep “Gold crest on black” and put manufacturing location and fibre content on your verification list.",
      "How should you treat the organic cotton claim?",
      "Repeat it with a question mark",
      "Remove it until verified",
      "A question can still suggest an unverified selling point. Check the supplier record.",
    ],
    [
      "Try this handoff. Title — The reveal. 0–5 seconds — trace the crown. 5–10 — reveal the black tee. 10–15 — show how it sits on the shoulders. Caption — A closer look at the crest. If a viewer mistakes the first shot for jewellery, check that the reveal resolves it.",
      "What is the best silent test?",
      "Ask what changed between frames",
      "Explain the story before showing it",
      "An unprompted answer tells you what the pictures communicate on their own.",
    ],
  ],
];
const outcomes = [
  [
    "A three-shot storyboard",
    "Name the audience and the detail they should notice",
    "Write a timed opening, reveal and final action",
    "Check each claim against a source and revise after feedback",
  ],
  [
    "A 15-second vertical film",
    "Save a timed script and three matching shots",
    "Check the voice, captions and source permissions",
    "Review the exported file with a viewer and record the revision",
  ],
  [
    "A one-week launch kit",
    "Verify the product facts and order path",
    "Pair three posts with photos and customer replies",
    "Calculate contribution and write a go or hold decision",
  ],
];
function storyboard() {
  return (
    '<div class="frames">' +
    ["detail", "studio", "model"]
      .map(
        (n, k) =>
          `<figure><img src="/store/shoot/lost-jamaican-x-tee/${n}-grid.webp" alt="${["Close view of the gold Lost Jamaican crest", "Full black tee with gold crest", "Model wearing the tee"][k]}"><figcaption>${["0–5s · Detail", "5–10s · Reveal", "10–15s · Fit"][k]}</figcaption></figure>`,
      )
      .join("") +
    "</div>"
  );
}
function project(i) {
  const [name, ...steps] = outcomes[i];
  return `<section class="box project"><small>FINAL PROJECT</small><h3>${name}</h3>${steps.map((step, k) => `<label><input type="checkbox" data-step="${i}:${k}" ${state.saved[i + ":" + k] ? "checked" : ""}>${step}</label>`).join("")}<small>Self-review • saved on this device</small></section>`;
}
function demo(i, j) {
  const example = labs[i][j][0];
  return `<div class="example"><small>WORKED EXAMPLE</small><p>${example}</p></div>${["0-2", "1-1", "2-1", "2-3"].includes(i + "-" + j) ? storyboard() : ""}${i === 2 && j === 5 ? calculator() : ""}`;
}
function checkup(i, j) {
  const [, question, a, b] = labs[i][j];
  return `<section class="box quiz"><small>CHECK YOUR UNDERSTANDING</small><h3>${question}</h3>${[a, b].map((v, k) => `<button class="outline" data-answer="${k}">${v}</button>`).join("")}<p id="feedback" role="status"></p></section>`;
}
function calculator() {
  return `<section class="box calc"><h3>Campaign calculator</h3><small>Practice numbers in USD • change any field</small>${["Sale price", "Costs per sale", "Ad spend", "Orders"].map((n, k) => `<label>${n}<input type="number" min="0" max="1000000" required step="${k === 3 ? 1 : 0.01}" value="${[30, 18, 60, 6][k]}"></label>`).join("")}<output id="totals"></output><button type="button" id="record" class="outline">Add to project notes</button></section>`;
}
function wireWorkshop(i, j) {
  document.querySelectorAll("[data-step]").forEach(
    (el) =>
      (el.onchange = () => {
        state.saved[el.dataset.step] = el.checked;
        save();
      }),
  );
  if (!$("#feedback")) return;
  const id = i + "-" + j,
    correct = ["01010", "101101100101", "10110010"][i][j];
  state.answers ??= {};
  function showAnswer(k) {
    const right = k === correct;
    $("#feedback").textContent =
      (right ? "Correct. " : "Try again. ") + labs[i][j][4];
    document.querySelectorAll("[data-answer]").forEach((btn) => {
      btn.classList.toggle("chosen", btn.dataset.answer === k);
      btn.setAttribute("aria-pressed", String(btn.dataset.answer === k));
    });
  }
  if (state.answers[id] !== undefined) showAnswer(state.answers[id]);
  document.querySelectorAll("[data-answer]").forEach(
    (btn) =>
      (btn.onclick = () => {
        state.answers[id] = btn.dataset.answer;
        showAnswer(btn.dataset.answer);
        save();
      }),
  );
  if (!$("#totals")) return;
  const inputs = Array.from(document.querySelectorAll(".calc input"));
  function update() {
    const invalid = inputs.some((el) => !el.validity.valid);
    $("#record").disabled = invalid;
    if (invalid) {
      $("#totals").textContent =
        "Use nonnegative amounts with up to two decimal places and whole orders.";
      return;
    }
    const [price, cost, spend, orders] = inputs.map((el) => Number(el.value));
    const unit = Math.round(price * 100) - Math.round(cost * 100),
      ads = Math.round(spend * 100);
    $("#totals").textContent =
      "Per sale $" +
      (unit / 100).toFixed(2) +
      " · After ads $" +
      ((unit * orders - ads) / 100).toFixed(2) +
      " · " +
      (unit > 0
        ? Math.ceil(ads / unit) + " orders to cover ads"
        : "No positive contribution per sale") +
      ". Before overhead and tax.";
  }
  inputs.forEach((el) => (el.oninput = update));
  update();
  $("#record").onclick = () => {
    const n = $("#notes");
    n.value +=
      (n.value ? "\n" : "") +
      inputs
        .map((el) => el.parentNode.textContent + " " + el.value)
        .join(", ") +
      ". " +
      $("#totals").textContent;
    n.dispatchEvent(new Event("input"));
    n.focus();
  };
}
