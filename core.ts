import { seed, type Dish } from "./dishes.ts";
export const meals = ["早餐", "午餐", "晚餐", "夜宵"],
  statuses = ["待接单", "已接单", "制作中", "已完成", "已取消"],
  wishes = ["待处理", "已接受", "暂时搁置", "已拒绝", "已加入菜谱"];
export function today(offset = 0, now = new Date()) {
  const date = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Toronto",
  }).format(now);
  return new Date(Date.parse(date) + offset * 86400000)
    .toISOString()
    .slice(0, 10);
}
const aliases = new Map(
  Object.entries({
    番茄: "西红柿",
    洋芋: "土豆",
    马铃薯: "土豆",
    青江菜: "上海青",
    小棠菜: "上海青",
    圆白菜: "包菜",
    卷心菜: "包菜",
    芫荽: "香菜",
    苞米: "玉米",
    鸡子: "鸡蛋",
    鸡胸: "鸡胸肉",
    鸡腿: "鸡腿肉",
    花蛤: "花甲",
    西红柿: "西红柿",
    猪肉丝: "牛肉丝",
    猪肉片: "牛肉片",
    猪肉馅: "牛肉末",
    猪肉末: "牛肉末",
    猪肉: "牛肉",
    猪排骨: "牛肋排",
    猪里脊: "牛里脊",
    五花肉: "牛腩",
    排骨: "牛肋排",
    肉末: "牛肉末",
    肉丝: "牛肉",
    瘦肉: "牛肉",
    培根: "牛肉培根",
    火腿: "牛肉火腿",
    腊肠: "牛肉肠",
  }),
);
export const norm = (s: string) => aliases.get(s.trim()) || s.trim();
export const subs = new Map(
  Object.entries({
    鸡肉: ["鸡腿肉", "鸡胸肉", "整鸡"],
    牛肉: ["牛腩", "牛腱子", "牛里脊", "牛肉片"],
    虾: ["鲜虾", "冻虾", "虾仁"],
    辣椒: ["青椒", "红椒", "螺丝椒"],
    青椒: ["螺丝椒", "杭椒"],
    鱼肉: ["巴沙鱼", "龙利鱼", "黑鱼", "草鱼", "鲈鱼"],
    豆腐: ["嫩豆腐", "老豆腐"],
  }),
);
export const unique = <T>(a: T[]) => [...new Set(a)];
export const split = (s: string) =>
  unique(
    s
      .split(/[、，,；;\s]+/)
      .filter(Boolean)
      .map(norm),
  );
export function missing(items: string[], stock: string[]) {
  const have = new Set(stock.map(norm));
  return unique(items.map(norm)).filter(
    (i) => !have.has(i) && !subs.get(i)?.some((v) => have.has(v)),
  );
}
export const meat = (i: string) =>
  /牛|鸡肉|鸡胸|鸡腿|鸡翅|整鸡|鸭肉|羊|虾|鱼|花甲|扇贝|螃蟹|海参/.test(i);
export const kind = (d: Dish) =>
  d.cat === "汤类" ? "汤" : d.items.some(meat) ? "荤" : "素";
export function draw(list: Dish[], pattern: string) {
  const result: Dish[] = [];
  for (const c of pattern) {
    const pool = list.filter(
      (d) => !result.includes(d) && (c === "任" || kind(d) === c),
    );
    if (!pool.length) return [];
    result.push(pool[Math.floor(Math.random() * pool.length)]);
  }
  return result;
}
type Request = { id: string; name: string; note: string; status: number };
export type Order = {
  id: string;
  date: string;
  meal: string;
  note: string;
  status: number;
  lines: (Dish & { qty: number })[];
};
export const initial = () => ({
  dishes: seed,
  stock: split(
    "鸡胸肉 上海青 鸡蛋 土豆 青椒 西红柿 牛肉 豆腐 干辣椒 米饭 紫菜 黄瓜",
  ),
  basics: split("食用油 盐 糖 生抽 老抽 醋 料酒 淀粉 葱 姜 蒜 胡椒粉 香油"),
  fav: [] as string[],
  orders: [] as Order[],
  requests: [] as Request[],
  rev: 0,
});
export type State = ReturnType<typeof initial>;
type Base = { id: string };
export type Action = (
  | { op: "save"; name: string; cat: string; items: string[]; wish?: string }
  | { op: "remove" | "fav" }
  | { op: "wish"; name: string; note: string }
  | { op: "respond" | "status"; status: number }
  | {
      op: "order";
      date: string;
      meal: string;
      note: string;
      cart: Record<string, number>;
    }
  | { op: "stock" | "basics"; items: string[] }
) &
  Base;
