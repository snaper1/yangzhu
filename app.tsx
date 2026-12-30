import { useState, useEffect, useLayoutEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ChefHat,
  Utensils,
  Heart,
  Palette,
  BookOpen,
  House,
  ClipboardList,
  UserRound,
  RefreshCw,
  Dices,
  Search,
  Plus,
  Minus,
  X,
  Pencil,
  ShoppingBasket,
  Sparkles,
  Check,
  ChevronRight,
  ArrowLeftRight,
  Refrigerator,
  Trash2,
  Copy,
} from "lucide-react";
import {
  today,
  split,
  unique,
  initial,
  missing,
  norm,
  draw,
  shopping,
  statuses,
  meals,
  wishes,
  subs,
  type Action,
  type Order,
  meat,
} from "./core.ts";
import { seed, type Dish } from "./dishes.ts";
import { read, sync, remote } from "./sync.ts";
import "./style.css";
import {
  Welcome,
  themes,
  descriptions,
  mark,
  landscape,
  courier,
} from "./Themes.tsx";
import "./themes.css";
import "./collection.css";
import { Art, findStyle, FilterBar } from "./Collection.tsx";
const cats = unique(seed.map((d) => d.cat));
const uid = () => crypto.randomUUID();
const modes = {
  随机一道: "任",
  一荤一素: "荤素",
  两荤一素: "荤荤素",
  两菜一汤: "荤素汤",
};
function App() {
  const [base, setBase] = useState(0);
  const [role, setRole] = useState<string>(localStorage.role || ""),
    [theme, T] = useState<string>(() =>
      localStorage.theme === "夜曲"
        ? "茶楼"
        : localStorage.theme === "极光"
          ? "饭票"
          : localStorage.theme || "甜美",
    ),
    [s, S] = useState(read),
    [page, P] = useState(0),
    [modal, M] = useState(""),
    [message, msg] = useState(""),
    [busy, B] = useState(false),
    [error, E] = useState(""),
    [q, Q] = useState(""),
    [cat, C] = useState("全部"),
    [cart, K] = useState<Record<string, number>>(() =>
      JSON.parse(localStorage.cart || "{}"),
    ),
    [date, D] = useState(today()),
    [meal, L] = useState("晚餐"),
    [note, N] = useState(""),
    [editing, I] = useState(""),
    [draft, F] = useState(seed[0]),
    [items, A] = useState(""),
    [wish, W] = useState(""),
    [history, H] = useState(false),
    [result, R] = useState<Dish[]>([]),
    [mode, G] = useState("一荤一素"),
    [allow, U] = useState(false),
    [group, J] = useState("全部");
  const chef = role === "厨师",
    stock = [...s.stock, ...s.basics],
    days = Array.from({ length: 8 }, (_, i) => today(i));
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const active = s.orders.filter((o) => o.status < 3);
  const need = (d: Dish) => missing(d.items, stock);
  const recent = new Set(
    s.orders
      .filter((o) => o.status === 3 && o.date >= today(-7))
      .flatMap((o) => o.lines.map((l) => l.id)),
  );
  const rank = (d: Dish) =>
    need(d).length * 10 -
    Number(s.fav.includes(d.id)) * 2 +
    Number(recent.has(d.id));
  const ready = s.dishes.filter((d) => !need(d).length);
  const list = s.dishes.filter(
    (d) =>
      (cat === "全部" ||
        cat === d.cat ||
        (cat === "收藏" && s.fav.includes(d.id)) ||
        (cat === "食材齐全" && !need(d).length)) &&
      [d.name, ...d.items].some(
        (i) => i.includes(norm(q)) || i.includes(q.trim()),
      ),
  );
  if (!page) list.sort((a, b) => rank(a) - rank(b));
  async function refresh() {
    try {
      const next = await sync(s.rev);
      S((old) => (next.rev >= old.rev ? next : old));
      E("");
    } catch {
      E("同步失败，正在显示本机缓存");
    }
  }
  useEffect(() => {
    refresh();
    const timer = setInterval(() => {
      if (!document.hidden) refresh();
    }, 30000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  useLayoutEffect(() => {
    localStorage.theme = theme;
    document.documentElement.dataset.theme = theme;
    const tint = getComputedStyle(document.documentElement).getPropertyValue(
      theme === "外卖" ? "--btn" : "--bg",
    );
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", tint.trim());
  }, [theme]);
  useEffect(() => {
    if (!editing) localStorage.cart = JSON.stringify(cart);
  }, [cart, editing]);
  useEffect(() => {
    if (!days.includes(date)) D(days[0]);
  }, [s, date]);
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => msg(""), 3000);
      return () => clearTimeout(t);
    }
  }, [message]);
  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") M("");
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [modal]);
  async function save(action: Action, after = () => M("")) {
    if (
      ((action.op === "stock" && modal === "更新食材") ||
        ["basics", "save", "remove"].includes(action.op) ||
        (action.op === "order" && editing)) &&
      base !== s.rev
    ) {
      msg("数据已更新，请重新打开后编辑");
      return;
    }
    if (busy) return;
    B(true);
    try {
      const next = await sync(s.rev, action);
      S(next);
      E("");
      after();
      if (action.op !== "fav") msg("已保存");
    } catch (e) {
      msg(
        e instanceof Error && /\p{Script=Han}/u.test(e.message)
          ? e.message
          : "保存失败，请检查网络后重试",
      );
      refresh();
    } finally {
      B(false);
    }
  }
  function go(p: number) {
    M("");
    P(p);
    Q("");
    C("全部");
    H(false);
    window.scrollTo(0, 0);
  }
  function choose(v: string) {
    localStorage.role = v;
    setRole(v);
    go(0);
  }
  function change(id: string, n: number) {
    K((old) => {
      const c = { ...old };
      c[id] = Math.min(20, (c[id] || 0) + n);
      if (!c[id]) delete c[id];
      return c;
    });
  }
  function step(id: string, name: string) {
    return (
      <div className="step">
        {!!cart[id] && (
          <>
            <button aria-label={"减少" + name} onClick={() => change(id, -1)}>
              <Minus />
            </button>
            {cart[id]}
          </>
        )}
        <button
          className="primary"
          aria-label={"添加" + name}
          onClick={() => change(id, 1)}
        >
          <Plus />
        </button>
      </div>
    );
  }
  function edit(d?: Dish, w = "", name = "") {
    setBase(s.rev);
    F(d || { id: uid(), name, cat: "其他", items: [] });
    A(d?.items.join("、") || "");
    W(w);
    M(d ? "编辑菜谱" : "新增菜谱");
  }
  function dish(d: Dish, index: number) {
    const miss = need(d),
      fav = s.fav.includes(d.id);
    return (
      <article key={d.id} className={"dish" + (cart[d.id] ? " picked" : "")}>
        {theme === "茶楼" && (
          <span className="teaMark">{d.cat.slice(0, 2)}</span>
        )}
        {theme === "食报" && (
          <span className="columnNo">{String(index + 1).padStart(2, "0")}</span>
        )}
        {theme === "饭票" && !chef && (
          <button
            className="tick"
            aria-label={"勾选" + d.name}
            aria-pressed={!!cart[d.id]}
            onClick={() => change(d.id, cart[d.id] ? -cart[d.id] : 1)}
          >
            {!!cart[d.id] && <Check />}
          </button>
        )}
        {theme === "极简" && (
          <span className="number">{String(index + 1).padStart(2, "0")}</span>
        )}
        {theme === "日式" && <span className="seal">{d.cat.slice(0, 2)}</span>}
        {theme === "外卖" && (
          <span className="tag">{miss.length ? "需采购" : "可现做"}</span>
        )}
        <div className="grow">
          {(theme === "甜美" || theme === "拼贴") && (
            <span className="tag">{d.cat}</span>
          )}
          <strong>{d.name}</strong>
          <small>{d.items.join(" · ")}</small>
          {miss.length > 0 && (
            <small className="warn">缺 {miss.join("、")}</small>
          )}
        </div>
        {chef ? (
          <button aria-label={"编辑" + d.name} onClick={() => edit(d)}>
            <Pencil />
          </button>
        ) : (
          <>
            <button
              aria-label={"收藏" + d.name}
              className={fav ? "liked" : "muted"}
              onClick={() => save({ op: "fav", id: d.id }, () => {})}
            >
              <Heart fill={fav ? "currentColor" : "none"} />
            </button>
            {step(d.id, d.name)}
          </>
        )}
      </article>
    );
  }
  function filters(values: string[], val: string, set: (v: string) => void) {
    return (
      <div className="chips">
        {values.map((v) => (
          <button
            key={v}
            className={val === v ? "selected" : ""}
            onClick={() => set(v)}
          >
            {v}
          </button>
        ))}
      </div>
    );
  }
  const mono = theme === "极简",
    express = theme === "外卖",
    zen = theme === "日式";
  const style = findStyle(theme);
  const topNav = mono || express || theme === "食报" || theme === "Apple";
  const artwork = style ? (
    <Art theme={theme} />
  ) : express ? (
    courier()
  ) : zen ? (
    landscape()
  ) : mono ? null : (
    <img src="./chef.svg" alt="" />
  );
  const palette = (
    <button className="pill" title="切换主题" onClick={() => M("切换主题")}>
      <Palette />
      {theme}
      <ChevronRight size={14} />
    </button>
  );
  const nav = [
    chef ? "今日食材" : "今日推荐",
    "全部菜品",
    chef ? "厨房订单" : "我的订单",
    "我的",
  ];
  const navigation = (
    <nav>
      {[chef ? Refrigerator : House, BookOpen, ClipboardList, UserRound].map(
        (Icon, i) => (
          <button
            key={i}
            className={page === i ? "active" : ""}
            aria-label={nav[i]}
            onClick={() => go(i)}
          >
            <Icon />
            {nav[i]}
            {i === 2 && active.length > 0 && <sup>{active.length}</sup>}
          </button>
        ),
      )}
    </nav>
  );
  function menu() {
    const options = ["全部", "食材齐全", ...(chef ? [] : ["收藏"]), ...cats];
    const selectCategory = (v: string) => {
      C(v);
      const menu = document.querySelector(".menu");
      if (express && menu && menu.getBoundingClientRect().top < 50)
        menu.scrollIntoView({ block: "start" });
    };
    return (
      <>
        {page === 0 ? (
          <header>
            <div>
              {mono && <small>{days[0].replaceAll("-", " / ")}</small>}
              {express && <span className="open">营业中 · 家庭厨房</span>}
              <h1>
                {style
                  ? style.title
                  : mono
                    ? "今日菜单"
                    : express
                      ? "养猪小馆"
                      : zen
                        ? "今日食单"
                        : "今天想吃什么？"}
              </h1>
              <p>
                有 <b>{ready.length}</b> 道菜食材齐全
              </p>
              <button
                className="primary"
                onClick={() => {
                  R([]);
                  M("随机选菜");
                }}
              >
                <Dices />
                帮我选菜
              </button>
            </div>
            {artwork}
          </header>
        ) : (
          <div className="row">
            <h1>
              全部菜品 <em>{s.dishes.length}</em>
            </h1>
            {chef && (
              <button className="primary" onClick={() => edit()}>
                <Plus />
                新增菜谱
              </button>
            )}
          </div>
        )}
        <label className="search">
          <Search />
          <input
            placeholder="搜索菜名或食材"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
          {q && (
            <button onClick={() => Q("")}>
              <X />
            </button>
          )}
        </label>
        <div className="menu">
          {style ? (
            <FilterBar
              theme={theme}
              options={options}
              cat={cat}
              choose={selectCategory}
              ready={ready.length}
              total={s.dishes.length}
              chef={chef}
              random={() => {
                const one = draw(ready, "任");
                if (!one.length) {
                  msg("当前没有食材齐全的菜品");
                  return;
                }
                G("随机一道");
                U(false);
                R(one);
                M("随机选菜");
              }}
            />
          ) : mono ? (
            <div className="monoTools">
              <select
                aria-label="筛选类别"
                value={cat}
                onChange={(e) => C(e.target.value)}
              >
                {options.map((v) => (
                  <option key={v} value={v}>
                    {v === "全部" ? "全部类别" : v}
                  </option>
                ))}
              </select>
              <button
                aria-pressed={cat === "食材齐全"}
                onClick={() => C(cat === "食材齐全" ? "全部" : "食材齐全")}
              >
                <Check />
                食材齐全
              </button>
              {!chef && (
                <button
                  aria-pressed={cat === "收藏"}
                  onClick={() => C(cat === "收藏" ? "全部" : "收藏")}
                >
                  <Heart />
                  收藏
                </button>
              )}
            </div>
          ) : (
            filters(options, cat, selectCategory)
          )}
          <section className="results">
            {(mono || express || zen || theme === "食报") && (
              <div className="sectionLabel">
                <span>{cat === "全部" ? "全部菜品" : cat}</span>
                <small>{list.length} 道</small>
              </div>
            )}
            <section className="grid">
              {list.map(dish)}
              {!list.length && <p>没有找到符合条件的菜品</p>}
            </section>
          </section>
        </div>
      </>
    );
  }
  function inventory() {
    return (
      <>
        <header>
          <div>
            <h1>今日食材</h1>
            <p>
              {s.stock.length} 种食材 · 可做 {ready.length} 道菜
            </p>
            <button
              className="primary"
              onClick={() => {
                setBase(s.rev);
                A(s.stock.join("、"));
                J("全部");
                M("更新食材");
              }}
            >
              <Pencil />
              更新食材
            </button>
          </div>
          {artwork}
        </header>
        <h2>冰箱里有</h2>
        <div className="box">
          {s.stock.join("、") || "还没有食材"}
          <small>每天自动沿用，做完菜后可手动调整。</small>
        </div>
        <button
          className="link"
          onClick={() => {
            setBase(s.rev);
            J("全部");
            A(s.basics.join("、"));
            M("常备食材");
          }}
        >
          常备食材 · {s.basics.length} 种<ChevronRight />
        </button>
        <h2>现在可以做</h2>
        <section className="grid">{ready.map(dish)}</section>
      </>
    );
  }
  function stockForm() {
    const picked = split(items);
    const all = unique([
      ...picked,
      ...initial().stock,
      ...Array.from(subs.values()).flat(),
      ...s.dishes.flatMap((d) => d.items),
    ]);
    const type = (i: string) =>
      meat(i)
        ? "肉禽水产"
        : /蛋|豆腐|豆皮|腐竹|香干|奶/.test(i)
          ? "蛋奶豆制品"
          : /米$|面|粉|饭|饺/.test(i)
            ? "主食"
            : "果蔬及其他";
    return (
      <>
        <textarea
          placeholder="输入食材，用逗号或空格分隔"
          value={items}
          onChange={(e) => A(e.target.value)}
        />
        <button
          className="primary wide"
          onClick={() =>
            save({
              op: modal === "常备食材" ? "basics" : "stock",
              items: picked,
              id: "food",
            })
          }
        >
          保存 {picked.length} 种食材
        </button>
        {filters(
          ["全部", "肉禽水产", "蛋奶豆制品", "主食", "果蔬及其他"],
          group,
          J,
        )}
        <div className="wrap">
          {all
            .filter((i) => group === "全部" || type(i) === group)
            .map((i) => (
              <button
                key={i}
                className={picked.includes(i) ? "selected" : ""}
                onClick={() =>
                  A(
                    (picked.includes(i)
                      ? picked.filter((x) => x !== i)
                      : [...picked, i]
                    ).join("、"),
                  )
                }
              >
                {i}
              </button>
            ))}
        </div>
      </>
    );
  }
  function order(o: Order) {
    const lines = o.lines.map((l) => l.name + " × " + l.qty).join("、"),
      miss = missing(
        o.lines.flatMap((l) => l.items),
        stock,
      );
    const update = (status: number) => save({ op: "status", id: o.id, status });
    return (
      <div className="box orderSlip" key={o.id}>
        <div className="row">
          <strong>
            {o.date} · {o.meal}
          </strong>
          <b>{statuses[o.status]}</b>
        </div>
        {express && o.status < 4 && (
          <div className="progress">
            {statuses.slice(0, 4).map((text, i) => (
              <span key={text} className={i <= o.status ? "reached" : ""}>
                {text}
              </span>
            ))}
          </div>
        )}
        {mono ? (
          <p>{lines}</p>
        ) : (
          <div className="slipLines">
            {o.lines.map((l) => (
              <div className="row" key={l.id}>
                <span>{l.name}</span>
                <small>× {l.qty}</small>
              </div>
            ))}
          </div>
        )}
        {o.note && <p>留言 · {o.note}</p>}
        {o.status < 3 && !!miss.length && (
          <p className="warn">缺 {miss.join("、")}</p>
        )}
        <div className="wrap">
          <button
            onClick={() =>
              navigator.clipboard
                .writeText(
                  [
                    o.date,
                    o.meal,
                    lines,
                    o.note,
                    miss.length ? "需买 " + miss.join("、") : "",
                  ].join(" "),
                )
                .then(() => msg("已复制，可粘贴到微信"))
                .catch(() => msg("复制失败，请长按文字复制"))
            }
          >
            <Copy />
            复制
          </button>
          {o.status < 3 && (chef || !o.status) && (
            <button onClick={() => confirm("确定取消这份订单？") && update(4)}>
              取消订单
            </button>
          )}
          {!chef && !o.status && (
            <button
              onClick={() => {
                setBase(s.rev);
                I(o.id);
                K(Object.fromEntries(o.lines.map((l) => [l.id, l.qty])));
                N(o.note);
                L(o.meal);
                D(o.date);
                go(0);
                M("确认菜单");
              }}
            >
              修改订单
            </button>
          )}
          {chef && o.status < 3 && (
            <button className="primary" onClick={() => update(o.status + 1)}>
              {["接单", "开始制作", "完成订单"][o.status]}
            </button>
          )}
          {!chef && o.status > 0 && o.status < 3 && (
            <button
              disabled={!!editing}
              onClick={() => {
                L(o.meal);
                D(o.date);
                N("加菜");
                go(0);
              }}
            >
              再加菜
            </button>
          )}
        </div>
      </div>
    );
  }
  const shoppingList = shopping(s);
  function orders() {
    const rows = s.orders
      .filter((o) => o.status >= 3 === history)
      .sort(
        (a, b) =>
          (a.date.localeCompare(b.date) ||
            meals.indexOf(a.meal) - meals.indexOf(b.meal)) * (history ? -1 : 1),
      );
    return (
      <>
        <h1>{nav[2]}</h1>
        <button className="link" onClick={() => M("采购清单")}>
          <ShoppingBasket />
          采购清单 · {shoppingList.length} 种<ChevronRight />
        </button>
        {filters(["进行中", "历史订单"], history ? "历史订单" : "进行中", (v) =>
          H(v === "历史订单"),
        )}
        {rows.map(order)}
        {!rows.length && (
          <div className="emptyOrders">
            {mono ? <ClipboardList /> : artwork}
            <p>暂无{history ? "历史" : "进行中"}订单</p>
            <button className="primary" onClick={() => go(0)}>
              {chef ? "查看今日食材" : "去选菜"}
              <ArrowRight />
            </button>
          </div>
        )}
      </>
    );
  }
  function checkout() {
    const miss = missing(
      Object.keys(cart).flatMap(
        (id) => s.dishes.find((d) => d.id === id)?.items || [],
      ),
      stock,
    );
    return (
      <>
        <div className="row">
          <select
            aria-label="日期"
            value={date}
            onChange={(e) => D(e.target.value)}
          >
            {days.map((v, i) => (
              <option value={v} key={v}>
                {i < 2 ? ["今天 ", "明天 "][i] : ""}
                {v}
              </option>
            ))}
          </select>
          <select
            aria-label="餐次"
            value={meal}
            onChange={(e) => L(e.target.value)}
          >
            {meals.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
        {Object.keys(cart).map((id) => {
          const name = s.dishes.find((d) => d.id === id)?.name || "已下架";
          return (
            <article key={id}>
              {name}
              {step(id, name)}
            </article>
          );
        })}
        {miss.length > 0 && (
          <p className="warn">还需采购 {miss.join("、")}，仍可下单。</p>
        )}
        <textarea
          placeholder="给厨师留言，比如少放辣"
          maxLength={200}
          value={note}
          onChange={(e) => N(e.target.value)}
        />
        <button
          className="primary wide"
          disabled={!count || busy}
          onClick={() =>
            save(
              { op: "order", id: editing || uid(), cart, date, meal, note },
              () => {
                K(editing ? JSON.parse(localStorage.cart || "{}") : {});
                I("");
                N("");
                go(2);
              },
            )
          }
        >
          {editing ? "保存修改" : "确认下单"}
        </button>
        <button className="wide" onClick={() => M("")}>
          继续选菜
        </button>
        {editing && (
          <button
            onClick={() => {
              K(JSON.parse(localStorage.cart || "{}"));
              I("");
              N("");
              M("");
            }}
          >
            放弃修改
          </button>
        )}
      </>
    );
  }
  function panel(): ReactNode {
    switch (modal) {
      case "更新食材":
      case "常备食材":
        return stockForm();
      case "确认菜单":
        return checkout();
      case "切换主题":
        return (
          <div className="themeGrid">
            {themes.map((v, i) => (
              <button
                key={v}
                className="link themeOption"
                aria-label={v}
                onClick={() => {
                  T(v);
                  window.scrollTo(0, 0);
                  M("");
                }}
              >
                <span className={"sample sample" + i}>{mark(v)}</span>
                <span>
                  {v}
                  <small>{descriptions[i]}</small>
                </span>
                {theme === v && <Check />}
              </button>
            ))}
          </div>
        );
      case "采购清单":
        return (
          <>
            <p>汇总所有进行中订单，厨师可以把买到的食材加入冰箱。</p>
            {shoppingList.map((i) => (
              <article key={i}>
                {i}
                <button
                  disabled={!chef}
                  onClick={() =>
                    save(
                      { op: "stock", id: "food", items: [...s.stock, i] },
                      () => {},
                    )
                  }
                >
                  {chef ? "买到了" : "待采购"}
                  {chef && <Check />}
                </button>
              </article>
            ))}
            {!shoppingList.length && <b>暂时没有要买的食材</b>}
          </>
        );
      case "许愿池":
        return (
          <>
            {!chef && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  save({
                    op: "wish",
                    id: uid(),
                    name: String(f.get("name")),
                    note: String(f.get("note")),
                  });
                }}
              >
                <input
                  required
                  maxLength={32}
                  placeholder="想吃什么新菜？"
                  name="name"
                />
                <textarea
                  name="note"
                  maxLength={200}
                  placeholder="有什么特别要求？"
                />
                <button className="primary wide">提交心愿</button>
              </form>
            )}
            {!s.requests.length && <p>暂时没有心愿</p>}
            {s.requests.map((w) => (
              <div className="box" key={w.id}>
                <div className="row">
                  <strong>{w.name}</strong>
                  <b>{wishes[w.status]}</b>
                </div>
                <p>{w.note}</p>
                {chef && w.status !== 4 && (
                  <div className="wrap">
                    {[1, 2, 3]
                      .filter((i) => i !== w.status)
                      .map((i) => (
                        <button
                          key={i}
                          onClick={() =>
                            save(
                              { op: "respond", id: w.id, status: i },
                              () => {},
                            )
                          }
                        >
                          {["", "接受", "搁置", "拒绝"][i]}
                        </button>
                      ))}
                    <button
                      className="primary"
                      onClick={() => edit(undefined, w.id, w.name)}
                    >
                      加入菜谱
                    </button>
                  </div>
                )}
              </div>
            ))}
          </>
        );
      case "编辑菜谱":
      case "新增菜谱":
        return (
          <>
            <label>
              菜名
              <input
                maxLength={32}
                value={draft.name}
                onChange={(e) => F({ ...draft, name: e.target.value })}
              />
            </label>
            <label>
              食材
              <textarea
                value={items}
                placeholder="用逗号或空格分隔"
                onChange={(e) => A(e.target.value)}
              />
            </label>
            <small>猪肉会替换为牛肉，保留原菜名。</small>
            <label>
              分类
              <select
                value={draft.cat}
                onChange={(e) => F({ ...draft, cat: e.target.value })}
              >
                {cats.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <button
              className="primary wide"
              onClick={() =>
                save({ ...draft, op: "save", items: split(items), wish })
              }
            >
              保存菜谱
            </button>
            {modal === "编辑菜谱" && (
              <button
                className="wide"
                onClick={() =>
                  confirm("确定删除这道菜？") &&
                  save({ op: "remove", id: draft.id })
                }
              >
                <Trash2 />
                删除菜谱
              </button>
            )}
          </>
        );
      case "随机选菜":
        return (
          <>
            {filters(Object.keys(modes), mode, (v) => {
              G(v);
              R([]);
            })}
            <label className="row">
              允许缺少食材
              <input
                type="checkbox"
                checked={allow}
                onChange={() => {
                  U(!allow);
                  R([]);
                }}
              />
            </label>
            {result.map(dish)}
            <button
              className="primary wide"
              onClick={() => {
                const a = draw(
                  allow ? s.dishes : ready,
                  modes[mode as keyof typeof modes],
                );
                R(a);
                if (!a.length) msg("可选菜品不足，试试允许缺少食材");
              }}
            >
              <Dices />
              {result.length ? "再抽一次" : "开始选菜"}
            </button>
            {!!result.length && (
              <button
                className="wide"
                onClick={() => {
                  result.forEach((d) => change(d.id, 1));
                  M("确认菜单");
                }}
              >
                全部加入菜单
              </button>
            )}
          </>
        );
    }
  }
  return (
    <>
      {!role ? (
        <Welcome theme={theme} palette={palette} choose={choose} />
      ) : (
        <main className="app" data-page={page}>
          <div className="bar row">
            <b>{mark(theme)}养猪计划</b>
            <button
              onClick={() => {
                refresh();
                msg("正在刷新");
              }}
            >
              <RefreshCw size={15} />
              {remote ? "共享厨房" : "仅本机"}
            </button>
            {palette}
          </div>
          {topNav && navigation}
          {error && <p className="warn">{error}</p>}
          {page === 0 && chef ? (
            inventory()
          ) : page < 2 ? (
            menu()
          ) : page === 2 ? (
            orders()
          ) : (
            <>
              <header>
                <div>
                  <h1>{chef ? "厨师" : "顾客"}</h1>
                  <p>两个人的小厨房</p>
                </div>
                {artwork}
              </header>
              <button className="link" onClick={() => M("许愿池")}>
                <Sparkles />
                许愿池 · {s.requests.length}
                <ChevronRight />
              </button>
              {!chef && (
                <button
                  className="link"
                  onClick={() => {
                    go(1);
                    C("收藏");
                  }}
                >
                  <Heart />
                  我的收藏 · {s.fav.length}
                  <ChevronRight />
                </button>
              )}
              <button className="link" onClick={() => M("切换主题")}>
                <Palette />
                切换主题 · {theme}
                <ChevronRight />
              </button>
              <button
                className="link"
                onClick={() => {
                  if (editing) {
                    I("");
                    K(JSON.parse(localStorage.cart || "{}"));
                    N("");
                  }
                  choose("");
                }}
              >
                <ArrowLeftRight />
                切换角色
                <ChevronRight />
              </button>
              <p>
                {remote
                  ? "公开共享，任何人都能查看和修改。每 30 秒自动刷新。"
                  : "数据仅保存在当前浏览器，尚未开启跨设备同步。"}
                日期按多伦多时间计算。
              </p>
            </>
          )}
          <footer>
            {!chef && page < 2 && (count > 0 || editing || express) && (
              <button
                className="primary cart"
                disabled={!count && !editing}
                onClick={() => M("确认菜单")}
              >
                <ShoppingBasket />
                已选 {count} 份{" "}
                <span>
                  {editing ? "修改订单" : count ? "查看菜单" : "请选择菜品"}
                </span>
                <ArrowRight />
              </button>
            )}
            {!topNav && navigation}
          </footer>
        </main>
      )}
      {modal && (
        <div className="veil" onClick={() => M("")}>
          <section
            className="sheet"
            role="dialog"
            aria-label={modal}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="row sticky">
              <h2>{modal}</h2>
              <button aria-label="关闭" onClick={() => M("")}>
                <X />
              </button>
            </div>
            {panel()}
          </section>
        </div>
      )}
      {(message || busy) && (
        <div className="toast" role="status">
          {busy ? "正在保存…" : message}
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js");
