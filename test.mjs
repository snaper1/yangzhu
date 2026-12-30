import test from "node:test";
import assert from "node:assert/strict";
import {
  initial,
  apply,
  shopping,
  split,
  missing,
  draw,
  today,
  meat,
} from "./core.ts";
import worker from "./worker.ts";
const { dishes } = initial();
const order = {
  op: "order",
  id: "abc",
  date: today(),
  meal: "晚餐",
  cart: { "菜-土豆炖牛肉": 1 },
  note: "少盐",
};
test("200 道菜、不重复、不含猪肉", () => {
  assert.equal(new Set(dishes.map((d) => d.name)).size, 200);
  assert.equal(dishes.length, 200);
  for (const d of dishes) {
    assert.ok(d.items.length);
    assert.doesNotMatch(d.items.join(), /猪|五花肉|腊肉/);
  }
  assert.deepEqual(split("猪肉，番茄 马铃薯、五花肉 猪里脊 猪肉末"), [
    "牛肉",
    "西红柿",
    "土豆",
    "牛腩",
    "牛里脊",
    "牛肉末",
  ]);
  assert.throws(() =>
    apply(initial(), { op: "stock", id: "food", items: ["猪油"] }),
  );
});
test("同义词与部位方向", () => {
  assert.deepEqual(
    missing(
      ["鸡肉", "鸡翅", "土豆", "青江菜", "牛腩", "牛肉"],
      ["鸡胸肉", "牛里脊", "洋芋", "上海青"],
    ),
    ["鸡翅", "牛腩"],
  );
  assert.deepEqual(missing(["鸡翅"], ["鸡肉"]), ["鸡翅"]);
});
test("多伦多日期及提前预约边界", () => {
  assert.equal(today(0, new Date("2026-01-01T04:00Z")), "2025-12-31");
  assert.equal(today(1, new Date("2026-03-08T05:30Z")), "2026-03-09");
  for (const i of [-1, 8])
    assert.throws(() => apply(initial(), { ...order, date: today(i) }));
  assert.throws(() => apply(initial(), { ...order, cart: { abc: 1 } }));
});
test("订单快照、编辑、取消、跨日合并及状态校验", () => {
  let s = apply({ ...initial(), stock: [] }, order);
  s = apply(s, { ...order, note: "不辣" });
  assert.equal(s.orders.length, 1);
  s = apply(s, { ...order, id: "def", date: today(7) });
  s = apply(s, { op: "remove", id: "菜-土豆炖牛肉" });
  assert.deepEqual(shopping(s), ["牛肉", "土豆"]);
  const change = (id, status) => (s = apply(s, { id, op: "status", status }));
  assert.throws(() => change("abc", 2));
  change("abc", 1);
  assert.throws(() => apply(s, order));
  change("abc", 2);
  change("abc", 3);
  change("def", 4);
  assert.deepEqual(shopping(s), []);
  assert.equal(s.orders[0].lines[0].name, "土豆炖牛肉");
});
test("许愿转菜谱、随机搭配", () => {
  let s = apply(initial(), { op: "wish", id: "w", name: "清炒菜苗", note: "" });
  s = apply(s, {
    op: "save",
    id: "x",
    name: "清炒菜苗",
    cat: "蔬菜",
    items: ["菜苗"],
    wish: "w",
  });
  assert.equal(s.requests[0].status, 4);
  const [a, b, c] = draw(dishes, "荤素汤");
  assert.ok(a.items.some(meat) && !b.items.some(meat) && c.cat === "汤类");
  assert.deepEqual(draw([], "荤素"), []);
});
test("模拟 GitHub 读写、中文编码、并发冲突和非法请求", async (t) => {
  let file;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    if (!init.body)
      return file ? Response.json(file) : new Response(null, { status: 404 });
    const { sha, content } = JSON.parse(init.body);
    if (sha !== file?.sha) return new Response(null, { status: 409 });
    file = { sha: "new", content };
    return Response.json({});
  });
  const env = {
    GITHUB_TOKEN: "test",
    ORIGIN: "https://app.test",
    REPO: "sample/menu",
  };
  const send = (action, rev = 0) =>
    worker.fetch(
      new Request(
        "https://example.test/state",
        action
          ? {
              method: "POST",
              headers: {
                Origin: env.ORIGIN,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ rev, action }),
            }
          : {},
      ),
      env,
    );
  assert.equal((await send({ op: "bad", id: "x" })).status, 400);
  const both = await Promise.all([send(order), send({ ...order, id: "def" })]);
  assert.deepEqual(both.map((r) => r.status).sort(), [200, 409]);
  assert.equal((await send(order)).status, 409);
  const state = await (await send()).json();
  assert.equal(state.orders[0].note, "少盐");
  assert.equal(state.orders.length, 1);
});
