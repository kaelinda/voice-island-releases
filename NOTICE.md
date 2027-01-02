# 声屿 0.3.6 第三方说明

声屿桌面应用的第三方声明、依赖许可及模型说明随安装包提供，在 Finder 中右键单击「声屿」，选择「显示包内容」，打开 `Contents/Resources/ThirdPartyNotices` 即可查看。

## 本地语音识别与对齐

- **SenseVoiceSmall** by FunAudioLLM / FunASR, Alibaba Group。[原始模型](https://huggingface.co/FunAudioLLM/SenseVoiceSmall) · [FunASR 模型许可 v1.1 与 SenseVoiceSmall 说明](https://github.com/QwenAudio/SenseVoice/blob/main/MODEL_LICENSE.md) · [csukuangfj 转换的 ONNX INT8 版本](https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17)。
- **zh-aishell3-pinyin** 对齐模型来自 [Lars Nieradzik](https://github.com/lars76/forced-alignment-chinese)，采用 MIT 许可，由 sherpa-onnx 项目整理。
- 推理工具包括 [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 和 [ONNX Runtime](https://github.com/microsoft/onnxruntime)。

## 音频工具

声屿通过独立的命令行程序 ffmpeg、ffprobe 处理本地音频。随包提供的工具使用未修改的 [FFmpeg 9.1](https://ffmpeg.org/) 和 [LAME 3.100](https://lame.sourceforge.io/) 源码构建，包含 LGPL 2.1 或更新版本许可的 FFmpeg 代码。相关源码、上游许可和本次的构建步骤均可下载。

[下载完整音频工具源码与构建脚本](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.6/audio-tools-source-9.1.tar.gz) · [校验值](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.6/SHA256SUMS.txt)

This software uses code of [FFmpeg](https://ffmpeg.org/) licensed under the LGPLv2.1 and its [source can be downloaded here](https://github.com/kaelinda/voice-island-releases/releases/download/v0.3.6/audio-tools-source-9.1.tar.gz). It also uses the [LAME MP3 encoder](https://lame.sourceforge.io/). The licenses and corresponding sources for those tools are included in the archive.

## 应用和介绍页

应用包含 Electron、Chromium、Vue、Pinia、Lucide 等依赖和可选的 Agent Client Protocol 适配器。桌面端使用 The Geist Project Authors 提供的 [Geist](https://github.com/vercel/geist-font) 字体，许可见安装包中的 `ThirdPartyNotices/Geist-OFL.txt`。界面动效使用 [GSAP 与 ScrollTrigger](https://gsap.com/standard-license/) 3.15.1。各组件的许可和版权声明随包提供。

## 项目介绍页

- 英文字体 [Outfit](https://github.com/Outfitio/Outfit-Fonts) 由 The Outfit Project Authors 提供，采用 [SIL Open Font License 1.1](docs/assets/Outfit-OFL.txt)。旧版分享图使用 [Public Sans](https://github.com/uswds/public-sans)，由 The Public Sans Project Authors 提供，采用 [同一许可](docs/assets/OFL.txt)。
- 工作台演示使用 [GSAP 和 ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) 3.15.1，版权归 GreenSock 所有，遵循 [GSAP 标准许可](https://gsap.com/standard-license/)。
- 示例标题旁的风景照由 [David Marcu](https://unsplash.com/photos/oyrtK2hJqBY) 拍摄，经 [Lorem Picsum](https://picsum.photos/id/717/1920/1080) 获取，使用 [Unsplash 许可](https://unsplash.com/license)。
- 磁带封面、海岛插画及中文配音为本页生成。试听、截图和导出文件均使用演示内容。
