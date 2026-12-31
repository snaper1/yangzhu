import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  for (const start of [
    "茶楼",
    "Apple",
    "拼贴",
    "食报",
    "饭票",
    "甜美",
    "极简",
    "外卖",
    "日式",
  ]) {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
    p.setDefaultTimeout(3500);
    p.on("pageerror", console.error);
    await p.addInitScript((theme) => {
      localStorage.theme ||=
        theme === "茶楼" ? "夜曲" : theme === "饭票" ? "极光" : theme;
    }, start);
    await p.goto("http://localhost:4173/");
    const click = async (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    const see = async (s) => p.getByText(s, { exact: true }).first().waitFor();
    await p.getByRole("button", { name: "我来点菜" }).waitFor();
    await p.screenshot({ path: "/tmp/start.png" });
    await click("我来点菜");
    await p.screenshot({ path: "/tmp/menu.png" });
    if (start === "茶楼") {
      await click("随机抽一道现有食材能做的菜");
      await p.locator(".sheet .dish").waitFor();
      assert.equal(await p.locator(".sheet .dish").count(), 1);
      await click("关闭");
    }
    if (start === "饭票") {
      await p.locator(".stubTools button").nth(1).click();
      assert.equal(
        await p.locator(".grid .dish").count(),
        Number(await p.locator(".stubTools strong").nth(1).textContent()),
      );
      await p.getByLabel("菜品分类").selectOption("收藏");
      await see("没有找到符合条件的菜品");
      await p.locator(".stubTools button").first().click();
    }
    if (start === "饭票") {
      await click("勾选辣椒炒肉");
      await click("勾选辣椒炒肉");
      assert.equal(await p.locator(".cart").count(), 0);
    }
    if (start === "Apple") {
      await click("可做");
      assert.equal(await p.locator(".grid .warn").count(), 0);
      await click("全部");
    }
    await click("添加辣椒炒肉");
    for (const theme of ["日式", "甜美", start]) {
      await p.locator(".pill").click();
      await p
        .getByRole("dialog")
        .getByRole("button", { name: theme, exact: true })
        .click();
      assert.equal(
        await p.locator(".cart").textContent(),
        "已选 1 份 查看菜单",
      );
    }
    await p.locator(".cart").click();
    await click("确认下单");
    await see("待接单");
    async function checkOrderSpacing() {
      if (start !== "外卖") return;
      await p.setViewportSize({ width: 430, height: 932 });
      const gaps = await p.evaluate(() => {
        const rect = (selector) =>
          document.querySelector(selector).getBoundingClientRect();
        return [
          rect("nav").top - rect(".bar").bottom,
          rect("h1").top - rect("nav").bottom,
        ];
      });
      assert.deepEqual(gaps, [0, 10]);
      await p.setViewportSize({ width: 390, height: 844 });
    }
    await checkOrderSpacing();
    await click("我的");
    await click("切换角色");
    await click("我是厨师");
    await p.locator("nav button").nth(2).click();
    await checkOrderSpacing();
    for (const step of ["接单", "开始制作", "完成订单", "历史订单"])
      await click(step);
    await see("已完成");
    await click("全部菜品");
    await click("新增菜谱");
    await p.getByLabel("菜名", { exact: true }).fill("自家小炒");
    await p.locator("textarea").fill("猪肉 洋芋");
    await click("保存菜谱");
    await see("自家小炒");
    for (const theme of ["极简", "外卖", "日式", "甜美"]) {
      await p.locator(".pill").click();
      await p
        .getByRole("dialog")
        .getByRole("button", { name: theme, exact: true })
        .click();
      assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    }
    await p.reload();
    await see("今日食材");
    console.log(start, "通过");
    await p.close();
  }
} finally {
  await browser.close();
}
