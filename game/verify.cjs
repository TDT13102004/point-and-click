"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const packagePath = process.env.PLAYWRIGHT_PATH || "playwright";
const chromePath = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const output = path.resolve(process.argv[2] || "/tmp/minh-hon-verification.json");
const snapDir = process.env.SCREENSHOTS;
const report = { status: "failed", checks: {}, errors: [] };
const root = path.resolve(__dirname, "..");
const url = pathToFileURL(path.join(root, "index.html")).href;

async function run() {
  const { chromium } = require(packagePath);
  const browser = await chromium.launch({ executablePath: chromePath, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("requestfailed", request => {
      if (request.failure()?.errorText !== "net::ERR_ABORTED") errors.push(request.failure()?.errorText + " " + request.url());
    });
    const click = (name, scope = page) => scope.getByRole("button", { name, exact: true }).click();
    const dialog = page.locator("dialog");
    const visible = async (text, scope = dialog) => {
      await scope.getByText(text, { exact: true }).first().waitFor({ state: "visible" });
    };
    const scene = expected => visible(expected, page.locator(".location"));
    const zone = target => page.locator('.zone[data-zone="' + target + '"]').click();
    const loaded = () => page.locator("#background").evaluate(img => img.decode());
    const collect = async id => {
      await zone(id);
      await click("Cất vào hồ sơ", dialog);
    };
    const number = async code => {
      for (const [index, value] of [...code].entries()) await dialog.locator(".digit").nth(index).fill(value);
      await click("Thử", dialog);
    };
    const map = async id => {
      await click("Bản đồ");
      await dialog.locator('[data-map="' + id + '"]').click();
    };
    const finishReading = async label => {
      while (await dialog.getByRole("button", { name: "Tiếp", exact: true }).count()) await click("Tiếp", dialog);
      await click(label, dialog);
    };
    const snap = async name => {
      if (!snapDir) return;
      fs.mkdirSync(snapDir, { recursive: true });
      await page.screenshot({ path: path.join(snapDir, name + ".png"), animations: "disabled" });
    };
    const mediaAudit = await (async () => {
      global.window = {};
      require("./data");
      const data = window.gameData;
      const paths = [];
      for (const [id, location] of Object.entries(data.scenes)) {
        if (location.file) paths.push("Assets/background/" + location.file);
        for (const { box, kind, target } of location.zones) {
          assert(box.every(Number.isFinite), "Invalid hotspot in " + id);
          assert(box[0] >= 0 && box[1] >= 0 && box[0] + box[2] <= 100.3 && box[1] + box[3] <= 100.3, "Hotspot outside " + id);
          if (kind === "go") assert(data.scenes[target], target);
          if (kind === "item") assert(data.items[target], target);
          if (kind === "quiz") assert(data.questions[target], target);
          if (kind === "story" || kind === "end") assert(data.stories[target], target);
        }
      }
      for (const [id, item] of Object.entries(data.items)) {
        assert(item.files.length, id);
        for (const file of item.files) paths.push(file === "ev11.png" ? "game/art/" + file : "Assets/Items/" + file);
      }
      for (const file of paths) assert(fs.statSync(path.join(root, file)).size > 0, file);
      return paths.length;
    })();

    await page.goto(url);
    await page.getByRole("heading", { name: "Tầng 13 Minh Hôn" }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await snap("01-menu");
    await click("Chơi");
    const audioRequest = page.waitForRequest(request => request.url().endsWith("/intro-0.m4a"));
    await click("Bật lời kể", dialog);
    await audioRequest;
    await click("Tắt lời kể", dialog);
    await click("Tiếp", dialog);
    await click("Vào trọ Lan", dialog);
    await scene("Phòng ngủ");
    await loaded();
    assert.equal(await page.locator(".zone").count(), 4);
    report.checks.startup = "passed";
    report.checks.rendering = "passed (" + mediaAudit + " original scene or document files validated)";

    await click("Hiện nhãn");
    assert.equal(await page.locator("#markers").getAttribute("aria-pressed"), "true");
    await snap("02-tro-lan");
    await click("Bản đồ");
    assert(await dialog.locator('[data-map="cau-thang"]').isDisabled());
    await click("Đóng", dialog);
    await zone("ev03");
    await click("Trang sau", dialog);
    await visible("2 / 2", dialog);
    await click("Phóng to", dialog);
    assert(await dialog.locator(".viewer").evaluate(node => node.classList.contains("zoomed")));
    await click("Cất vào hồ sơ", dialog);
    await zone("lan-cua");
    await collect("ev01");
    await zone("lan-ve-sinh");
    await collect("ev02");
    await zone("ev19");
    await click("Trang sau", dialog);
    await click("Cất vào hồ sơ", dialog);
    await zone("lan-cua");
    await zone("lan-ngu");
    await zone("lan-ban");
    await collect("ev04");
    await zone("q1");
    await number("0000");
    await visible("Chưa đúng. Hãy thử lại.");
    await click("Hồ sơ", dialog);
    await click("Đóng", dialog);
    assert.equal(await dialog.locator(".digit").first().inputValue(), "0");
    await number("1402");
    await visible("Tập thư 1");
    await click("Cất vào hồ sơ", dialog);
    await click("‹ Quay lại");
    await zone("q2");
    await snap("03-khoa");
    await number("1996");
    await visible("1 / 5");
    await click("Tiếp", dialog);
    await page.reload();
    await click("Tiếp tục");
    await visible("2 / 5");
    await finishReading("Xong");
    await visible("Thư tạm biệt");
    await click("Cất vào hồ sơ", dialog);
    report.checks.input = "passed (wrong answer, editing, dossier and retry)";

    await map("cau-thang");
    await loaded();
    await zone("ct3");
    await visible("Lối xuống vẫn tối. Bạn đã tìm được 1/4 lá bùa.", page);
    await collect("ev06");
    await collect("ev20");
    await zone("hanh-lang");
    await collect("ev07");
    await zone("cua-dong");
    await collect("ev08");
    await zone("q3");
    await number("1990");
    await loaded();
    assert((await page.locator("#background").getAttribute("src")).endsWith("cua-mo.png"));
    await zone("hanh-lang");
    await zone("cua-dong");
    assert((await page.locator("#background").getAttribute("src")).endsWith("cua-mo.png"));
    await zone("phong-khach");
    await collect("ev09");
    await zone("q4");
    const order = ["binh hoa hue", "cau", "nen", "huong", "nen", "xoi"];
    for (const [index, value] of order.entries()) await dialog.locator("select").nth(index).selectOption(value);
    await click("Thử", dialog);
    await visible("Đồ lễ đã vào đúng vị trí.", page);
    await zone("phong-ngu-1");
    await collect("ev11");
    await zone("q5");
    await dialog.getByRole("textbox", { name: "Câu trả lời" }).fill("  út  ");
    await click("Thử", dialog);
    await click("Cất vào hồ sơ", dialog);
    await zone("phong-khach");
    await zone("phong-ngu-2");
    await collect("ev21");
    await collect("ev12");
    await click("Bản đồ");
    assert(await dialog.locator('[data-map="hang-ma"]').isDisabled());
    await click("Đóng", dialog);
    await zone("phong-khach");
    await zone("bep");
    await collect("ev13");
    await zone("ve-sinh");
    await collect("ev15");
    await zone("bep");
    await collect("ev14");
    await visible("Tiếng gõ cửa");
    await finishReading("Xong");
    await map("hang-ma");
    await collect("ev16");
    await collect("ev17");
    await collect("ev22");
    await zone("q6");
    await number("7121");
    await click("Cất vào hồ sơ", dialog);
    await click("Hồ sơ");
    await visible("Tài liệu (19)");
    assert.equal(await dialog.locator(".card img").count(), 19);
    await dialog.locator(".card img").evaluateAll(images => Promise.all(images.map(image => image.decode())));
    await snap("04-ho-so");
    await click("Đồ vật (4)", dialog);
    assert.equal(await dialog.locator(".card").count(), 4);
    await click("Đóng", dialog);
    report.checks.coreLoop = "passed (six puzzles, two map gates, three stories and 23 items)";
    await map("cau-thang");
    await zone("ct3");
    await finishReading("Ra nghĩa địa");
    await loaded();
    await visible("Nghĩa địa Đồng Lau");
    await visible("Đã lưu 23/23 manh mối vào hồ sơ.");
    await snap("05-ket-thuc");
    report.checks.ending = "passed";
    await click("Chơi lại", dialog);
    await click("Chơi lại", dialog);
    await click("Bỏ qua ›", dialog);
    await scene("Phòng ngủ");
    await click("Hồ sơ");
    await visible("Chưa có tài liệu nào.");
    report.checks.restart = "passed";
    assert.deepEqual(errors, []);

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await mobile.goto(url);
    if (snapDir) await mobile.screenshot({ path: path.join(snapDir, "06-mobile.png"), animations: "disabled" });
    await mobile.getByRole("button", { name: "Chơi", exact: true }).tap();
    await mobile.getByRole("button", { name: "Bỏ qua ›", exact: true }).tap();
    await mobile.locator('.zone[data-zone="lan-ban"]').tap();
    await mobile.getByRole("heading", { name: "Bàn viết", exact: true }).waitFor();
    assert(await mobile.locator("body").evaluate(node => node.scrollWidth <= innerWidth));
    report.checks.touch = "passed (390 × 844)";
  } finally {
    await browser.close();
  }
}

run().then(() => { report.status = "passed"; }).catch(error => {
  report.errors.push(error.stack);
  process.exitCode = 1;
}).finally(() => {
  fs.writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
});
