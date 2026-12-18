# 尹启钧的七年产品经历

打开 [试播页](career-preview.html) 选择时长，再点简介下的「看我的经历」。本地试播页使用[早期接入方案](../.archify/explainer-intro-20261218-090212/intro.html)的两张首页截图，只演示视频入口。实际主页请在 `web` 下运行 `npm run dev`。

[48 秒主片](Ethan-48s.mp4) 依次讲游戏策划、政务审计、语音社交、跨境经营系统和数据仓库。27–34 秒的推广费看板对应运营日均核算耗时从 2 小时降至 5 分钟，依据 [主页简历](https://yinqijun.com/resume.md) 第 67 行。

[从第 34 秒看 MCP](Ethan-MCP.mp4) 包含两个独立场景。

- 库存问答依据 web/src/content.ts 的 mcp-agent 场景，先验权再只读查数。问题来自主页，界面、款号、库存天数及风险等级均为动画示例。
- 亚马逊关键词预测依据 [主页简历](https://yinqijun.com/resume.md) 第 65 行。3 个 MCP 接口用于选词和经营诊断，预测周期为 4 周。折线示意趋势，不代表实际预测值。

[15 秒精简版](Ethan-15s.mp4) 沿用原剪辑，未加入 MCP。保留 [40 秒旧版](Ethan-40s.mp4) 和 [32 秒旧版](Ethan-32s.mp4)。所有版本均无旁白。

经历与指标依据 [主页简历](https://yinqijun.com/resume.md) 和 web/src/content.ts，选取代表经历，省略部分早期产品岗位。方块、底稿、声波与薄片是图形示意。头像来自 web/public/faces/base.webp。音乐依据巴赫 BWV 846 前奏曲第 1 至 4 小节（Franz Kroll 编订，BGA XIV，1866，公版）重新合成，48 秒版共演奏三遍并改变音色，另合成气流和触碰声，无外部录音。

在本机 brand-intro 目录执行以下命令重建。保留原有 film.py 和 sound.py 作为共用模块，环境与字体见 README.md。

```sh
mkdir -p work
P="$HOME/.local/share/cinetic-studio/.venv/bin/python"
"$P" career_audio.py
"$P" career.py test
"$P" career.py
"$P" career.py short
ffmpeg -ss 34 -i Ethan-48s.mp4 -c:v libx264 -threads 3 -crf 16 -preset veryfast -c:a aac -af afade=t=in:d=0.15 -movflags +faststart Ethan-MCP.mp4
```
