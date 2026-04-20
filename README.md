# 草木有染 · 非遗草木染文化平台

> 多页 React 网页平台，集成 Coze 智能体浮窗，为"非遗赋能·逐梦鹏城"项目展示草木染文化、作品画廊与公益故事。

---

## ✨ 项目特点

- 🎨 **原创非遗主题视觉**：植物绿 / 大地棕 / 靛蓝 / 茜红，宋体中文，规避通用 AI 审美
- 🤖 **集成 Coze Chat SDK 浮窗**：任何页面都可唤起你已搭好的"草木染文化助手"
- 📄 **5 大页面**：首页 / 文化展示 / 作品画廊 / 公益项目 / 关于我们
- 🖼️ **画廊支持分类筛选 + 点击灯箱**：12 件占位作品，便于替换为真实作品
- 📱 **响应式设计**：桌面 / 平板 / 手机全适配
- 🚀 **双部署支持**：EdgeOne Pages（静态托管）+ CloudBase（可扩展后端代理）

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- npm / pnpm / yarn 任选

### 本地启动

```bash
# 1. 安装依赖
npm install

# 2. 复制环境变量示例文件
cp .env.local.example .env.local

# 3. 编辑 .env.local，填入你的 Coze Bot ID 和 PAT Token
#    VITE_COZE_BOT_ID=你的BotID
#    VITE_COZE_TOKEN=你的PAT令牌

# 4. 启动开发服务
npm run dev

# 默认访问 http://localhost:5173
```

> 💡 **未配置 Coze 也能预览**：如果暂时没有填 Token，网页仍可正常浏览，只是右下角浮窗不会启动，并在浏览器控制台提示。

### 构建生产版本

```bash
npm run build       # 产物输出到 dist/
npm run preview     # 本地预览 dist
```

---

## 🔑 Coze Bot ID 与 Token 获取步骤

### 获取 Bot ID

