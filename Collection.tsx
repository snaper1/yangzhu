import { Tea, Noodles, Porcelain } from "./KitchenArt.tsx";
import {
  CupSoda,
  Shapes,
  Newspaper,
  Ticket,
  UtensilsCrossed,
  Shuffle,
  Heart,
  Check,
  ChevronDown,
  ListFilter,
} from "lucide-react";
import type { ReactNode } from "react";
import { today } from "./core.ts";

export const collection = [
  {
    name: "茶楼",
    icon: CupSoda,
    desc: "翡翠竹笼 · 茶楼点心",
    title: "今日茶楼",
  },
  {
    name: "拼贴",
    icon: Shapes,
    desc: "几何剪纸 · 彩色画板",
    title: "开饭啦！",
  },
  {
    name: "食报",
    icon: Newspaper,
    desc: "报刊排版 · 分栏选菜",
    title: "今日食报",
  },
  {
    name: "饭票",
    icon: Ticket,
    desc: "复古饭票 · 勾选菜单",
    title: "今天吃点啥？",
  },
  {
    name: "Apple",
    icon: UtensilsCrossed,
    desc: "瓷白餐具 · 分段选菜",
    title: "今日菜单",
  },
];
export const findStyle = (theme: string) =>
  collection.find((x) => x.name === theme);
