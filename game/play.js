"use strict";

const { scenes, items, questions, stories } = window.gameData;
const byId = id => document.getElementById(id);
const overlay = byId("overlay");
const modal = byId("modal");
const saveKey = "tang13-minhhon-v1";
const charms = ["ev19", "ev20", "ev21", "ev22"];
const shopClues = ["ev07", "ev12", "ev14"];
const questionTargets = { q1: "ev05", q2: "ev23", q5: "ev10", q6: "ev18" };
const puzzleTitles = {
  q1: "Khóa tập thư", q2: "Hộp thư của Lan", q3: "Ổ khóa cửa 1305",
  q4: "Bàn thờ", q5: "Khóa tập thư của Khánh", q6: "Tủ đồ"
};
const hints = {
  q1: ["Xem cả hai mặt của bức ảnh chụp chung.", "Nhập ngày rồi tháng, mỗi phần hai chữ số."],
  q2: ["Đổi các chữ trên mảnh giấy theo thứ tự đảo ngược của bảng chữ cái: A ↔ Z, B ↔ Y.", "Mảnh giấy dẫn đến năm sinh của Lan. Xem giấy tạm trú."],
  q3: ["Tìm cáo phó dưới chân cầu thang.", "Nhập năm sinh ghi trên cáo phó."],
  q4: ["Xem ảnh mặt bàn thờ và mảnh giấy ghi đồ làm lễ trong bếp.", "Lọ hoa và đĩa cau ở đầu bên trái. Hai ngọn nến nằm hai bên bát hương."],
  q5: ["Đọc cách người mẹ gọi con trong lá thư ở phòng ngủ bên cạnh."],
  q6: ["Trên mặt trong tay nắm có hai cặp số: 71 và 21."]
};
const storyNames = { ct1: "Người khách", ct2: "Tiếng gõ cửa", ct3: "Minh hôn" };
const storyImages = { ct1: scenePath("lan-cua"), ct2: scenePath("cua-dong"), ct3: scenePath("cua-mo") };
const intro = [
  "Lan đã dọn khỏi khu trọ. Trong căn phòng nhỏ, cô để lại một tấm ảnh, một tập thư và một chiếc hộp khóa kín.",
  "Những gì còn sót lại dẫn về căn 1305, trên tầng mười ba."
];
const atlas = [
  ["Trọ Lan", "lan-ngu", () => true, "Nơi Lan từng ở"],
  ["Nhà 1305", "cau-thang", () => solved("q2"), "Tìm địa chỉ trong hộp thư của Lan"],
  ["Tiệm hàng mã", "hang-ma", () => viewed("ct2"), "Tìm quảng cáo, thư của bà Hạnh và giấy mua hàng mã"],
  ["Nghĩa địa Đồng Lau", "nghia-dia", () => state.finished, "Mở lối xuống ở chân cầu thang"]
];

function freshState() {
  return { scene: "lan-ngu", history: [], items: [], read: [], solved: [], stories: [], pending: null, reveal: null, finished: false };
}

function load() {
  try {
    const save = JSON.parse(localStorage.getItem(saveKey));
    return save && scenes[save.scene] && Array.isArray(save.items) ? { ...freshState(), ...save } : null;
  } catch {
    return null;
  }
}

let state = load();
let playing = false;
let showLabels = false;
let sound = false;
let toastTimer;
let onDismiss = null;
let activeDialog = null;
const audioPlayer = new Audio();
audioPlayer.preload = "none";

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    notify("Trình duyệt không cho phép lưu tiến độ.");
  }
}

function scenePath(id) {
  return "Assets/background/" + scenes[id].file;
}

function itemPath(file) {
  return file === "ev11.png" ? "game/art/ev11.png" : "Assets/Items/" + file;
}

function has(id) { return state.items.includes(id); }
function solved(id) { return state.solved.includes(id); }
function viewed(id) { return state.stories.includes(id); }
function gathered(ids) { return ids.every(has); }