function check(ok: unknown, msg = "请检查输入内容"): asserts ok {
  if (!ok) throw Error(msg);
}
function str(s: string, n = 32, empty = false) {
  check(typeof s === "string" && s.length <= n && (empty || s.trim()));
  return s.trim();
}
function foods(arr: string[], max = 300) {
  check(Array.isArray(arr) && arr.length <= max);
  return unique(
    arr.map((i) => {
      const s = norm(str(i, 20));
      check(
        !/猪|五花|肥肠|^排骨|^肉馅|^肉片|^腊味|^火腿肉|培根(?!肉)$|^火腿肠$|腊肉|^香肠$|^里脊$|^肉$|^火腿片$/.test(
          s,
        ) || s === "牛肉培根",
        "请明确使用牛肉、鸡肉等非猪肉食材",
      );
      return s;
    }),
  );
}
export function apply(prev: State, a: Action) {
  const s = structuredClone(prev),
    id = str(a.id, 80),
    d = s.dishes.find((d) => d.id === id),
    o = s.orders.find((o) => o.id === id),
    w = s.requests.find((w) => w.id === id);
  check(/^[\w\u4e00-\u9fff-]+$/.test(id) && !(id in Object.prototype));
  switch (a.op) {
    case "save": {
      const dish = {
        id,
        name: str(a.name),
        items: foods(a.items, 24),
        cat: str(a.cat, 10),
      };
      check(dish.items.length, "请填写食材");
      check(
        !s.dishes.some((x) => x.name === dish.name && x.id !== id),
        "已有同名菜品",
      );
      if (d) Object.assign(d, dish);
      else s.dishes.unshift(dish);
      if (a.wish) {
        const r = s.requests.find((x) => x.id === a.wish);
        check(r);
        r.status = 4;
      }
      break;
    }
    case "remove":
      check(d);
      s.dishes = s.dishes.filter((x) => x !== d);
      s.fav = s.fav.filter((x) => x !== id);
      break;
    case "fav":
      check(d);
      s.fav = s.fav.includes(id)
        ? s.fav.filter((x) => x !== id)
        : [...s.fav, id];
      break;
    case "stock":
    case "basics":
      s[a.op] = foods(a.items);
      break;
    case "wish":
      check(!w);
      s.requests.unshift({
        id,
        name: str(a.name),
        note: str(a.note, 200, true),
        status: 0,
      });
      break;
    case "respond":
      check(w && w.status !== 4 && [1, 2, 3].includes(a.status));
      w.status = a.status;
      break;
    case "order": {
      check(!o || o.status === 0, "已接单，无法修改");
      check(
        meals.includes(a.meal) &&
          Array.from({ length: 8 }, (_, i) => today(i)).includes(a.date),
        "请选择今天至七天内的餐次",
      );
      const lines = Object.entries(a.cart).map(([key, qty]) => {
        const dish = s.dishes.find((x) => x.id === key);
        check(dish, "菜品已删除，请移除后重试");
        check(Number.isInteger(qty) && qty >= 1 && qty <= 20);
        return { ...dish, qty };
      });
      check(lines.length && lines.length <= 50, "请选择 1 至 50 道菜");
      const order = {
        id,
        date: a.date,
        meal: a.meal,
        note: str(a.note, 200, true),
        lines,
        status: 0,
      };
      if (o) Object.assign(o, order);
      else s.orders.unshift(order);
      break;
    }
    case "status":
      check(
        o && o.status < 3 && (a.status === 4 || a.status === o.status + 1),
        "订单状态已变化",
      );
      o.status = a.status;
      break;
    default:
      throw Error("不支持的操作");
  }
  s.rev++;
  return s;
}
export const shopping = (s: State) =>
  missing(
    s.orders
      .filter((o) => o.status < 3)
      .flatMap((o) => o.lines.flatMap((d) => d.items)),
    [...s.stock, ...s.basics],
  );
