import { apply, initial, type State } from "./core.ts";
type Env = { GITHUB_TOKEN: string; REPO: string; ORIGIN: string };
export default {
  async fetch(req: Request, env: Env) {
    env = {
      ...env,
      REPO: env.REPO || "snaper1/yangzhu",
      ORIGIN: env.ORIGIN || "https://snaper1.github.io",
    };
    const headers = {
      "Access-Control-Allow-Origin": env.ORIGIN,
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Cache-Control": "no-store",
    };
    const reply = (body: unknown, status = 200) =>
      Response.json(body, { status, headers });
    if (new URL(req.url).pathname != "/state") return reply({}, 404);
    if (req.method === "OPTIONS") return reply({});
    if (!["GET", "POST"].includes(req.method)) return reply({}, 405);
    if (
      req.method === "POST" &&
      (req.headers.get("origin") !== env.ORIGIN ||
        req.headers.get("content-type") !== "application/json")
    )
      return reply({}, 403);
    if (!env.GITHUB_TOKEN) return reply("尚未配置仓库令牌", 503);
    const file =
      "https://api.github.com/repos/" + env.REPO + "/contents/data/state.json";
    const auth = {
      "User-Agent": "yangzhu",
      Authorization: "Bearer " + env.GITHUB_TOKEN,
      Accept: "application/vnd.github+json",
    };
    try {
      const r = await fetch(file + "?ref=main", {
        headers: auth,
        cache: "no-store",
      });
      if (!r.ok && r.status !== 404) throw Error();
      const data = r.ok ? await r.json() : null;
      const state: State = data
        ? JSON.parse(
            new TextDecoder().decode(
              Uint8Array.from(atob(data.content), (x) => x.charCodeAt(0)),
            ),
          )
        : initial();
      if (req.method === "GET") return reply(state);
      const raw = await req.text();
      if (raw.length > 16000) return reply("请求过大", 413);
      let next: State;
      try {
        const { rev, action } = JSON.parse(raw);
        if (rev !== state.rev) return reply(state, 409);
        next = apply(state, action);
      } catch (e) {
        return reply(e instanceof Error ? e.message : "输入错误", 400);
      }
      const bytes = new TextEncoder().encode(JSON.stringify(next));
      if (bytes.length > 950000) return reply("请先归档历史数据", 413);
      let str = "";
      for (const b of bytes) str += String.fromCharCode(b);
      const put = await fetch(file, {
        method: "PUT",
        headers: auth,
        body: JSON.stringify({
          branch: "main",
          sha: data?.sha,
          message: "更新餐桌记录",
          content: btoa(str),
        }),
      });
      if (put.status === 409 || put.status === 422)
        return reply("保存冲突，请刷新后重试", 409);
      if (!put.ok) throw Error();
      return reply(next);
    } catch {
      return reply("同步失败，请检查仓库权限和网络", 502);
    }
  },
};