function element(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.text !== undefined) node.textContent = options.text;
  for (const [key, value] of Object.entries(options.attrs || {})) node.setAttribute(key, value);
  node.append(...children.filter(Boolean));
  return node;
}

function button(label, action, className = "", attrs = {}) {
  const control = element("button", { text: label, className, attrs: { type: "button", ...attrs } });
  control.addEventListener("click", action);
  return control;
}

function picture(path, alt, className = "") {
  const image = element("img", { className, attrs: { src: path, alt } });
  image.addEventListener("error", () => {
    image.replaceWith(element("p", { className: "feedback", text: "Không tải được ảnh: " + alt }));
  });
  return image;
}

function actions(...children) {
  return element("div", { className: "actions" }, children);
}

function present(kind, title, content, dismiss = closeModal, hiddenTitle = false) {
  const heading = element("h2", { text: title, attrs: { id: "modal-title", tabindex: "-1" } });
  if (hiddenTitle) heading.hidden = true;
  modal.replaceChildren(element("div", { className: "panel" }, [heading, ...content]));
  overlay.dataset.layout = kind;
  onDismiss = dismiss;
  activeDialog = kind;
  if (!overlay.open) overlay.showModal();
  if (hiddenTitle) modal.querySelector("button")?.focus();
  else heading.focus();
}

function closeModal() {
  onDismiss = null;
  activeDialog = null;
  audioPlayer.pause();
  if (overlay.open) overlay.close();
}

function notify(text) {
  const status = byId("status");
  clearTimeout(toastTimer);
  status.textContent = text;
  status.hidden = false;
  toastTimer = setTimeout(() => { status.hidden = true; }, 3500);
}

function updateObjective() {
  if (!playing) return;
  let text = "Tìm manh mối trong trọ Lan và mở hộp thư.";
  if (solved("q2")) text = "Đến nhà 1305. Tìm manh mối để mở cửa.";
  if (solved("q3")) text = "Tìm lá thư, quảng cáo và giấy mua hàng mã (" + shopClues.filter(has).length + "/3).";
  if (viewed("ct2")) {
    text = gathered(charms) ? "Quay về chân cầu thang và tìm lối đi trong bóng tối." : "Thu thập bốn lá bùa (" + charms.filter(has).length + "/4).";
  }
  if (state.finished) text = "Đã đến Nghĩa địa Đồng Lau.";
  byId("objective").textContent = text;
  const unread = state.items.filter(id => !state.read.includes(id)).length;
  byId("count").textContent = unread;
  byId("count").hidden = unread === 0;
  byId("folder").setAttribute("aria-description", unread ? unread + " manh mối chưa đọc" : "");
}

function screenMenu() {
  closeModal();
  playing = false;
  byId("menu").hidden = false;
  byId("exploration").hidden = true;
  const controls = byId("menu-actions");
  controls.replaceChildren();
  if (state) {
    controls.append(
      button("Tiếp tục", resume, "menu-action featured"),
      button("Chơi lại", confirmRestart, "menu-action"),
      button("Xem lại mở đầu", () => showIntro(0, screenMenu), "menu-action")
    );
  } else {
    controls.append(button("Chơi", start, "menu-action featured"));
  }
}

function start() {
  state = freshState();
  state.pending = { id: "intro", page: 0 };
  save();
  resume();
}

function confirmRestart() {
  present("prompt", "Chơi lại từ đầu?", [
    element("p", { text: "Tiến độ hiện tại sẽ được xóa." }),
    actions(button("Hủy", closeModal), button("Chơi lại", start, "primary"))
  ]);
}

function resume() {
  closeModal();
  playing = true;
  byId("menu").hidden = true;
  byId("exploration").hidden = false;
  drawScene();
  if (state.pending?.id === "intro") {
    showIntro(state.pending.page, () => {
      state.pending = null;
      save();
      closeModal();
    }, true);
  } else if (state.pending) {
    showStory(state.pending.id, state.pending.page);
  } else if (state.reveal) {
    showItem(state.reveal, { discover: true });
  } else if (state.finished) {
    ending();
  } else {
    checkStory();
  }
}

