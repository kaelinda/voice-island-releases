[![声屿 · 剪掉口水词，留住你的语气](docs/assets/share-tape.png)](https://kaelinda.github.io/voice-island-releases/)

# 声屿 · 中文播客剪辑工作台

[下载 Mac 版 v0.3.6](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.6/Voice-Island-0.3.6-mac-arm64.dmg)　·　[在线试听](https://kaelinda.github.io/voice-island-releases/#listen)　·　[浏览工作台](https://kaelinda.github.io/voice-island-releases/#workspace)　·　[导出示例](https://kaelinda.github.io/voice-island-releases/#outputs)　·　[版本记录](CHANGELOG.md)

导入一条中文播客录音，声屿会找出「嗯」「呃」、重复起句等片段。勾选想剪的地方，来回切换原声和剪后试听。导出新的 MP3 时，原始录音仍留在原处。

![声屿中的演示项目，左侧逐条试听、右侧调整剪口，底部切换原声和过滤播放](docs/screenshots/cut.webp)

## 安装

适用于 **Apple 芯片的 Mac，macOS 13 及以上**。安装包约 351 MB，包含本地转写模型、对齐模型和音频工具。

1. 在 [GitHub Releases](https://github.com/kaelinda/voice-island-releases/releases/latest) 下载以 `.dmg` 结尾的安装包。
2. 打开 DMG，将「声屿」拖进右侧的「应用程序」。
3. 从「应用程序」打开声屿，在首页点「试剪 15 秒合成录音」，就能用内置的《海边的录音机》试剪。

**首次打开**　0.3.6 使用临时签名，未使用 Apple Developer ID 签名，也未经 Apple 公证。macOS 可能阻止首次打开。请核对下载来源与 [SHA-256 校验值](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.6/SHA256SUMS.txt)，并参阅 [Apple 的安装说明](https://support.apple.com/zh-cn/guide/mac-help/mh40616/mac)。

<details>
<summary>如何核对安装包</summary>

如果文件保存在「下载」文件夹，在终端运行下面的命令，将输出与校验文件中的第一行对照。

```sh
shasum -a 256 ~/Downloads/Voice-Island-0.3.6-mac-arm64.dmg
```

本次发布的 DMG 校验值为 `77e4a8574368e6dfc8a064e4aa2660d968eed7b267d81f336562e08d61a6f876`。

</details>

## 从一条录音开始

1. **导入**　选择 MP3 或 AAC 编码的 M4A，点「转写并识别口水词」。建议先试单人普通话节目。
2. **听剪口**　在「精剪」里点一句，再点「连听对比」。先听原句，再听只剪掉这一处的效果。想多留一点气口，可以在右栏拖动剪口，或用加减按钮每次微调 20 毫秒。
3. **听整期**　打开底部「过滤口水词」跳过已选片段，关闭就回到原声。开关只影响试听。点「试听成品」可检查实际编码后的 MP3。
4. **另存成品**　点「导出 MP3」。右上角的「剪后字幕」和「剪后笔记」会按新音频重排时间。要对应原录音时，使用「字幕」和「笔记」页的导出按钮。

**用键盘听一遍**　按 ↑ 或 ↓ 换到上一处或下一处，按回车连听。按 A 只听原声，按 B 只听剪后。按 `⌘ /` 查看全部快捷键。

改错字和剪音频各自独立。项目会引用原录音，后续还要编辑时请将原文件保留在导入时的位置。

### 整理逐字稿和节目笔记

[对照净稿与原文](docs/screenshots/changes.webp)，点一句回听原声。在「本期词表」加入人名、书名或容易听错的写法，再逐条确认建议。可以导出 Markdown 净稿和 [SRT 字幕](docs/screenshots/subtitles.webp)。

[节目笔记](docs/screenshots/notes.webp)包含标题、简介和章节时间轴。章节可以试听和修改。选择「AI 整理」时，三部分可分别替换，方便保留自己写好的标题或章节。

## 试听和示例文件

[《海边的录音机》](https://kaelinda.github.io/voice-island-releases/#listen)是一段 15 秒的中文合成配音。声屿默认选中了一处「嗯」和一次重复的「我想」，两处合计约 1.51 秒。用 0.3.6 复剪后，导出的 MP3 与网页里的剪后音频一致。笔记内容经过人工编辑。工作台截图使用单独编排的演示项目。

[原声 MP3](docs/assets/original.mp3)　·　[剪后 MP3](docs/assets/edited.mp3)　·　[剪后字幕 SRT](docs/assets/edited.srt)　·　[剪后笔记 Markdown](docs/assets/episode.md)

## 本地处理与可选 AI

转写、定位口水词、试听、音频剪辑和生成本地笔记都在 Mac 上完成，无需 API Key。连读、多人同时说话和背景噪声都可能影响定位，建议导出前回听。

「AI 设置」支持填写兼容服务的 Base URL、模型和 API Key，或通过 ACP 连接本机已安装的 Claude Code、Codex。使用 AI 校对或 AI 整理前，声屿会请求确认。相关文字会交给选定的服务或工具，本机工具也可能使用远端模型。

## 反馈与第三方说明

欢迎在 [Issues](https://github.com/kaelinda/voice-island-releases/issues) 提交问题。请附上 macOS 版本、声屿版本、音频格式和复现步骤。Issues 对外公开，请先移除私人录音、逐字稿和密钥。

这里发布安装包、介绍页和使用资料。声屿桌面应用源码未公开。GitHub 自动生成的 Source code 压缩包只对应本仓库的公开内容。

语音识别使用 FunAudioLLM / FunASR、Alibaba Group 的 [SenseVoiceSmall](https://huggingface.co/FunAudioLLM/SenseVoiceSmall)。音频处理使用 [FFmpeg](https://ffmpeg.org/)（LGPL 2.1 或更新版本）及 [LAME](https://lame.sourceforge.io/)。[音频工具配套源码及构建脚本](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.6/audio-tools-source-9.1.tar.gz)　·　[第三方说明](NOTICE.md)
