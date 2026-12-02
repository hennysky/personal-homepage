# 尹启钧 · 个人主页 (yinqijun.com)

> 线上主站：[https://yinqijun.com](https://yinqijun.com) · 个人书柜：[https://yinqijun.com/shelf/](https://yinqijun.com/shelf/)

本仓库为尹启钧（Ethan · 7 年产品经理 / OPC / FDE）个人主页的唯一源码与部署真源。采用 **React 19 + TypeScript + Tailwind CSS v4 + Vite 6** 构建，首屏集成 **WebGL2 128×128 可拖拽捏脸互动引擎** 与 Gallery Pop 实战作品集。

---

## 核心特性

1. **WebGL2 实时可捏脸互动首屏（`web/src/face/`）**
   - 128×128 Deformable UV Mesh，支持 4 触点高斯拉伸形变与阻尼弹簧回弹（`SPRING=260, DAMPING=11`）；
   - 13 套像素级对齐的 3D IP 表情（含视线跟随、鼻尖斗鸡眼、分区拽头发/捏脸颊、轻戳惊醒、低耐心眩晕，以及 10 秒无操作自动切入或一键触发的 **「昏昏欲睡（`x_sleepy`）」** 状态）；
   - 先加载 `base.webp` 立即上屏，其余表情后台流式注册，零白屏阻塞；自带亮/暗双主题与边缘去白边处理。
2. **实战作品集与脱敏架构弹窗（`web/src/components/`）**
   - 代表战役（海纳艺术经营中台 & Parquet + DuckDB 轻量湖仓 Before→After 实证对比 + 5 层架构可直跳分层弹窗）；
   - 造物与开源档案（[DSHNotch](https://github.com/hennysky/dsh-notch)、[15+ 自建 AI Skills](https://github.com/hennysky/skills)、个人书柜、跨境热点每日情报流水线）；
   - 7 年跨界履历、三条 AI 工程反糊弄铁律与直连合作方式。
3. **合规与静态伴生页**
   - 页脚合规展示正式备案号 **`豫ICP备2026020086号-1`** 并直链 `https://beian.miit.gov.cn/`；
   - `web/public/` 内保留 `baoquan.html`、`baoquan-2026-08-22-day-trip.html` 等独立静态页。

---

## 目录结构

```text
personal-homepage/
├── README.md                 # 仓库总览
├── docs/                     # 简历采集记录与 2026-12 主页演化归档
├── web/                      # 唯一线上前端工程
│   ├── deploy.sh             # 阿里云 ECS 安全部署脚本（先远程备份，再保护 /shelf 等子目录增量同步）
│   ├── package.json          # React 19 + Tailwind CSS v4 + Vite 6
│   ├── public/               # 13 套对齐表情 faces/*.webp、项目实图 shots/、简历 PDF、微信二维码、静态页
│   └── src/
│       ├── App.tsx           # 首屏舞台、导航与心情/打盹控制栏
│       ├── content.ts        # 个人资料、表情 rig 坐标与全站结构化内容
│       ├── hooks.ts          # 标题自适应与亮暗主题持久化
│       ├── face/             # WebGL2 捏脸物理引擎 (engine.ts) 与交互导演 (FaceCanvas.tsx)
│       └── components/       # 下半屏作品集 (PortfolioSections.tsx) 与弹窗 (Modals.tsx)
└── 应用截图素材/              # 本地离线原型与历史截图备份（不入公共仓库）
```

---

## 本地开发与安全部署

```bash
cd web
npm install
npm run dev      # 本地预览
npm run lint     # TypeScript 类型检查
npm run build    # 构建生产产物至 web/dist
./deploy.sh      # 远程备份后安全同步至阿里云 ECS 并重载 Nginx
```

> ⚠️ 服务器 `/var/www/personal-homepage/` 同目录下挂载了独立子站 `/shelf/`，切勿在根目录盲目使用 `rsync --delete`，直接运行 `./deploy.sh` 即可安全发布。
