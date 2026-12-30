import { initial, apply, type Action, type State } from "./core.ts";
const config = await fetch("./api.json", {
  cache: "no-store",
  signal: AbortSignal.timeout(6000),
})
  .then((r) => r.json())
  .then((v: string) => {
    localStorage.api = v;
    return v;
  })
  .catch(() => localStorage.api ?? null);
export const remote = config !== "";
const key = "kitchen-" + config;
export const read = (): State =>
  JSON.parse(localStorage.getItem(key) || "null") || initial();
export async function sync(rev: number, action?: Action) {
  let state = read();
  if (remote) {
    if (!config) throw Error("无法读取同步设置，请联网刷新");
    const r = await fetch(config + "/state", {
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
      ...(action
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ rev, action }),
          }
        : {}),
    });
    const result = await r.json();
    if (!r.ok)
      throw Error(
        typeof result === "string" ? result : "数据已变化，请刷新后重试",
      );
    state = result;
  } else if (action) {
    if (state.rev !== rev) throw Error("其他窗口已修改，请刷新");
    state = apply(state, action);
  }
  if (state.rev >= read().rev) localStorage.setItem(key, JSON.stringify(state));
  return read();
}
