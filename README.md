# 圣诞电子贺卡 · A Christmas Surprise

挑一份礼物，写一封信，再把它们装进礼盒。收件人打开链接后，可以在圣诞树下、壁炉旁或床边找到礼物，拆开礼盒，展开贺卡并保存为 PNG。

<p align="center">
  <img src="public/assets/cards/christmas-card-template_1.webp" width="27%" alt="格纹票根">
  <img src="public/assets/cards/christmas-card-template_2.webp" width="28%" alt="圣诞花环">
  <img src="public/assets/cards/christmas-card-template_3.webp" width="28%" alt="冬夜路灯">
</p>

内置 8 件礼物、7 款礼盒和 3 张卡面，支持简体中文与英式英语。整个应用由 HTML、CSS 和原生 JavaScript 构成，可以直接部署为静态网站。

**English quick start** · Run `node serve.mjs` with Node.js 18 or later. [Create a card](http://127.0.0.1:8765/?lang=en) or [open a sample gift](http://127.0.0.1:8765/?lang=en&demo=1). To publish, serve the contents of `public/` over HTTPS.

## 本地预览

安装 Node.js 18 或更高版本。在仓库根目录运行以下命令，Windows 用户也可以双击 `Start-Preview.cmd`。

```sh
node serve.mjs
```

| 入口 | 可以体验的内容 |
| --- | --- |
| [制作贺卡](http://127.0.0.1:8765/) | 自动选择语言，右上角可切换中文和英文 |
| [中文制作页](http://127.0.0.1:8765/?lang=zh) | 填写称呼、挑选礼物、写下祝福、预览包装 |
| [英文制作页](http://127.0.0.1:8765/?lang=en) | 英式英语文案、英文花体和日期 |
| [体验收礼](http://127.0.0.1:8765/?lang=zh&demo=1) | 用示例贺卡直接进入收礼场景 |

按 `Ctrl+C` 结束预览。端口被占用时，可运行 `node serve.mjs 8766`，并将地址中的端口改为 `8766`。新增素材后请重启预览服务，让它重新扫描文件。

## 部署和分享

将 `public/` 作为网站根目录。使用 Cloudflare Pages 直接上传时，选择整个 `public/` 文件夹。通过 Git 构建时，构建命令留空，输出目录填 `public`。站点入口是 `public/index.html`，响应头配置在 `public/_headers`。

部署后，用公开的 HTTPS 地址制作贺卡。在分享页点击「复制贺卡链接」，将含有完整 `#card=v1.…` 片段的地址发给收件人。本机预览时生成的地址只适合在本机测试。

浏览器将称呼、标题、祝福、素材 ID、语言、寄出时间和时区等字段序列化为 JSON，经过 Deflate 压缩和 Base64URL 编码，写入链接片段。收件人浏览器从链接还原贺卡，按 ID 加载站内素材。任何拿到完整链接的人都能读取内容，请按收件范围分享。

## 修改项目

| 要修改的内容 | 对应文件或目录 |
| --- | --- |
| 中英文界面、示例祝福和邮件文案 | [简体中文](public/locales/zh-CN.js) 与 [英式英语](public/locales/en-GB.js) |
| 制作、包装、收礼和图片导出 | [app.js](public/js/app.js) |
| 分享链接的编码和解析 | [share-codec.js](public/js/share-codec.js) |
| 排版、动画和字体分包 | [style.css](public/css/style.css) 与 [fonts.css](public/css/fonts.css) |
| 卡面、礼物和礼盒 | [cards](public/assets/cards/)、[gifts](public/assets/gifts/) 和 [wraps](public/assets/wraps/) |
| 收礼场景和装饰 | [scenes](public/assets/scenes/) 与 [decor](public/assets/decor/) |
| 可选音乐和字体 | [config.js](public/config.js) |

替换卡面时，请同时更新同名的 WebP 预览图和 PNG 导出图。替换礼物时，请同步更新带 `-thumb` 后缀的缩略图。保留原有素材 ID 可以让旧链接继续指向对应款式。

## 可选素材

背景音乐和「今年也要加油鸭」字体默认关闭。需要启用时，在 `public/assets/` 下新建 `optional/`，放入有权使用的文件，然后在 [config.js](public/config.js) 中填写相对于 `public/index.html` 的路径。两项可独立启用，留空即可关闭。

```js
const cardConfig = {
  music: "assets/optional/christmas-bgm.mp3",
  duckFont: "assets/optional/card-font-duck.ttf",
};
```

音乐的初始音量为 5%。如果浏览器限制自动播放，页面会在首次交互时再尝试播放。关闭可选字体时，使用该字体的旧贺卡会回退到默认字体。

`.gitignore` 已排除 `public/assets/optional/`。手动上传静态目录时，该目录中的文件会随站点一起发布。

## 许可

代码和文档的许可证待定。各款随附字体的来源和许可全文见[字体许可目录](public/font-licenses/NOTICE.txt)。插画、卡面及其他美术素材单独管理，项目尚未为其指定统一的再分发许可。