function drawScene() {
  const scene = scenes[state.scene];
  const background = byId("background");
  const path = scene.file ? scenePath(state.scene) : "game/art/cemetery.png";
  background.onerror = () => notify("Không tải được ảnh cảnh: " + scene.title);
  background.src = path;
  background.alt = scene.title;
  byId("stage").style.setProperty("--ratio", scene.size ? scene.size[0] / scene.size[1] : 1.777778);
  byId("area").textContent = scene.title === scene.area ? "" : scene.area;
  byId("scene-title").textContent = scene.title;
  byId("back").style.visibility = !state.finished && state.history.length ? "visible" : "hidden";
  const zones = byId("zones");
  zones.replaceChildren();
  zones.classList.toggle("show-labels", showLabels);
  const locations = state.finished ? [{ box: [36, 38, 28, 28], label: "Xem kết thúc", kind: "ending", target: "ct3" }] : scene.zones;
  locations.forEach(({ box, kind, target, label }) => {
    const seen = kind === "item" && has(target);
    const zone = button("", () => activate(kind, target), "zone" + (seen ? " seen" : ""), {
      "aria-label": label, "data-zone": target, "data-kind": kind
    });
    if (box[0] < 6) zone.dataset.edge = "left";
    if (box[0] + box[2] > 93) zone.dataset.edge = "right";
    ["--x", "--y", "--w", "--h"].forEach((property, index) => zone.style.setProperty(property, box[index] + "%"));
    zone.append(element("span", { className: "zone-label", text: label }));
    zones.append(zone);
  });
  updateObjective();
}

function go(id, keepHistory = true) {
  closeModal();
  if (id === "cua-dong" && solved("q3")) id = "cua-mo";
  if (id !== state.scene && keepHistory) {
    state.history = [...state.history.slice(-39), state.scene];
  }
  state.scene = id;
  save();
  drawScene();
}

function activate(kind, target) {
  if (kind === "go") go(target);
  if (kind === "item") showItem(target, { discover: true });
  if (kind === "quiz") openQuestion(target);
  if (kind === "story") {
    if (!gathered(shopClues)) notify("Tìm quảng cáo, lá thư và giấy mua hàng mã để ráp lại câu chuyện.");
    else if (viewed(target)) showStory(target, 0, true);
    else beginStory(target);
  }
  if (kind === "end") {
    if (!gathered(charms)) notify("Lối xuống vẫn tối. Bạn đã tìm được " + charms.filter(has).length + "/4 lá bùa.");
    else beginStory(target);
  }
  if (kind === "ending") ending();
}

function openMap() {
  const cards = atlas.map(([title, id, unlocked, note]) => {
    const available = unlocked();
    const card = button("", () => {
      if (state.finished) ending();
      else go(id);
    }, "card map-card", { "data-map": id });
    card.disabled = !available || (state.finished && id !== "nghia-dia");
    card.append(element("span", { text: title }), element("small", {
      text: available ? (scenes[state.scene].area === title ? "Đang ở đây" : "Đã mở") : note
    }));
    return card;
  });
  present("map", "Bản đồ", [element("div", { className: "cards" }, cards), actions(button("Đóng", closeModal, "primary"))]);
}

function showFolder(group = "documents", done = closeModal) {
  const isObject = id => charms.includes(id);
  const docs = state.items.filter(id => !isObject(id));
  const objects = state.items.filter(isObject);
  const selected = group === "objects" ? objects : docs;
  const tabs = element("div", { className: "tabs", attrs: { role: "group", "aria-label": "Loại vật phẩm" } }, [
    button("Tài liệu (" + docs.length + ")", () => showFolder("documents", done), "", { "aria-pressed": group === "documents" }),
    button("Đồ vật (" + objects.length + ")", () => showFolder("objects", done), "", { "aria-pressed": group === "objects" })
  ]);
  const cards = selected.map(id => {
    const card = button("", () => showItem(id, { back: () => showFolder(group, done) }), "card", { "data-item": id });
    card.append(picture(itemPath(items[id].files[0]), ""), element("span", { text: items[id].title }));
    if (!state.read.includes(id)) card.append(element("span", { className: "count", text: "Mới" }));
    return card;
  });
  const content = selected.length
    ? element("div", { className: "cards" }, cards)
    : element("p", { className: "muted", text: group === "documents" ? "Chưa có tài liệu nào." : "Chưa có đồ vật nào." });
  present("folder", "Hồ sơ", [tabs, content, actions(button("Đóng", done, "primary"))], done);
}

