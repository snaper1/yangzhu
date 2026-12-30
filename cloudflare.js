// dishes.ts
var groups = {
  牛肉: `辣椒炒肉 牛肉 青椒
土豆炖牛肉 牛肉 土豆
鱼香肉丝 牛里脊 木耳 胡萝卜 青椒
番茄牛腩 西红柿 牛腩
水煮牛肉 牛肉 豆芽 干辣椒 花椒 豆瓣酱
小炒黄牛肉 牛肉 小米辣 香菜
红烧肉 牛腩 冰糖 八角
糖醋排骨 牛肋排
葱爆牛肉 牛肉 大葱
杭椒牛柳 牛里脊 杭椒
黑椒牛柳 牛里脊 洋葱 黑胡椒
干煸牛肉丝 牛肉 芹菜 干辣椒
孜然牛肉 牛肉 洋葱 孜然
芹菜炒肉 牛肉 芹菜
京酱肉丝 牛里脊 甜面酱 大葱 豆皮
酱牛肉 牛腱子 八角 桂皮
萝卜焖牛腩 白萝卜 牛腩
回锅肉 牛肉 蒜苗 豆瓣酱
锅包肉 牛里脊 胡萝卜
蒜苔炒肉 牛肉 蒜苔`,
  鸡肉: `土豆炖鸡 鸡肉 土豆
宫保鸡丁 鸡肉 花生 干辣椒 花椒
可乐鸡翅 鸡翅 可乐
白切鸡 整鸡
辣子鸡 鸡腿肉 干辣椒 花椒
黄焖鸡 鸡腿肉 香菇 青椒
三杯鸡 鸡肉 米酒 九层塔
大盘鸡 鸡肉 土豆 青椒 干辣椒
香菇滑鸡 鸡肉 香菇
小鸡炖蘑菇 鸡肉 榛蘑 粉条
葱油鸡 鸡腿肉
口水鸡 鸡腿肉 花生 辣椒油 芝麻
盐焗鸡 整鸡 盐焗粉
板栗烧鸡 鸡肉 板栗
香煎鸡胸肉 鸡胸肉 黑胡椒
奥尔良烤翅 鸡翅 奥尔良腌料
豉油鸡 整鸡 冰糖
青椒鸡丁 鸡肉 青椒
椰子鸡 整鸡 椰子
台式盐酥鸡 鸡腿肉 九层塔 五香粉`,
  其他: `葱爆羊肉 羊肉 大葱
孜然羊肉 羊肉 孜然 洋葱
红焖羊肉 羊肉 胡萝卜 八角
手抓羊肉 羊排 花椒
烤羊肉串 羊肉 孜然 辣椒粉
白萝卜炖羊肉 白萝卜 羊肉
香煎羊排 羊排 孜然
羊肉抓饭 羊肉 大米 胡萝卜 洋葱
啤酒鸭 鸭肉 啤酒 青椒
姜母鸭 鸭肉 米酒
南京盐水鸭 鸭肉 花椒 八角
魔芋烧鸭 鸭肉 魔芋 豆瓣酱
酸萝卜老鸭煲 鸭肉 酸萝卜
樟茶鸭 鸭肉 茶叶 花椒
芋头焖鸭 鸭肉 芋头
拔丝地瓜 红薯
冰糖雪梨 梨 冰糖
红豆双皮奶 牛奶 鸡蛋 红豆
桂花糖藕 莲藕 糯米 桂花
酒酿圆子 酒酿 糯米粉`,
  海鲜: `清蒸鲈鱼 鲈鱼
酸菜鱼 鱼肉 酸菜 泡椒
水煮鱼 鱼肉 豆芽 干辣椒 花椒
剁椒鱼头 鱼头 剁椒
红烧带鱼 带鱼
糖醋鲤鱼 鲤鱼
松鼠鳜鱼 鳜鱼 番茄酱 松子
香煎黄花鱼 黄花鱼
西湖醋鱼 草鱼
油焖大虾 鲜虾 番茄酱
白灼虾 鲜虾
龙井虾仁 虾仁 龙井茶
腰果虾仁 虾仁 腰果 黄瓜
避风塘炒虾 鲜虾 面包糠 干辣椒
蒜蓉粉丝蒸虾 鲜虾 粉丝
蒜蓉扇贝 扇贝 粉丝
辣炒花甲 花甲 小米辣
香辣蟹 螃蟹 干辣椒 豆瓣酱
葱烧海参 海参 大葱
爆炒鱿鱼 鱿鱼 青椒 洋葱`,
  蔬菜: `蒜蓉上海青 上海青
酸辣土豆丝 土豆 干辣椒
地三鲜 茄子 土豆 青椒
干煸四季豆 四季豆 牛肉末 干辣椒
肉末茄子 茄子 牛肉末
手撕包菜 包菜 干辣椒
清炒时蔬 上海青
蚝油生菜 生菜 蚝油
蒜蓉西兰花 西兰花
干锅花菜 花菜 干辣椒
清炒菜心 菜心
醋溜白菜 大白菜
荷塘小炒 莲藕 荷兰豆 木耳 胡萝卜
松仁玉米 玉米 松子 胡萝卜
清炒莴笋 莴笋
虎皮青椒 青椒
油焖春笋 春笋
香菇油菜 香菇 上海青
清炒空心菜 空心菜
红烧冬瓜 冬瓜`,
  蛋类: `西红柿炒鸡蛋 西红柿 鸡蛋
蒸水蛋 鸡蛋
青椒炒蛋 青椒 鸡蛋
韭菜炒蛋 韭菜 鸡蛋
虾仁滑蛋 虾仁 鸡蛋
苦瓜炒蛋 苦瓜 鸡蛋
木须肉 鸡蛋 牛肉 木耳 黄瓜
香椿炒蛋 香椿 鸡蛋
黄瓜炒鸡蛋 黄瓜 鸡蛋
葱花煎蛋 鸡蛋
赛螃蟹 鸡蛋 咸蛋黄
茶叶蛋 鸡蛋 茶叶 八角
丝瓜炒蛋 丝瓜 鸡蛋
秋葵蒸蛋 秋葵 鸡蛋
菠菜炒蛋 菠菜 鸡蛋
洋葱炒蛋 洋葱 鸡蛋
金钱蛋 鸡蛋 青椒 豆豉
蛤蜊蒸蛋 花甲 鸡蛋
肉末蒸蛋 牛肉末 鸡蛋
鸡蛋抱豆腐 鸡蛋 豆腐`,
  豆制品: `麻婆豆腐 豆腐 牛肉末 豆瓣酱 花椒
家常豆腐 豆腐 青椒 木耳
红烧豆腐 豆腐
肉末豆腐 牛肉末 豆腐
蟹黄豆腐 咸蛋黄 豆腐
客家酿豆腐 豆腐 牛肉末 香菇
锅塌豆腐 豆腐 鸡蛋
番茄豆腐 西红柿 豆腐
白菜炖冻豆腐 大白菜 冻豆腐
香煎豆腐 豆腐
鱼香豆腐 豆腐 木耳 胡萝卜 豆瓣酱
虾仁豆腐 虾仁 豆腐
尖椒干豆腐 豆皮 青椒
芹菜炒香干 芹菜 香干
香干炒肉 香干 牛肉 青椒
腐竹烧香菇 腐竹 香菇
青椒炒腐竹 青椒 腐竹
油豆腐烧白菜 油豆腐 大白菜
韭菜炒豆干 韭菜 香干
豆腐泡焖牛腩 油豆腐 牛腩`,
  汤类: `番茄蛋花汤 西红柿 鸡蛋
紫菜蛋花汤 紫菜 鸡蛋
酸辣汤 豆腐 木耳 鸡蛋 香菇
西湖牛肉羹 牛肉末 鸡蛋 香菜
冬瓜丸子汤 冬瓜 牛肉末
玉米排骨汤 玉米 牛肋排
莲藕排骨汤 莲藕 牛肋排
鲫鱼豆腐汤 鲫鱼 豆腐
海带豆腐汤 海带 豆腐
丝瓜蛋汤 丝瓜 鸡蛋
山药鸡汤 山药 鸡肉
香菇炖鸡汤 香菇 鸡肉
清炖羊肉汤 羊肉 白萝卜 香菜
萝卜牛肉汤 白萝卜 牛肉
菠菜蛋汤 菠菜 鸡蛋
菌菇汤 香菇 金针菇 平菇
罗宋汤 牛肉 西红柿 土豆 包菜 胡萝卜
银耳莲子羹 银耳 莲子 冰糖
绿豆汤 绿豆
红豆沙 红豆 冰糖`,
  主食: `土豆鸡蛋饼 土豆 鸡蛋 面粉
蛋炒饭 米饭 鸡蛋
扬州炒饭 米饭 鸡蛋 虾仁 青豆 胡萝卜
牛肉炒饭 牛肉 米饭 鸡蛋
腊味煲仔饭 大米 牛肉肠 上海青
番茄鸡蛋面 西红柿 鸡蛋 面条
葱油拌面 面条
武汉热干面 碱水面 芝麻酱 萝卜干
担担面 面条 牛肉末 芽菜 辣椒油
炸酱面 面条 牛肉末 甜面酱 黄瓜
兰州牛肉面 面条 牛肉 白萝卜 香菜
干炒牛河 河粉 牛肉 豆芽
桂林米粉 米粉 牛肉 酸豆角 花生
韭菜鸡蛋饺子 韭菜 鸡蛋 饺子皮
牛肉馅饼 牛肉末 面粉 大葱
葱油饼 面粉
小米粥 小米
皮蛋瘦肉粥 皮蛋 牛肉 大米
南瓜粥 南瓜 大米
扬州炒面 面条 鸡蛋 虾仁 上海青`,
  凉菜: `拍黄瓜 黄瓜
凉拌木耳 木耳 香菜 小米辣
皮蛋豆腐 皮蛋 豆腐
凉拌海带丝 海带 辣椒油
凉拌腐竹 腐竹 黄瓜
凉拌三丝 胡萝卜 黄瓜 粉丝
糖拌西红柿 西红柿
老醋花生 花生 洋葱
凉拌藕片 莲藕
夫妻肺片 牛肉 牛肚 辣椒油 花生
凉拌牛肉 牛肉 香菜 小米辣
手撕鸡 鸡肉 黄瓜 芝麻
棒棒鸡 鸡肉 芝麻酱 辣椒油
蒜泥白肉 牛腱子 黄瓜 辣椒油
凉拌菠菜 菠菜 花生
姜汁豇豆 豇豆
凉拌金针菇 金针菇 黄瓜
小葱拌豆腐 豆腐
川北凉粉 豌豆淀粉 辣椒油
蓑衣黄瓜 黄瓜 干辣椒`
};
var seed = Object.entries(groups).flatMap(
  ([cat, lines]) => lines.split("\n").map((line) => {
    const [name, ...items] = line.split(" ");
    return { id: "菜-" + name, name, items, cat };
  })
);

