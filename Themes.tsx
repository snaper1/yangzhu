import {
  ArrowRight,
  ChefHat,
  Utensils,
  Heart,
  ShoppingBag,
  Leaf,
  ScanLine,
  ArrowUpRight,
} from "lucide-react";
import type { ReactNode } from "react";
import { today } from "./core.ts";
import { collection, Entry, findStyle } from "./Collection.tsx";
export const themes = [
  "甜美",
  "极简",
  "外卖",
  "日式",
  ...collection.map((x) => x.name),
];
export const descriptions = [
  "手账卡片 · 双列选菜",
  "黑白清单 · 顶部导航",
  "快捷点单 · 分栏菜单",
  "山水食堂 · 竖排品类",
  ...collection.map((x) => x.desc),
];
const stamp = today().slice(5).replace("-", " / ");
export function landscape() {
  return (
    <svg
      className="landscape"
      viewBox="0 0 420 250"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="fog" x2="0" y2="1">
          <stop stopColor="#92a99d" />
          <stop offset="1" stopColor="#f7f3e8" />
        </linearGradient>
        <pattern
          id="water"
          width="50"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 0h26M30 6h13" stroke="#879b8c" strokeWidth=".7" />
        </pattern>
        <g id="pine" fill="currentColor">
          <path d="M0 0l-2-44h3L2 0M0-54l-10 19 6-3-11 15 9-3-12 16 17-5 18 4-10-14 8 2-12-14 7 2Z" />
        </g>
      </defs>
      <circle cx="306" cy="78" r="39" fill="#ca5539" />
      <path
        fill="#efece1"
        d="M210 90q48-2 56-6 17-8 34 0 70 2 91 6M293 69q30-3 60-2 14-10 29 0h38v3"
      />
      <path
        fill="#d1d7c9"
        d="M0 107l49 1 14-7 31 13 41-15 27 10 67-39 12 1 18-10 19 19 46 32 34-21 10 1 52-28v128H0"
      />
      <path
        fill="url(#fog)"
        d="M0 110l59-12 62 32 40-16 22 2 21-5 32 14 30-10 24 4 67-33 17 1 46-25v125H0"
      />
      <path
        fill="#748f80"
        d="M0 84l36 10 27 17 57 16 55 23 50 9H0M420 110l-60 15-51 21-51 13h162"
      />
      <path fill="#e1e5d9" d="M0 157h420v90H0z" />
      <path fill="url(#water)" opacity=".55" d="M0 158h420v90H0z" />
      <path
        fill="#385e50"
        d="M0 113l58 29 71 10 55 18-45 2-139 20M420 120l-54 30-49 8-44 14 147 5"
      />
      <g color="#385e50">
        {[12, 27, 44, 64, 85, 96, 119, 136, 316, 328, 357, 378, 392, 406].map(
          (x, i) => (
            <use
              key={x}
              href="#pine"
              transform={
                "translate(" +
                x +
                " " +
                (x < 50 || x > 370 ? 148 : 162) +
                ") scale(" +
                (0.35 + ((i * 7) % 5) / 9) +
                ")"
              }
            />
          ),
        )}
      </g>
      <g transform="translate(250 188)" fill="#284b41">
        <path d="M-25 0h50l-8 5h-32zM-4-1v-23L-18-4h14M0-4h15L0-21" />
      </g>
      <path
        d="M0 183q70 1 102 13t80 12q-95 1-182 31M420 186q-81 12-114 36l-89 32h203"
        fill="#244e40"
      />
      <g color="#244e40">
        {[4, 29, 50, 73, 97, 333, 354, 374, 406].map((x, i) => (
          <use
            key={x}
            href="#pine"
            transform={
              "translate(" +
              x +
              " " +
              (x < 50 || x > 360 ? 202 : 215) +
              ") scale(" +
              (0.6 + ((i * 3) % 5) / 5) +
              ")"
            }
          />
        ))}
      </g>
      <path
        d="M167 54q8-1 12 5 2-7 11-9m2-10q7-1 10 3 3-5 8-6m-16 26q5-1 8 3 2-5 8-6"
        fill="none"
        stroke="#244e40"
        strokeWidth="1.6"
      />
    </svg>
  );
}
export function courier() {
  return (
    <svg className="courier" viewBox="0 0 276 212" aria-hidden>
      <g
        stroke="#201b1a"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="#fff9e7"
      >
        <path d="M15 126h27m-35 18h14m0 15h25m-13-72h37" />
        {[81, 218].map((x) => (
          <g key={x}>
            <circle cx={x} cy="175" r="28" fill="#211e1b" />
            <circle cx={x} cy="175" r="14" />
            <circle cx={x} cy="175" r="3" />
          </g>
        ))}
        <path
          fill="#ff582e"
          d="M40 174q-1-46 44-49l42 4 10 27h29l18-53-10-11 22-3 24 57q-20 4-34 33H47Z"
        />
        <path d="M191 92l23-7v23l-19-3zM71 132l5-13h61v13z" />
        <path fill="#ff592d" d="M34 76h54v56H34z" />
        <path d="M30 73h62v13H30z" />
        <path stroke="white" d="M49 109h23m-11-11v22" />
        <path fill="#26211e" d="M108 101l53 21-8 25 12 6-31 1 1-19-34-17" />
        <path d="M103 70q-22 23-12 45l38 6 10-22q22 14 43 0l-5-12-32 1-3-17z" />
        <path
          fill="#ffb9ae"
          d="M102 39q5-33 44-27t37 40q27 25-24 30-69-1-57-43z"
        />
        <path
          fill="#ff512d"
          d="M97 55q-7-46 43-50 29 0 41 23 20-2 22 8l-56 7-12 22-33 1z"
        />
        <path fill="#ffbaae" d="M108 54q-29-24-8-23 18 1 20 18" />
        <path d="M124 17l16-4" stroke="white" />
        <path d="M160 53v4M179 51v3" />
        <ellipse
          fill="#f78986"
          cx="181"
          cy="67"
          rx="15"
          ry="10"
          strokeWidth="3"
        />
        <path d="M177 66v2m8-3v2" strokeWidth="3" />
        <path d="M100 75l-32-15-14 5-12-17 56 14z" fill="#e84729" />
        <path fill="#ffb9ae" d="M166 94q2-15 16-7 11 12-6 18z" />
        <path fill="#ff592d" d="M190 158q31-38 63 0Z" />
      </g>
    </svg>
  );
}
export function mark(theme: string) {
  const Icon = findStyle(theme)?.icon;
  if (Icon) return <Icon />;
  return theme === "甜美" ? (
    <img src="./chef.svg" alt="" />
  ) : theme === "日式" ? (
    <Leaf />
  ) : theme === "外卖" ? (
    <ShoppingBag />
  ) : (
    <ScanLine />
  );
}
export function Welcome({
  theme,
  choose,
  palette,
}: {
  theme: string;
  choose: (v: string) => void;
  palette: ReactNode;
}) {
  const actions = (
    <div className="roles">
      {["顾客", "厨师"].map((role, i) => (
        <button
          key={role}
          aria-label={i ? "我是厨师" : "我来点菜"}
          className={i ? "choice" : "primary choice"}
          onClick={() => choose(role)}
        >
          {theme === "极简" ? (
            <small>0{i + 1}</small>
          ) : i ? (
            <ChefHat />
          ) : (
            <Utensils />
          )}
          {i ? "我是厨师" : "我来点菜"}
          {theme === "极简" ? <ArrowUpRight /> : <ArrowRight />}
        </button>
      ))}
    </div>
  );
  return (
    <main className="landing">
      <div className="topTheme">{palette}</div>
      {findStyle(theme) ? (
        <Entry theme={theme} actions={actions} />
      ) : theme === "甜美" ? (
        <section className="ticket">
          <div className="stitch">
            <div className="kicker">
              <span />
              两个人的小厨房
              <span />
            </div>
            <img src="./chef.svg" alt="小猪厨师端上热饭" />
            <h1>养猪计划</h1>
            <p>一日三餐，四季与你</p>
            <div className="divider">
              <Heart fill="currentColor" />
            </div>
            {actions}
          </div>
        </section>
      ) : theme === "极简" ? (
        <section className="monoStart">
          <div className="row">
            <ScanLine />
            两人餐桌 <span>{stamp}</span>
          </div>
          <h1>
            养猪
            <br />
            计划<span>.</span>
          </h1>
          <div className="plates">
            <div />
            <div />
          </div>
          {actions}
        </section>
      ) : theme === "外卖" ? (
        <section className="express">
          <div className="speed">双人专享 · 家庭厨房</div>
          <h1>养猪计划</h1>
          {courier()}
          <div className="counter">
            <h2>今天谁掌勺？</h2>
            {actions}
          </div>
        </section>
      ) : (
        <section className="zenStart">
          <div className="scrollTitle">
            <h1>养猪计划</h1>
            <p>一日三餐，四季与你</p>
            <b>食堂</b>
          </div>
          {landscape()}
          {actions}
        </section>
      )}
      <small>随时可以在「我的」里切换角色</small>
    </main>
  );
}
