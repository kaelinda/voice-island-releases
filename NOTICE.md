# 声屿 0.3.4 第三方说明

声屿桌面应用的第三方声明、依赖许可及模型说明随安装包提供，在 Finder 中右键单击「声屿」，选择「显示包内容」，打开 `Contents/Resources/ThirdPartyNotices` 即可查看。

## 本地语音识别与对齐

- **SenseVoiceSmall** by FunAudioLLM / FunASR, Alibaba Group。[原始模型](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) · [FunASR 模型许可 v1.1 与 SenseVoiceSmall 说明](https://github.com/QwenAudio/SenseVoice/blob/main/MODEL_LICENSE.md) · [csukuangfj 转换的 ONNX INT8 版本](https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17)。
- **zh-aishell3-pinyin** 对齐模型来自 [Lars Nieradzik](https://github.com/lars76/forced-alignment-chinese)，采用 MIT 许可，由 sherpa-onnx 项目整理。
- 推理工具包括 [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 和 [ONNX Runtime](https://github.com/microsoft/onnxruntime)。

## 音频工具

声屿通过独立的命令行程序 ffmpeg、ffprobe 处理本地音频。随包提供的工具使用未修改的 [FFmpeg 9.1](https://ffmpeg.org/) 和 [LAME 3.100](https://lame.sourceforge.io/) 源码构建，包含 LGPL 2.1 或更新版本许可的 FFmpeg 代码。相关源码、上游许可和本次的构建步骤均可下载。

[下载完整音频工具源码与构建脚本](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.4/audio-tools-source-9.1.tar.gz) · [校验值](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.4/SHA256SUMS.txt)

This software uses code of [FFmpeg](https://ffmpeg.org/) licensed under the LGPLv2.1 and its [source can be downloaded here](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.4/audio-tools-source-9.1.tar.gz). It also uses the [LAME MP3 encoder](https://lame.sourceforge.io/). The licenses and corresponding sources for those tools are included in the archive.

## 应用和介绍页

应用包含 Electron、Chromium、Vue、Pinia、Lucide 等依赖和可选的 Agent Client Protocol 适配器。各组件遵循各自的许可条款，相关文件保留在应用包中。

项目介绍页的 Public Sans 字体由 Public Sans Project Authors 提供，使用 [SIL Open Font License 1.1](docs/assets/OFL.txt)。页面中的海岛插画及中文演示配音为本次展示生成，示例音频和截图均使用演示内容。