// core.ts
var meals = ["早餐", "午餐", "晚餐", "夜宵"];
function today(offset = 0, now = /* @__PURE__ */ new Date()) {
  const date = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Toronto"
  }).format(now);
  return new Date(Date.parse(date) + offset * 864e5).toISOString().slice(0, 10);
}
var aliases = new Map(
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
    腊肠: "牛肉肠"
  })
);
var norm = (s) => aliases.get(s.trim()) || s.trim();
var subs = new Map(
  Object.entries({
    鸡肉: ["鸡腿肉", "鸡胸肉", "整鸡"],
    牛肉: ["牛腩", "牛腱子", "牛里脊", "牛肉片"],
    虾: ["鲜虾", "冻虾", "虾仁"],
    辣椒: ["青椒", "红椒", "螺丝椒"],
    青椒: ["螺丝椒", "杭椒"],
    鱼肉: ["巴沙鱼", "龙利鱼", "黑鱼", "草鱼", "鲈鱼"],
    豆腐: ["嫩豆腐", "老豆腐"]
  })
);
var unique = (a) => [...new Set(a)];
var split = (s) => unique(
  s.split(/[、，,；;\s]+/).filter(Boolean).map(norm)
);
var initial = () => ({
  dishes: seed,
  stock: split(
    "鸡胸肉 上海青 鸡蛋 土豆 青椒 西红柿 牛肉 豆腐 干辣椒 米饭 紫菜 黄瓜"
  ),
  basics: split("食用油 盐 糖 生抽 老抽 醋 料酒 淀粉 葱 姜 蒜 胡椒粉 香油"),
  fav: [],
  orders: [],
  requests: [],
  rev: 0
});
function check(ok, msg = "请检查输入内容") {
  if (!ok) throw Error(msg);
}
function str(s, n = 32, empty = false) {
  check(typeof s === "string" && s.length <= n && (empty || s.trim()));
  return s.trim();
}
function foods(arr, max = 300) {
  check(Array.isArray(arr) && arr.length <= max);
  return unique(
    arr.map((i) => {
      const s = norm(str(i, 20));
      check(
        !/猪|五花|肥肠|^排骨|^肉馅|^肉片|^腊味|^火腿肉|培根(?!肉)$|^火腿肠$|腊肉|^香肠$|^里脊$|^肉$|^火腿片$/.test(
          s
        ) || s === "牛肉培根",
        "请明确使用牛肉、鸡肉等非猪肉食材"
      );
      return s;
    })
  );
}
function apply(prev, a) {
  const s = structuredClone(prev), id = str(a.id, 80), d = s.dishes.find((d2) => d2.id === id), o = s.orders.find((o2) => o2.id === id), w = s.requests.find((w2) => w2.id === id);
  check(/^[\w\u4e00-\u9fff-]+$/.test(id) && !(id in Object.prototype));
  switch (a.op) {
    case "save": {
      const dish = {
        id,
        name: str(a.name),
        items: foods(a.items, 24),
        cat: str(a.cat, 10)
      };
      check(dish.items.length, "请填写食材");
      check(
        !s.dishes.some((x) => x.name === dish.name && x.id !== id),
        "已有同名菜品"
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
      s.fav = s.fav.includes(id) ? s.fav.filter((x) => x !== id) : [...s.fav, id];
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
        status: 0
      });
      break;
    case "respond":
      check(w && w.status !== 4 && [1, 2, 3].includes(a.status));
      w.status = a.status;
      break;
    case "order": {
      check(!o || o.status === 0, "已接单，无法修改");
      check(
        meals.includes(a.meal) && Array.from({ length: 8 }, (_, i) => today(i)).includes(a.date),
        "请选择今天至七天内的餐次"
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
        status: 0
      };
      if (o) Object.assign(o, order);
      else s.orders.unshift(order);
      break;
    }
    case "status":
      check(
        o && o.status < 3 && (a.status === 4 || a.status === o.status + 1),
        "订单状态已变化"
      );
      o.status = a.status;
      break;
    default:
      throw Error("不支持的操作");
  }
  s.rev++;
  return s;
}