function showItem(id, { page = 0, discover = false, back = closeModal } = {}) {
  const item = items[id];
  const newItem = !has(id);
  const isReading = !discover || !newItem;
  if (isReading && !state.read.includes(id)) {
    state.read.push(id);
    save();
    updateObjective();
  }
  const done = () => {
    if (state.reveal === id) {
      state.reveal = null;
      save();
    }
    back();
    checkStory();
  };
  const image = picture(itemPath(item.files[page]), item.title);
  const viewer = element("div", { className: "viewer" }, [image]);
  const zoom = button("Phóng to", () => {
    const enabled = viewer.classList.toggle("zoomed");
    zoom.textContent = enabled ? "Thu nhỏ" : "Phóng to";
    zoom.setAttribute("aria-pressed", enabled);
  }, "", { "aria-pressed": false });
  const pageButtons = [];
  if (item.files.length > 1) {
    pageButtons.push(
      button("‹", () => showItem(id, { page: page - 1, discover, back }), "", { "aria-label": "Trang trước" }),
      element("span", { className: "caption", text: (page + 1) + " / " + item.files.length }),
      button("›", () => showItem(id, { page: page + 1, discover, back }), "", { "aria-label": "Trang sau" })
    );
    pageButtons[0].disabled = page === 0;
    pageButtons[2].disabled = page === item.files.length - 1;
  }
  const collect = button("Cất vào hồ sơ", () => {
    if (!has(id)) state.items.push(id);
    save();
    drawScene();
    done();
    if (!overlay.open) notify("Đã lưu " + item.title.toLocaleLowerCase("vi") + " vào hồ sơ.");
  }, "primary");
  present("document", item.title, [
    viewer,
    actions(button("Đóng", done), ...pageButtons, zoom, discover && newItem ? collect : null)
  ], done);
}

function wheel(value, position) {
  const input = element("input", { className: "digit", attrs: {
    type: "text", inputmode: "numeric", maxlength: 1, value,
    "aria-label": "Chữ số " + (position + 1)
  } });
  const step = delta => {
    input.value = (Number(input.value || 0) + delta + 10) % 10;
    input.dispatchEvent(new Event("input"));
  };
  input.addEventListener("input", () => { input.value = input.value.replace(/\D/g, "").slice(-1); });
  input.addEventListener("focus", () => input.select());
  return element("div", { className: "wheel" }, [
    button("▴", () => step(1), "", { "aria-label": "Tăng chữ số " + (position + 1) }),
    input,
    button("▾", () => step(-1), "", { "aria-label": "Giảm chữ số " + (position + 1) })
  ]);
}

const fold = value => value.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
function correct(id, given) {
  const answer = questions[id].answer.replace(/\.0$/, "");
  if (questions[id].kind === "order") return given.join(",") === answer.split(",").map(fold).join(",");
  return fold(given) === fold(answer);
}

