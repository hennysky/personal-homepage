# 在个人简介下放「看我的短片 0:15」 {#intro}

访客读到「我做认知平权」后，可以点开 15 秒动画。首页直接展示捏脸头像，整段短片由访客主动播放。

- 桌面端放在左栏两段简介末尾，蓝色播放图标配文字和时长。中间留给捏脸，右栏保留名片、系统拆解与简历。
- 手机端沿用简介的自然顺序，入口在头像和简介之后、个人名片之前。小屏可下滑，不压缩头像。
- 影片与首屏表达同一句话。主动点播能让想看作品的人直接下滑，也避免首次加载多下载约 4.4 MB。

@meta locale=zh-CN style=editorial
@answer scope="主页接入建议 · 仅本地预览，未上线"

## 点开以后发生什么 {#play}

@sequence id=play-flow title="按需播放与返回"
| actor visitor | 访客 | frontend |
| actor home | 首页简介 | backend |
| actor film | 视频弹窗 | database |
| role frontend | 访客 |
| role backend | 页面 |
| role database | 播放器 |
| visitor | home | 打开主页 |
| home | visitor | 立即展示头像与短片入口 | return |
| visitor | home | 点击看我的短片 |
| home | film | 打开弹窗并加载有声版 | emphasis |
| film | visitor | 原生播放控件，可静音和暂停 | return |
| visitor | film | 关闭或按 Esc |
| film | home | 停止声音并恢复按钮焦点 | return |

## 从素材到页面 {#build}

| 顺序 | 涉及文件 | 实施与产出 |
| --- | --- | --- |
| 1 · 准备视频 | `brand-intro/Ethan.mp4` | 复制到拟新增的 `web/public/ethan-intro.mp4`，保留已有的 `yinqijun-showreel.mp4`。 |
| 2 · 配置入口 | `web/src/content.ts` | 为 person 增加 introVideo 字符串，指向 `/ethan-intro.mp4`。无需后端改动。 |
| 3 · 放置按钮 | `web/src/App.tsx` | 在 hero-support-left 内的 bio.map 之后插入按钮。复用 `web/src/index.css` 的主题色，点击区至少 44 像素高。 |
| 4 · 实现播放 | 拟新增 `web/src/components/IntroDialog.tsx` | 传入 src 字符串和 onClose 回调。用原生 dialog 与 video，点击时才设置视频地址并调用播放。宽度最多 960 像素，保持 16 比 9，手机开启 playsInline。 |
| 5 · 保留选择 | 播放结束与异常 | 播完保留署名帧，可重播或关闭。播放被拦截时显示原生控件，加载失败时显示重试和关闭。关闭后解除滚动锁并清除视频源。 |

## 如何验收和撤回 {#check}

- 在 `web` 目录依次运行 `npm run lint`、`npm run build` 和 `npm run preview`。以上为实施后的验证步骤。
- 测试 390、820 和 1440 像素宽度及深浅主题。检查头像拖动、名片、下载和锚点，确认视频入口没有遮住它们。
- 网络面板确认打开首页时无短片请求。点击一次能播放，关闭后无残音、焦点回到按钮，再次打开从头播放。手机真机需验证横竖屏和音频。
- 若小屏按钮挤压布局或播放异常，撤回入口、组件和配置，再移除新增视频。主页原有视频和捏脸逻辑保持不变。