// worker.ts
var worker_default = {
  async fetch(req, env) {
    env = {
      ...env,
      REPO: env.REPO || "snaper1/yangzhu",
      ORIGIN: env.ORIGIN || "https://snaper1.github.io"
    };
    const headers = {
      "Access-Control-Allow-Origin": env.ORIGIN,
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Cache-Control": "no-store"
    };
    const reply = (body, status = 200) => Response.json(body, { status, headers });
    if (new URL(req.url).pathname != "/state") return reply({}, 404);
    if (req.method === "OPTIONS") return reply({});
    if (!["GET", "POST"].includes(req.method)) return reply({}, 405);
    if (req.method === "POST" && (req.headers.get("origin") !== env.ORIGIN || req.headers.get("content-type") !== "application/json"))
      return reply({}, 403);
    if (!env.GITHUB_TOKEN) return reply("尚未配置仓库令牌", 503);
    const file = "https://api.github.com/repos/" + env.REPO + "/contents/data/state.json";
    const auth = {
      "User-Agent": "yangzhu",
      Authorization: "Bearer " + env.GITHUB_TOKEN,
      Accept: "application/vnd.github+json"
    };
    try {
      const r = await fetch(file + "?ref=main", {
        headers: auth,
        cache: "no-store"
      });
      if (!r.ok && r.status !== 404) throw Error();
      const data = r.ok ? await r.json() : null;
      const state = data ? JSON.parse(
        new TextDecoder().decode(
          Uint8Array.from(atob(data.content), (x) => x.charCodeAt(0))
        )
      ) : initial();
      if (req.method === "GET") return reply(state);
      const raw = await req.text();
      if (raw.length > 16e3) return reply("请求过大", 413);
      let next;
      try {
        const { rev, action } = JSON.parse(raw);
        if (rev !== state.rev) return reply(state, 409);
        next = apply(state, action);
      } catch (e) {
        return reply(e instanceof Error ? e.message : "输入错误", 400);
      }
      const bytes = new TextEncoder().encode(JSON.stringify(next));
      if (bytes.length > 95e4) return reply("请先归档历史数据", 413);
      let str2 = "";
      for (const b of bytes) str2 += String.fromCharCode(b);
      const put = await fetch(file, {
        method: "PUT",
        headers: auth,
        body: JSON.stringify({
          branch: "main",
          sha: data?.sha,
          message: "更新餐桌记录",
          content: btoa(str2)
        })
      });
      if (put.status === 409 || put.status === 422)
        return reply("保存冲突，请刷新后重试", 409);
      if (!put.ok) throw Error();
      return reply(next);
    } catch {
      return reply("同步失败，请检查仓库权限和网络", 502);
    }
  }
};
export {
  worker_default as default
};