function Dumplings() {
  return (
    <svg viewBox="0 0 320 172" className="dumplings" aria-hidden>
      <defs>
        <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 4L4 0" stroke="black" strokeWidth=".8" />
        </pattern>
        <g
          id="bun"
          stroke="black"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="white"
        >
          <path d="M0 44Q-1 26 19 18L29 11 38 10 46 4 55 8 61 6 69 14 80 18Q95 19 103 44Q92 61 48 61T0 44Z" />
          <path
            d="M1 44Q17 52 36 51Q81 54 102 43Q92 61 46 61Q9 60 1 44"
            fill="url(#hatch)"
          />
          <path
            d="M8 46Q9 32 23 20L31 14Q20 32 20 38M27 42Q31 23 40 11Q40 32 34 40M41 43L47 10 51 32M56 42L55 11Q66 28 65 40M66 15Q82 28 81 44M77 20Q90 28 94 42"
            strokeWidth="1.4"
            fill="none"
          />
        </g>
      </defs>
      <g stroke="#111" strokeWidth="2">
        <ellipse cx="160" cy="113" rx="145" ry="53" fill="url(#hatch)" />
        <ellipse cx="160" cy="101" rx="151" ry="51" fill="white" />
        <ellipse cx="160" cy="101" rx="144" ry="45" fill="none" />
        <ellipse cx="160" cy="100" rx="126" ry="37" fill="url(#hatch)" />
      </g>
      <use href="#bun" x="97" y="19" />
      <use href="#bun" x="44" y="59" />
      <use href="#bun" x="168" y="48" />
      <use href="#bun" x="116" y="77" />
      <path d="M180 73L318 6M190 82L323 24" stroke="black" strokeWidth="6" />
      <path d="M180 72L318 5M190 81L323 23" stroke="white" />
    </svg>
  );
}
function Collage() {
  return (
    <svg viewBox="0 0 320 170" className="paperCuts" aria-hidden>
      <path fill="#c5b0f4" d="M0 158V72L54 16l47 45 19 97z" />
      <g transform="rotate(-15 74 90)">
        <path
          fill="#ff4d30"
          d="M76 49C25 23 1 102 38 139Q67 164 105 139C144 110 131 27 76 49Z"
        />
        <path
          fill="#146038"
          d="M71 50L49 25 76 39 87 13 87 43 117 40 87 55 100 75 76 61 50 70Z"
        />
      </g>
      <g fill="#136339" transform="rotate(21 232 87)">
        <rect x="208" y="4" width="53" height="143" rx="27" />
        <rect x="253" y="25" width="45" height="128" rx="24" />
        <rect x="171" y="31" width="46" height="108" rx="23" />
        <path
          d="M231 35V147M273 53L254 138M194 63L215 136"
          stroke="#dceeb1"
          strokeWidth="5"
        />
      </g>
      <g transform="rotate(8 164 102)">
        <path
          d="M93 78Q95 39 135 51Q151 7 185 41Q237 31 230 79Q279 110 229 138Q211 182 173 155Q133 177 110 144Q57 143 84 105Q67 88 93 78"
          fill="white"
        />
        <circle cx="163" cy="100" r="42" fill="#ffbc05" />
        <path
          d="M148 89v9m27-9v9m-23 10q10 13 22-1"
          fill="none"
          stroke="black"
          strokeLinecap="round"
          strokeWidth="5"
        />
      </g>
      <path
        d="M15 12l7 14 16 6-15 5-5 15-6-13-12-4 12-8zM291 96l6 20 21 6-19 8-7 23-8-22-18-5 18-9Z"
        fill="#111"
      />
    </svg>
  );
}
export function Art({ theme }: { theme: string }) {
  switch (theme) {
    case "拼贴":
      return <Collage />;
    case "食报":
      return <Dumplings />;
    case "茶楼":
      return <Tea />;
    case "饭票":
      return <Noodles />;
    default:
      return <Porcelain />;
  }
}
export function Entry({
  theme,
  actions,
}: {
  theme: string;
  actions: ReactNode;
}) {
  const date = today().replaceAll("-", " · ");
  return (
    <section className="newEntry">
      {theme === "食报" ? (
        <>
          <div className="dateline">
            <span>家庭食报</span>
            {date}
            <span>双人版</span>
          </div>
          <h1>养猪计划</h1>
          <p>今日头条　｜　两个人，一桌好菜</p>
          <Art theme={theme} />
        </>
      ) : theme === "茶楼" ? (
        <div className="teaHouse">
          <div className="teaSign">一盅两件</div>
          <h1>养猪计划</h1>
          <Art theme={theme} />
          <p>茶已沏好，等你入座。</p>
        </div>
      ) : theme === "饭票" ? (
        <>
          <div className="stub">
            <span>双人饭票</span>
            <span>{date}</span>
          </div>
          <Art theme={theme} />
          <h1>养猪计划</h1>
          <p>两人一桌，趁热开吃！</p>
        </>
      ) : theme === "拼贴" ? (
        <>
          <div className="cutTitle">
            <span>两人份</span>
            <h1>养猪计划</h1>
          </div>
          <Art theme={theme} />
        </>
      ) : (
        <>
          <h1>养猪计划</h1>
          <p>两个人的餐桌。</p>
          <Art theme={theme} />
        </>
      )}
      {actions}
    </section>
  );
}
export function FilterBar({
  theme,
  options,
  cat,
  choose,
  ready,
  total,
  chef,
  random,
}: {
  theme: string;
  options: string[];
  cat: string;
  choose: (v: string) => void;
  ready: number;
  total: number;
  chef: boolean;
  random: () => void;
}) {
  const categories = options.filter(
    (v) => v !== "食材齐全" && (theme === "饭票" || v !== "收藏"),
  );
  const dropdown = (
    <label className="pickCategory">
      <ListFilter />
      <span>{categories.includes(cat) && cat !== "全部" ? cat : "分类"}</span>
      <ChevronDown />
      <select
        aria-label="菜品分类"
        value={categories.includes(cat) ? cat : "全部"}
        onChange={(e) => choose(e.target.value)}
      >
        {categories.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
  const quick = (v: string, child: ReactNode) => (
    <button
      key={v}
      aria-pressed={cat === v}
      onClick={() => choose(cat === v ? "全部" : v)}
    >
      {child}
    </button>
  );
  if (theme === "Apple")
    return (
      <div className="appleTools">
        <div>
          {quick("全部", "全部")}
          {quick("食材齐全", "可做")}
          {!chef && quick("收藏", "收藏")}
        </div>
        {dropdown}
      </div>
    );
  if (theme === "饭票")
    return (
      <div className="stubTools">
        {quick(
          "全部",
          <>
            全部菜品<strong>{total}</strong>
          </>,
        )}
        {quick(
          "食材齐全",
          <>
            可直接做<strong>{ready}</strong>
          </>,
        )}
        {dropdown}
      </div>
    );
  if (theme === "茶楼")
    return (
      <div className="teaTools">
        {dropdown}
        {quick(
          "食材齐全",
          <>
            <Check />
            可做
          </>,
        )}
        {!chef &&
          quick(
            "收藏",
            <>
              <Heart />
              收藏
            </>,
          )}
        {!chef && (
          <button aria-label="随机抽一道现有食材能做的菜" onClick={random}>
            <Shuffle />
          </button>
        )}
      </div>
    );
  return <div className="indexTabs">{options.map((v) => quick(v, v))}</div>;
}
