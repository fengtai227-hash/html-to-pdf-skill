---
name: html-to-pdf
description: 将 HTML 文档优雅转换为 PDF，智能分页——表格、代码块、提示框不跨页截断，标题不孤悬页尾，支持页脚页码。使用 Paged.js + Playwright 引擎，跨平台支持 Windows/macOS/Linux。
trigger: 网页转PDF、HTML转PDF、打印优化、print to PDF、生成PDF、分页优化、pagedjs
version: 1.0.0
---

# HTML → PDF 优雅转换

Paged.js 浏览器端智能分页 + Playwright 导出 A4 PDF。

## 依赖检查

```bash
npx playwright --version  # 确认 Playwright 已安装
node --version            # 需要 Node.js >= 18
```

未安装 Playwright 时：
```bash
npm install playwright
npx playwright install chromium  # 首次需安装浏览器
```

## 工作流程

### 1. 分析源 HTML

读取目标 HTML，确认：是否已有 `@media print`、表格/代码块/提示框有哪些、有无 `<script>` 影响渲染。

### 2. 注入打印 CSS

从 `references/print-css.md` 读取完整 `@media print` CSS 模板，追加到 `<style>` 末尾。

**核心规则：**
- `table { break-inside: avoid }` — 整表不跨页
- `table.allow-break` — 超长表降级（行不截断）
- `h2/h3 { break-after: avoid }` — 标题不孤悬
- `pre, .callout, .step { break-inside: avoid }` — 块保持完整

### 3. 引入 Paged.js

在 `</body>` 前插入脚本标签，并复制 `assets/paged.polyfill.js` 到 HTML 同级目录的 `pagedjs-assets/` 下。

### 4. 标记超长表

超过约 10 行的表标记 `class="allow-break"`，避免大量空白。

### 5. 生成 PDF

运行 `scripts/html_to_pdf.js`（跨平台，自动检测可用浏览器）：

```bash
node scripts/html_to_pdf.js document.html [output.pdf]
```

脚本自动检测系统上的 Chrome / Edge / Chromium，无需手动指定路径。

### 6. 验证

检查表格完整性、代码块完整性、标题位置、页脚页码。

## 参考文件

- `references/print-css.md` — 完整打印 CSS 模板及规则说明
- `scripts/html_to_pdf.js` — 跨平台 PDF 生成脚本
- `assets/paged.polyfill.js` — Paged.js 分页引擎
