[![声屿 · 剪掉口水词，留住你的语气](docs/assets/share-tape.png)](https://kaelinda.github.io/voice-island-releases/)

# 声屿 · 中文播客剪辑工作台

[下载 Mac 版 v0.4.0](https://github.com/kaelinda/voice-island-releases/releases/download/v0.4.0/Voice-Island-0.4.0-mac-arm64.dmg)　·　[在线试听](https://kaelinda.github.io/voice-island-releases/#listen)　·　[浏览工作台](https://kaelinda.github.io/voice-island-releases/#workspace)　·　[导出示例](https://kaelinda.github.io/voice-island-releases/#outputs)　·　[版本记录](CHANGELOG.md)

导入中文播客录音，点「去口水词」就能试听去掉「嗯」「呃」和重复起句后的效果。想保留某一处语气，点「查看详情」就能单独调整。

![声屿编辑页中显示去除的口水词和缩短的时长，可试听剪后效果或查看详情](docs/screenshots/quick.webp)

## 安装

适用于 **Apple 芯片的 Mac，macOS 13 及以上**。安装包约 406 MB，包含本地转写模型、对齐模型和音频工具。

1. 在 [GitHub Releases](https://github.com/kaelinda/voice-island-releases/releases/latest) 下载以 `.dmg` 结尾的安装包。
2. 打开 DMG，将「声屿」拖进右侧的「应用程序」。
3. 从「应用程序」打开声屿，选择默认工作区 `~/voice-island/` 或指定目录。可以先下载[15 秒示例录音](docs/assets/original.mp3)试剪。

**从旧版升级**　先保存项目并退出旧版，打开 DMG 替换原应用。首次打开旧项目时，声屿会将录音复制到项目的「素材」目录，请保持原录音可用。

**检查更新**　在「工作区设置」可以查看版本号和更新说明。本版的整包升级需要手动下载安装。词库、章节提示和 AI 写作偏好会通过 GitHub 检查更新，下载新模型前由你确认。检查更新时不会上传录音或项目内容。

**首次打开**　0.4.0 使用临时签名，未使用 Apple Developer ID 签名，也未经 Apple 公证。macOS 可能阻止首次打开。请核对下载来源与 [SHA-256 校验值](https://github.com/kaelinda/voice-island-releases/releases/download/v0.4.0/SHA256SUMS.txt)，并参阅 [Apple 的安装说明](https://support.apple.com/zh-cn/guide/mac-help/mh40616/mac)。

<details>
<summary>如何核对安装包</summary>

如果文件保存在「下载」文件夹，在终端运行下面的命令，将输出与校验文件中的第一行对照。

```sh
shasum -a 256 ~/Downloads/Voice-Island-0.4.0-mac-arm64.dmg
```

本次发布的 DMG 校验值为 `fcf6e6635ee98336a4b8b2a2e0659ff0e81b881a8116d93f9f54bdfe06919b5c`。

</details>

## 从一条录音开始

1. **导入**　选择 MP3 或 AAC 编码的 M4A，点「转写并生成笔记」。声屿会按时间为每期建立目录。也可以指定已有目录或给本期目录改名。
2. **试听**　在「编辑」页点「去口水词」。点「试听剪后」回听最近的剪口，或在底部切换「原声 / 剪后」听整期。
3. **微调**　点「[查看详情](docs/screenshots/cut.webp)」，逐处决定哪些保留、哪些剪掉。剪口起止时间每次能微调 20 毫秒。
4. **配图和字幕**　在「素材」页导入本期图片与配乐，也能使用公共素材。展开时间线可以调整[字幕](docs/screenshots/subtitles.webp)。点「预览视频」查看成片。
5. **导出**　点右上角「导出」，音频、逐字稿、字幕和笔记会存到本期「导出」目录。选了图片时还会生成封面和视频。点旁边的箭头可以单独导出某一项。

### 整理逐字稿和节目简介

双击逐字稿改字，在「文字校对」[对照净稿与原文](docs/screenshots/changes.webp)。用 `⌘F` 查找文字，点时间回听。改字和剪音频各自独立。

在「[简介](docs/screenshots/notes.webp)」里按章节试听，分别复制小宇宙和喜马拉雅的简介。使用「AI 整理」时，可单独采用建议的标题、简介或章节。

## 试听和示例文件

[《海边的录音机》](https://kaelinda.github.io/voice-island-releases/#listen)是一段 15 秒的中文合成配音。示例剪掉了一处「嗯」和一次重复的「我想」，两处合计约 1.51 秒。笔记内容经过人工编辑。工作台截图使用单独编排的演示项目。

[原声 MP3](docs/assets/original.mp3)　·　[剪后 MP3](docs/assets/edited.mp3)　·　[剪后字幕 SRT](docs/assets/edited.srt)　·　[剪后笔记 Markdown](docs/assets/episode.md)

## 本地处理与可选 AI

转写、定位口水词、试听、音频剪辑和生成本地笔记都在 Mac 上完成，无需 API Key。连读、多人同时说话和背景噪声都可能影响定位，建议导出前回听。

「AI 设置」支持填写兼容服务的 Base URL、模型和 API Key，或通过 ACP 连接本机已安装的 Claude Code、Codex。使用 AI 校对或 AI 整理前，声屿会请求确认。相关文字会交给选定的服务或工具，本机工具也可能使用远端模型。

## 反馈与第三方说明

欢迎在 [Issues](https://github.com/kaelinda/voice-island-releases/issues) 提交问题。请附上 macOS 版本、声屿版本、音频格式和复现步骤。Issues 对外公开，请先移除私人录音、逐字稿和密钥。

这里发布安装包、介绍页和使用资料。声屿桌面应用源码未公开。GitHub 自动生成的 Source code 压缩包只对应本仓库的公开内容。

语音识别使用 FunAudioLLM / FunASR、Alibaba Group 的 [SenseVoiceSmall](https://huggingface.co/FunAudioLLM/SenseVoiceSmall)。音频处理使用 [FFmpeg](https://ffmpeg.org/)（LGPL 2.1 或更新版本）及 [LAME](https://lame.sourceforge.io/)。[音频工具配套源码及构建脚本](https://github.com/kaelinda/voice-island-releases/releases/download/v0.4.0/audio-tools-source-9.1.tar.gz)　·　[第三方说明](NOTICE.md)
