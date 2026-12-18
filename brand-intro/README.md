# Ethan · 尹启钧｜平权

主页「看我的经历」使用 [48 秒经历版](Ethan-48s.mp4)。[经历版说明与重建步骤](CAREER.md) 包含 MCP 片段及早期版本。

发布文件位于 [web/public/ethan-career-48s.mp4](../web/public/ethan-career-48s.mp4)。[播放器](../web/src/components/CareerVideo.tsx) 在点击后加载视频。

## 早期品牌动画

[Ethan.mp4](Ethan.mp4) 有配乐和音效。[Ethan-silent.mp4](Ethan-silent.mp4) 只含视频轨，适合主页静音播放。两版均为 1920 × 1080、60 fps、15 秒。这两版仅作存档。

## 画面与声音

- 0–3.2 秒，蓝点在 Ethan 右侧落下，短暂停留供读名，再扩展至全屏。
- 3.2–9.6 秒，31 片蓝色薄片由起伏转为等高，呼应主页的 31 个模块与「认知平权」。这是视觉比喻，波形不表示业务数据。
- 9.6–15 秒，薄片转向并叠合为头像圆盘。片尾保留约 1.5 秒供阅读域名。
- 署名与文案来自 `../web/src/content.ts`，配色来自 `../web/src/index.css`，头像直接读取 `../web/public/faces/base.webp`。字体为 macOS 的 Helvetica Neue、苹方。
- 音乐按巴赫《平均律键盘曲集》第一卷 C 大调前奏曲 BWV 846 第 1–4 小节重新合成。依据 [Bach-Gesellschaft 第 XIV 卷，Franz Kroll 编订，1866](https://imslp.org/wiki/Bach-Gesellschaft_Ausgabe)，使用公版乐谱，尾句渐慢。柔和键盘音色与合成触碰声、气流声均由 sound.py 生成，未引用录音。

## 本机重建

在此目录运行。依赖 FFmpeg、Python 3.12、numpy、scipy、skia-python、opencv-python-headless。修改 film.py 内的 scene 和 fins 可改变文字与动效。命令将刷新 work 下的中间文件。

```sh
mkdir -p work
P="$HOME/.local/share/cinetic-studio/.venv/bin/python"
"$P" sound.py
"$P" film.py test
"$P" film.py
cp work/master.mp4 Ethan.mp4
ffmpeg -y -loglevel error -i Ethan.mp4 -c:v copy -an -movflags +faststart Ethan-silent.mp4
"$P" "$HOME/.codex/skills/cinetic-studio/scripts/review.py" Ethan.mp4 --fps 60 --seconds 15 --size 1920x1080 --strict-cadence --web --out work/review
```
