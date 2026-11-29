# 迟迟 CHICHI · 个人主站

[使用迟迟 API](https://chichiapi.cn/) · [访问主站](https://dh666i.github.io/) · [山水版](https://dh666i.github.io/v2/)

我是迟迟。目前主要维护迟迟 API、Dyfire 和岛仔。这个仓库是我的个人主站，包含流体版和山水版两个入口。

## 主要产品

| 项目 | 用途 | 相关入口 |
| --- | --- | --- |
| [迟迟 API](https://chichiapi.cn/) | 为应用和客户端接入 GPT、Claude、Gemini 与 Grok | [使用教程](https://docs.qq.com/aio/DRkVRSVJIV1B6ZXJq) |
| [Dyfire](https://github.com/dh666i/dyfire) | 管理抖音好友续火任务、定时执行和历史记录 | [官网](https://dyfire.cn/) |
| [岛仔 Daozai](https://github.com/dh666i/daozai) | Windows 桌面信息岛，支持录屏、截图 OCR、剪贴板、音乐与日程 | [下载 Windows 版](https://github.com/dh666i/daozai/releases/latest) |

## 其他作品

| 项目 | 用途 | 相关入口 |
| --- | --- | --- |
| [AIcoversong](https://github.com/dh666i/AIcoversong) | 在 Windows 本机完成录音、音色训练、歌曲转换与混音 | [安装指南](https://github.com/dh666i/AIcoversong/blob/main/docs/INSTALL.md) |
| [Mineradio](https://github.com/dh666i/Mineradio) | 带天气电台、歌词舞台与粒子视觉的 Electron 音乐播放器 | [原作 · XxHuberrr](https://github.com/XxHuberrr/Mineradio) |
| [ImageBot](https://github.com/dh666i/imageBot) | Windows 图片生成与编辑工具，早期作品，目前较少更新 | [历史版本](https://github.com/dh666i/imageBot/releases) |
| [个人主站](https://github.com/dh666i/dh666i.github.io) | WebGL 流体、书法排版与原生浏览器交互 | [在线浏览](https://dh666i.github.io/) |

各项目的安装要求、发布版本及许可证见对应仓库。项目问题请在对应仓库反馈，主站的展示或链接问题可提交至[本站 Issues](https://github.com/dh666i/dh666i.github.io/issues)。

## 本地预览

在仓库根目录启动静态服务器：

```sh
python -m http.server 8000 --bind 127.0.0.1
```

打开 <http://127.0.0.1:8000/> 或 <http://127.0.0.1:8000/v2/>。两版均为静态 HTML、CSS 和 JavaScript，支持单列手机排版和减少动态效果设置。

## 内容维护与发布

- [index.html](index.html) 包含产品入口、项目卡片和搜索及分享摘要。目录以静态 HTML 呈现，离线或 GitHub API 限流时也可阅读。
- 两版在各自的 HTML 中维护产品与作品目录，共用 [产品样式](assets/work.css) 与 [置物架演示](assets/showcase.js)。置物架演示中的图片来自山水版的馆藏底图，任务时间和执行记录均为示例。
- 新增或更名项目时，请同步更新两版的 `#projects` 或 `#archive` 和上表，核对署名及使用入口。
- GitHub Pages 从 `main` 分支的根目录发布。[.nojekyll](.nojekyll) 让 Pages 直接托管静态文件。

图标使用 [Lucide](assets/lucide-LICENSE)。Dyfire 标识来自[项目素材](https://github.com/dh666i/dyfire/tree/main/spark_console/static)，岛仔标识与收起态截图来自[岛仔仓库](https://github.com/dh666i/daozai)。山水图出自[克利夫兰艺术博物馆藏查士标《四季山水图册》](https://www.clevelandart.org/art/1955.37.8)。
