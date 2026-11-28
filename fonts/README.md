# 主站黑体子集

`protocol-sans-sc.woff2` 是 Noto Sans SC v2.004 可变字重的本地简体子集（23,292 字节）。仅用于五篇现有攻略的篇名、阿戈尔血量数字、吞噬次数和公式。不是中文全字库；新增字回到原系统黑体，不阻塞页面。不要安装系统字体，也不需要第三方服务。

- 发行文件：[Google Fonts 固定版本](https://github.com/google/fonts/tree/2894aab31764f10f29c421bdfd2340d3b382d384/ofl/notosanssc)，`NotoSansSC[wght].ttf`，原文件 SHA-256 `a3041811a78c361b1de50f953c805e0244951c21c5bd412f7232ef0d899af0da`。元数据列出的上游为 `notofonts/noto-cjk`。
- 版权与条件见 [随附 OFL 1.1 原文](NotoSansSC-OFL.txt)：可嵌入、自托管和子集化，分发保留版权和许可，不能单卖字体。保留名为 `Source`，子集不以此名发布。
- 修改：仅据使用文字裁剪字形并压缩为 WOFF2，保留字重轴与版权信息。中文 UI 以系统黑体为主，子集不放进 `body` 字体栈。文件 SHA-256 `76e4466fb7433abe04d2a6da2e144683b0ec5d60d4fbae627d5f030ffa8dee83`。
- 维护：改标题或公式时，取五个 `.guide-article .article-masthead h2` 的纯文本，以及 `0123456789,. ×%＋（）白值盟约层练度`。用 fontTools 对上面的固定 TTF 执行 `pyftsubset`，传 `--text-file=字符表.txt --name-IDs='*' --flavor=woff2 --output-file=protocol-sans-sc.woff2`；构建仅维护时做。核对 cmap、更新哈希、实测五档换行及请求失败回退；不要扩成全部攻略正文。