1. 登录 [coze.cn](https://www.coze.cn)
2. 打开你已经搭建好的"非遗草木染文化助手"Bot
3. 浏览器地址栏 URL 形如：`https://www.coze.cn/space/xxx/bot/7xxxxxxxxxxxxx`
4. 末尾那串 `7xxxxxxxxxxxxx` 就是你的 Bot ID

### 获取 PAT（个人访问令牌）

1. 登录 [coze.cn](https://www.coze.cn) 后，点击**右上角头像** → **个人设置** → **API 令牌**
2. 点击**"添加新令牌"**
3. 填写令牌名称（例如"caomuran-web-dev"）
4. **权限选择**：勾选 `Bot` 权限（读/写均可，本项目只需要 Chat 能力）
5. **指定 Bot**：建议限定为你的"草木染文化助手"Bot，降低安全风险
6. **过期时间**：推荐 30 天 / 90 天，到期后更新即可
7. 点击确认，**立即复制**生成的 Token 到 `.env.local` 文件（令牌只显示一次，关闭窗口后无法再次查看）

### 发布 Bot（很重要！）

Chat SDK 调用需要 Bot 已发布到"API"渠道：

1. 在 Bot 编辑页右上角点击**"发布"**
2. 渠道选择**"API"**
3. 等待审核通过后，Bot 才能通过 SDK 调用

---

## 🔐 安全说明（重要）

本项目当前使用 `VITE_COZE_TOKEN` 环境变量直接在前端调用 Coze SDK，属于**开发/Demo 模式**。

⚠️ **生产环境风险**：

- Vite 以 `VITE_` 开头的变量会被打包进前端 JS，用户能在浏览器 F12 中看到你的 Token
- 拿到 Token 的人可以直接调用你的 Bot，消耗你的额度
- 因此**不要把生产 Token 直接放在 `.env.local` 打包上线**

✅ **生产环境推荐方案**：

1. **CloudBase 云函数代理**（推荐）：
   - 在 CloudBase 部署一个云函数 `cozeProxy`
   - 云函数使用环境变量存储真实 Token
   - 前端通过云函数调用 Coze API，不直接持有 Token
   - 本项目预留了该方案的扩展接口，可查看 `cloudbaserc.json`

2. **短期 JWT**：
   - 后端签发短期有效（例如 15 分钟）的 JWT，避免长期 Token 泄露
   - Coze Chat SDK 支持 `onRefreshToken` 回调，可定期刷新

3. **Bot 限流**：
   - 在 Coze 平台为该 Bot 设置每日调用上限，防止滥用

如需我帮你搭建 CloudBase 云函数代理版本，告诉我即可。

---

## 📁 项目结构

```
caomuran-web/
├── public/
│   └── favicon.svg                  # 品牌图标
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Navbar.jsx           # 顶部导航（含移动端折叠菜单）
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.jsx           # 底部信息
│   │   │   └── Footer.css
│   │   └── CozeChat/
│   │       └── CozeChatWidget.jsx   # Coze Chat SDK 浮窗集成
│   ├── pages/
│   │   ├── Home.jsx / Home.css       # 首页（Hero + 特性 + 统计 + AI CTA）
│   │   ├── Culture.jsx / Culture.css # 文化展示（时间线 + 染材 + 工艺）
│   │   ├── Gallery.jsx / Gallery.css # 作品画廊（筛选 + 灯箱）
│   │   ├── Project.jsx / Project.css # 公益项目（故事 + 阶段 + 价值）
│   │   └── About.jsx / About.css     # 关于我们（联系 + 合作 + FAQ）
│   ├── data/
│   │   ├── cultureContent.js         # 文化数据（时间线/染材/工艺）
│   │   ├── galleryItems.js           # 画廊作品数据
│   │   └── projectContent.js         # 公益项目数据
│   ├── styles/
│   │   └── index.css                 # 全局变量 + 通用样式
│   ├── App.jsx                       # 根组件（路由 + 布局）
│   └── main.jsx                      # 入口
├── index.html                        # HTML 模板（引入 Coze SDK CDN）
├── vite.config.js
├── package.json
├── .env.local.example                # 环境变量示例（提交到仓库）
├── .env.local                        # 实际配置（已 gitignore）
├── .gitignore
├── edgeone.json                      # EdgeOne Pages 部署配置
├── cloudbaserc.json                  # CloudBase 部署配置
└── README.md
```

---

## 🖼️ 替换占位图为真实作品

目前 `src/data/galleryItems.js` 中使用 [picsum.photos](https://picsum.photos) 提供的随机图作为占位。

替换为真实作品：

### 方式 A：放在 public 目录

```js
// 把图片放入 public/works/ 目录，例如 public/works/work-1.jpg
// 然后修改 data：
{
  id: 1,
  title: '靛蓝扎染方巾',
  image: '/works/work-1.jpg',   // 绝对路径即可
  // ...
}
```

### 方式 B：使用 CDN / 对象存储

```js
{
  image: 'https://your-cdn.com/caomuran/work-1.jpg',
}
```

推荐在 CloudBase 或腾讯云 COS 上传原图，利用 CDN 分发。

---

## 🚀 部署指南

### 方案 1：EdgeOne Pages（推荐用于快速上线）

**优点**：免费、全球加速、支持 CI/CD、部署速度快。

**步骤**：

1. 将项目推送到 GitHub / GitLab / Gitee
2. 登录 [EdgeOne Pages 控制台](https://edgeone.cloud.tencent.com/pages)
3. 点击**"创建项目"** → 关联你的仓库
4. 配置（可自动识别 `edgeone.json`）：
   - 构建命令：`npm run build`
   - 输出目录：`dist`
   - Node 版本：20
5. **环境变量**（关键）：在 EdgeOne 控制台的"环境变量"页添加：
   - `VITE_COZE_BOT_ID = 你的BotID`
   - `VITE_COZE_TOKEN = 你的PAT令牌`
6. 保存后自动触发构建，几分钟后即可访问

**注意**：EdgeOne Pages 是静态托管，Token 会暴露在前端。仅适合 Demo / 内部使用，正式对外需要切到 CloudBase 方案。

---

### 方案 2：CloudBase（推荐用于生产，支持后端代理）

**优点**：自带云函数，可部署 Token 代理，更安全；同样免费额度丰厚。

**步骤**：

1. 访问 [CloudBase 控制台](https://console.cloud.tencent.com/tcb) 开通环境，记录 `envId`
2. 编辑 `cloudbaserc.json`，把 `envId` 改为你的实际环境 ID
3. 安装 CloudBase CLI：
   ```bash
   npm install -g @cloudbase/cli
   tcb login
   ```
4. 部署：
   ```bash
   tcb framework deploy
   ```
5. 部署完成后控制台会给出访问 URL

**扩展（可选）：云函数代理 Token**

1. 在 CloudBase 控制台创建云函数 `cozeProxy`
2. 云函数环境变量存 `COZE_TOKEN`（真实 Token 不会暴露给前端）
3. 在前端改造 `CozeChatWidget.jsx` 的 `auth.onRefreshToken`，改为调用云函数获取 JWT
4. 详细样板代码请在 AI 助手中询问"生成 CloudBase 云函数 Token 代理样板"

---

### 方案 3：本地跑通不部署

直接 `npm run dev` 在本机预览即可，无需部署。适合内部演示、开发调试。

---

## 🛠️ 常见问题

### Q1：启动后右下角看不到浮窗？

依次排查：

1. 打开浏览器 DevTools 控制台，查看是否有 `[CozeChatWidget]` 的日志
2. 确认 `.env.local` 已创建且填了真实的 Bot ID 和 Token
3. 修改 `.env.local` 后**必须重启** `npm run dev`（Vite 环境变量只在启动时读取）
4. 检查 Coze 后台 Bot 是否已发布到"API"渠道
5. 检查 PAT Token 是否过期、权限是否覆盖目标 Bot

### Q2：Token 填错了，浮窗报错怎么办？

`.env.local` 修改后重启服务即可，浏览器刷新无效。

### Q3：我想关闭默认浮窗按钮，用自己的按钮触发？

编辑 `src/components/CozeChat/CozeChatWidget.jsx`：

```js
ui: {
  asstBtn: { isNeed: false },   // 关闭默认按钮
}
```

然后拿到 `new CozeWebSDK.WebChatClient(...)` 返回的实例，调用 `instance.showChatBot()` 即可。详见 [Coze Chat SDK 文档](https://www.coze.cn/docs/developer_guides/web_sdk_overview)。

### Q4：部署后路由 404？

这是 SPA 的典型问题，已在 `edgeone.json` 配置了 fallback。如果你用其他静态托管（Nginx、Vercel 等），需要把所有未命中静态资源的请求指向 `index.html`。

### Q5：如何修改品牌色？

统一在 `src/styles/index.css` 顶部 `:root` 的 CSS 变量中修改，整站自动生效。

### Q6：画廊图片加载慢？

生产环境建议替换为 CDN 图片，占位图 picsum.photos 会首次加载较慢但会缓存。

---

## 📖 配套文档

- `非遗草木染AI文化助手_Coze搭建方案.md`（位于工作区上层）：Coze Bot 搭建完整方案，含知识库、System Prompt、工作流、多语言测试
- 本文件：网页平台搭建与部署指南

---

## 📝 开发计划

未选入本期的特性（可后续扩展）：

- [ ] 中英文国际化（i18n）切换（目前 Bot 已支持双语）
- [ ] 用户登录与作品收藏
- [ ] 管理后台（上传作品、编辑故事）
- [ ] CloudBase 云函数 Token 代理示例
- [ ] 作品详情页（替代灯箱，支持独立 URL 分享）

---

## 💚 致谢

本项目受益于：

- [React](https://react.dev) + [Vite](https://vitejs.dev)
- [Coze 开放平台](https://www.coze.cn)
- [EdgeOne Pages](https://edgeone.cloud.tencent.com/pages) / [CloudBase](https://cloud.tencent.com/product/tcb)
- "非遗赋能·逐梦鹏城"项目的所有妈妈们 🌸

---

© 草木有染 · 非遗草木染文化平台