function openQuestion(id, draft = { values: ["0", "0", "0", "0"], hint: 0, error: "" }) {
  if (solved(id)) {
    if (questionTargets[id]) showItem(questionTargets[id], { discover: true });
    else notify("Bàn thờ đã được sắp xếp.");
    return;
  }
  const question = questions[id];
  const form = element("form", { className: "panel" });
  form.style.padding = "0";
  let fields;
  if (question.kind === "number") {
    fields = element("div", { className: "wheels" }, draft.values.map(wheel));
    const digits = [...fields.querySelectorAll("input")];
    digits.forEach((digit, index) => {
      digit.addEventListener("paste", event => {
        const chars = event.clipboardData.getData("text").replace(/\D/g, "");
        if (!chars.length) return;
        event.preventDefault();
        [...chars].slice(0, 4 - index).forEach((char, offset) => { digits[index + offset].value = char; });
      });
    });
  } else if (question.kind === "order") {
    const choices = [["binh hoa hue", "Bình hoa huệ"], ["cau", "Cau"], ["nen", "Nến"], ["huong", "Hương"], ["xoi", "Xôi"]];
    fields = element("div", { className: "order" }, Array.from({ length: 6 }, (_, index) => {
      const select = element("select", { attrs: { required: "" } }, [
        element("option", { text: "— Chọn —", attrs: { value: "" } }),
        ...choices.map(([value, text]) => element("option", { text, attrs: { value } }))
      ]);
      select.value = draft.values[index] === "0" ? "" : draft.values[index] || "";
      return element("label", { text: "Chỗ " + (index + 1) }, [select]);
    }));
  } else {
    fields = element("input", { className: "answer", attrs: {
      type: "text", autocomplete: "off", maxlength: 45, required: "",
      "aria-label": "Câu trả lời", value: draft.values.length === 1 ? draft.values[0] : ""
    } });
  }
  const read = () => question.kind === "text"
    ? [fields.value]
    : [...fields.querySelectorAll("input,select")].map(field => field.value);
  const feedback = element("p", { className: "feedback", text: draft.error, attrs: { role: "status" } });
  const hint = element("p", { className: "hint", text: hints[id][draft.hint - 1] });
  hint.hidden = draft.hint === 0;
  const hintButton = button("Gợi ý (" + draft.hint + "/" + hints[id].length + ")", () => {
    if (draft.hint < hints[id].length) openQuestion(id, { values: read(), hint: draft.hint + 1, error: "" });
  });
  hintButton.disabled = draft.hint === hints[id].length;
  const attempt = element("button", { className: "primary", text: "Thử", attrs: { type: "submit" } });
  form.append(
    element("p", { className: "muted", text: question.prompt }),
    fields, feedback, hint,
    actions(button("Đóng", closeModal), hintButton, button("Hồ sơ", () => {
      const values = read();
      showFolder("documents", () => openQuestion(id, { ...draft, values }));
    }), attempt)
  );
  form.addEventListener("submit", event => {
    event.preventDefault();
    const values = read();
    const candidate = question.kind === "order" ? values : values.join("");
    if (!correct(id, candidate)) {
      feedback.textContent = question.kind === "order" ? "Thứ tự đồ lễ vẫn chưa đúng." : "Chưa đúng. Hãy thử lại.";
      return;
    }
    solve(id);
  });
  present("puzzle", puzzleTitles[id], [form]);
}

function solve(id) {
  state.solved.push(id);
  if (id === "q2") {
    state.reveal = "ev23";
    beginStory("ct1");
  } else if (id === "q3") {
    go("cua-mo", false);
    notify("Cánh cửa đã mở.");
  } else if (id === "q4") {
    save();
    closeModal();
    notify("Đồ lễ đã vào đúng vị trí.");
  } else {
    state.reveal = questionTargets[id];
    save();
    showItem(state.reveal, { discover: true });
  }
  updateObjective();
}

function listen(track) {
  audioPlayer.pause();
  if (!sound) return;
  audioPlayer.src = "game/voice/" + track + ".m4a";
  audioPlayer.play().catch(() => {});
}

function nextButton(callback) {
  return button("", callback, "next-image push", { "aria-label": "Tiếp", title: "Tiếp" });
}

function showIntro(page, done, persist = false) {
  const next = () => {
    if (page + 1 === intro.length) done();
    else showIntro(page + 1, done, persist);
  };
  if (persist) {
    state.pending.page = page;
    save();
  }
  present("intro", "Mở đầu", [
    picture("game/art/intro.png", "Tranh mở đầu", "story-image"),
    element("p", { className: "story-copy", text: intro[page] }),
    actions(button("Bỏ qua ›", done), button(sound ? "Tắt lời kể" : "Bật lời kể", () => {
      setSound(!sound);
      showIntro(page, done, persist);
    }), page + 1 === intro.length ? button("Vào trọ Lan", done, "primary") : nextButton(next))
  ], done, true);
  listen("intro-" + page);
}

