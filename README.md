# HTML → PDF (Paged.js + Playwright)

将 HTML 文档优雅转换为 PDF，智能分页——表格、代码块、提示框不跨页截断，标题不孤悬页尾。

跨平台支持：Windows / macOS / Linux。

## 快速开始

```bash
# 1. 安装依赖
npm install playwright
npx playwright install chromium   # 或使用系统自带 Chrome/Edge

# 2. 在你的 HTML 中引入 Paged.js
#    在 </body> 前添加:
#    <script src="path/to/paged.polyfill.js"></script>
#    并复制 assets/paged.polyfill.js 到同目录

# 3. 生成 PDF
node scripts/html_to_pdf.js my-document.html
```

## 你的 HTML 需要什么

1. **引入 Paged.js**（`</body>` 前）:
   ```html
   <script src="pagedjs-assets/paged.polyfill.js"></script>
   ```

2. **添加打印 CSS**（`<style>` 内）: 使用 `references/print-css.md` 中的模板，追加到 `<style>` 标签末尾。

3. **复制资源**: 把 `assets/paged.polyfill.js` 放到 HTML 同级目录的 `pagedjs-assets/` 下。

完成这 3 步后运行 `scripts/html_to_pdf.js` 即可。

## 打印 CSS 核心规则

| 规则 | 作用 |
|------|------|
| `table { break-inside: avoid }` | 整表不跨页 |
| `table.allow-break` | 超长表降级（表可跨页，行不截断） |
| `h2/h3 { break-after: avoid }` | 标题不孤悬页尾 |
| `pre / .callout { break-inside: avoid }` | 代码块/提示框保持完整 |
| `@bottom-center { content: counter(page) }` | 页脚页码 |

详见 `references/print-css.md`。

## 目录结构

```
html-to-pdf/
├── README.md
├── SKILL.md                          # AI 智能体技能定义
├── assets/
│   └── paged.polyfill.js             # Paged.js 分页引擎
├── scripts/
│   └── html_to_pdf.js                # 跨平台 PDF 生成脚本
└── references/
    └── print-css.md                  # 完整 CSS 模板 + 规则说明
```

## 支持的智能体平台

Skill 定义遵循通用的 `SKILL.md` 格式，兼容：

- **WorkBuddy** — 复制到 `~/.workbuddy/skills/html-to-pdf/`
- **CodeBuddy** — 复制到 `~/.codebuddy/skills/html-to-pdf/`
- **Claude Code** — 复制到 `~/.claude/skills/html-to-pdf/`
- **Cursor / Copilot** — 直接引用 SKILL.md 内容

## 触发词

网页转PDF、HTML转PDF、打印优化、print to PDF、生成PDF、分页优化

## 许可证

MIT
