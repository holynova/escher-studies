# 不可能的空间 · Impossible Spaces

[English](README.en.md) · [在线观看](https://escher.xiaosang.cc/) · [GitHub](https://github.com/holynova/escher-studies)

三座微缩建筑，三个看似合理的空间。沿楼梯向上走，人群又回到出发的平台。把房间转过一个角度，墙上的行人忽然站直了。最后，一颗镜面球把整座长廊压缩进掌心。这组三支短片从埃舍尔的版画中获得灵感，用 Blender 建模、布置相机并渲染。

![三支短片与模型视图的实际首页](assets/screenshot.png)

## 从哪个角度看

| 短片 | 留意片尾的变化 |
| --- | --- |
| [01 无尽阶梯](https://escher.xiaosang.cc/#escher-ascent) | 相机移向侧面，原来严丝合缝的台阶露出高差。阶梯和行人向上抬起，露出下方独立的拱廊。 |
| [02 三重引力](https://escher.xiaosang.cc/#escher-gravities) | 画面旋转 120°，三组建筑随后沿各自的重力方向分离。选择一个行人做参照，就能辨认哪一组楼梯属于他。 |
| [03 镜中人](https://escher.xiaosang.cc/#escher-witness) | 球面失去反光后，先显出白模，再显出经纬线。穹顶上升，留下被剖开的环形长廊和中央的小球。 |

首页提供版画、白模、线框、拆解四种视图，点选后可横向对比三个场景。选择封面即可从头观看一支短片。选择「连播三部」会按顺序放映，全长 45 秒。播放时可复制地址栏中的链接，分享当前这一部。按 Esc 退出播放器。

## 在本地放映

在仓库根目录执行 `python3 -m http.server 8000 --directory public`，用浏览器打开 http://127.0.0.1:8000/ 。无需安装前端依赖或 Blender。

- public/videos 保存三支 H.264 无声短片，每支 15 秒、360 帧、1080 × 1350，中文说明已嵌入视频。
- public/posters 保存版画风格的渲染图和取自影片的分阶段画面。切换模型视图时只读取对应的静帧。
- public/app.js 控制顺序播放、单片入口和中英文界面。视频按需载入。
- worker.js 处理视频的字节范围请求，方便拖动进度条查看片尾。生产站点通过 Cloudflare Workers 发布 public 目录。

此仓库只发布网页与放映副本。Blender 源工程、原始帧序列和高码率母版单独保留在本地。

<p align="center"><a href="https://escher.xiaosang.cc/"><img src="./assets/qr.png" alt="Impossible Spaces QR" width="160"></a></p>
