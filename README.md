# 养猪计划

两个人的中餐点菜本。打开 [网页](https://snaper1.github.io/yangzhu/) 选择角色，在「我的」里换角色或主题。日期按多伦多时间计算。手机浏览器可从分享菜单添加到主屏幕。

## 使用

1. 厨师打开「今日食材 → 更新食材」替换初始示例库存。每天自动沿用上一次的食材，不扣减数量。可以另设常备食材。搜索支持番茄和西红柿等同义词，鸡胸肉可以做需要鸡肉的菜，不能当作鸡翅。映射定义在 core.ts。
2. 顾客挑选菜品，检查缺料清单，选择今天至未来七天的日期与餐次。允许一餐分多次下单，接单后加菜会另建订单。随机搭配按肉禽水产、无肉、汤类区分，素菜可含蛋奶。
3. 厨师在「厨房订单」接单、开始制作、完成订单。采购清单合并所有未完成订单的缺料，点「买到了」直接加入冰箱。对方需要打开网页接收更新，前台每 30 秒刷新一次，也可点顶部刷新按钮或复制订单到微信。
4. 顾客可在「我的 → 许愿池」申请新菜。厨师可直接补充食材并加入菜谱。初始 200 道中餐不含猪肉，常见猪肉食材自动转为牛肉，其他自定义名称和加工食品成分需要自行确认。

## 开启双机共享

网页顶部「仅本机」表示数据只保存在当前浏览器。开启共享后会使用一份独立的初始菜单，本机试用记录不会自动上传。角色、主题和购物车仍保存在各自手机上。

1. 在 GitHub [创建细粒度令牌](https://github.com/settings/personal-access-tokens/new)，仅选 snaper1/yangzhu，授予 Contents 读写权限。记录过期时间。不要把令牌放进仓库、前端或聊天。
2. 在 [Cloudflare](https://dash.cloudflare.com/) 免费计划的 Workers & Pages 创建 Hello World Worker，取名 yangzhu。打开 Edit code，将整个 [cloudflare.js](./cloudflare.js) 替换进去并部署。进入 Settings → Variables and Secrets，将 GITHUB_TOKEN 添加为 Secret 并重新部署。脚本默认使用本项目仓库与 Pages 来源，其他项目请设置 REPO 与 ORIGIN。
3. 打开 Worker 地址后加 /state，应该能看到菜谱 JSON。把 [docs/api.json](./docs/api.json) 的内容换成带英文双引号的 Worker 根地址，例如 `"https://yangzhu.example.workers.dev"`，末尾不带斜线。提交到 main。
4. 在 Settings → Pages 选择 Deploy from a branch，main 和 /docs，保存。等待 Actions 中的 Pages 部署成功。两台手机刷新后均应显示「共享厨房」。顾客提交订单，厨师刷新检查并接单，再到顾客端确认状态。

也可以在本地执行 `npx wrangler deploy` 和 `npx wrangler secret put GITHUB_TOKEN` 代替第 2 步。仅在免费额度内使用，仓库和 Worker 都是公开的。

## 数据与风险

无登录，任何能访问接口的人都能查看和修改业务记录，角色只控制界面。不要填写隐私信息。Worker 只对 main 分支的 data/state.json 做规定的操作，首次写入时自动创建。请求携带版本号，写入再校验 GitHub 文件 SHA，冲突时刷新核对后重试。网络异常时显示缓存，离线不能提交共享修改。令牌过期请更新 Worker Secret。

单文件达到约 950 KB 前请备份、归档历史订单。恢复时暂停写入，在 GitHub 的 data/state.json 历史中选取旧版本，将 rev 调为大于当前版本的整数再提交，刷新两台设备。公开提交历史仍会保留。

## 本地开发

使用 Node.js 24，执行 `npm ci`、`npm run dev`。执行 `npm test` 检查数据、业务规则与模拟 GitHub 的并发写入。执行 `npm run publish:build` 做类型检查、生产构建，更新 docs 与 cloudflare.js，保留 docs/api.json。运行 `npx vite preview` 后另开终端执行 `npm run smoke`，通过 CHROME 指定 Chromium 可执行文件。推送 main 更新 Pages，变更 Worker 后须重新部署。

## 界面主题

在入口页右上角或「我的 → 切换主题」选择风格。九套界面共用同一份菜谱、订单和购物车，偏好按浏览器保存。甜美、极简、外卖、日式保留原有设计。其余五套参考 [VoltAgent / Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) 的设计分析，针对中文点菜操作重新绘制图形和编排页面。

| 主题 | 设计参考 | 主要操作 |
| --- | --- | --- |
| 茶楼 | [Starbucks](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/starbucks/DESIGN.md) | 竹笼茶盏、茶楼菜单，一键抽一道食材齐全的菜 |
| 拼贴 | [Figma](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/figma/DESIGN.md) | 几何剪纸和大小交错的彩色菜品卡片 |
| 食报 | [WIRED](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/wired/DESIGN.md) | 报纸式题头、编号菜目、顶部固定导航 |
| 饭票 | [Todoist](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/todoist/DESIGN.md) | 复古点菜单，勾选加菜，再点取消该菜全部份数 |
| Apple | [Apple](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md) | 瓷白餐具、顶部导航、分段筛选与蓝色按钮 |