function checkStory() {
  if (playing && !state.pending && !viewed("ct2") && gathered(shopClues)) beginStory("ct2");
}

function beginStory(id) {
  state.pending = { id, page: 0 };
  save();
  showStory(id, 0);
}

function showStory(id, page, replay = false) {
  const pages = stories[id];
  const last = page === pages.length - 1;
  if (!replay) {
    state.pending.page = page;
    save();
  }
  const done = () => {
    if (replay) {
      closeModal();
      return;
    }
    state.stories.push(id);
    state.pending = null;
    if (id === "ct3") {
      state.finished = true;
      state.history = [];
      go("nghia-dia", false);
      ending();
    } else {
      save();
      closeModal();
      if (id === "ct1") {
        notify("Đã mở Nhà 1305 trên bản đồ.");
        if (state.reveal) showItem(state.reveal, { discover: true });
      }
      if (id === "ct2") notify("Đã mở Tiệm hàng mã trên bản đồ.");
    }
    updateObjective();
  };
  const next = () => last ? done() : showStory(id, page + 1, replay);
  const dismiss = replay ? closeModal : screenMenu;
  present("story", storyNames[id], [
    page === 0 ? picture(storyImages[id], storyNames[id], "story-image") : null,
    element("p", { className: "story-copy", text: pages[page].replaceAll("*", "") }),
    actions(
      element("span", { className: "caption", text: (page + 1) + " / " + pages.length }),
      button(sound ? "Tắt lời kể" : "Bật lời kể", () => {
        setSound(!sound);
        showStory(id, page, replay);
      }),
      button(replay ? "Đóng" : "Về menu", dismiss),
      last ? button(id === "ct3" ? "Ra nghĩa địa" : "Xong", done, "primary") : nextButton(next)
    )
  ], dismiss);
  listen(id + "-" + page);
}

function ending() {
  present("ending", "Minh Hôn", [
    element("p", { className: "ending-label", text: "KẾT THÚC" }),
    element("p", { className: "ending-title", text: "Nghĩa địa Đồng Lau" }),
    element("p", { className: "muted", text: "Đã lưu " + state.items.length + "/" + Object.keys(items).length + " manh mối vào hồ sơ." }),
    element("div", { className: "actions ending-actions" }, [
      button("Xem cảnh", closeModal), button("Về menu", screenMenu), button("Chơi lại", confirmRestart, "primary")
    ])
  ], closeModal, true);
}

function setSound(enabled) {
  sound = enabled;
  byId("audio").textContent = "Âm thanh: " + (sound ? "bật" : "tắt");
  byId("audio").setAttribute("aria-pressed", sound);
  if (!sound) audioPlayer.pause();
}

overlay.addEventListener("cancel", event => {
  event.preventDefault();
  onDismiss?.();
});
byId("back").addEventListener("click", () => {
  const prior = state.history.pop();
  if (prior) go(prior, false);
});
byId("folder").addEventListener("click", () => showFolder());
byId("map").addEventListener("click", openMap);
byId("menu-button").addEventListener("click", screenMenu);
byId("audio").addEventListener("click", () => setSound(!sound));
byId("markers").addEventListener("click", () => {
  showLabels = !showLabels;
  byId("zones").classList.toggle("show-labels", showLabels);
  byId("markers").textContent = showLabels ? "Ẩn nhãn" : "Hiện nhãn";
  byId("markers").setAttribute("aria-pressed", showLabels);
});
document.addEventListener("keydown", event => {
  if (!playing || activeDialog || event.repeat || event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key.toLowerCase() === "h") showFolder();
  if (event.key.toLowerCase() === "m") openMap();
});
screenMenu();
