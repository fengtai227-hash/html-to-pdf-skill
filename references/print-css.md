# 打印 CSS 模板

将此 CSS 追加到目标 HTML 的 `<style>` 标签末尾（`</style>` 之前）。

如果 HTML 已有 `@media print` 规则，追加而非覆盖。

```css
@media print {
  @page {
    size: A4;
    margin: 18mm 16mm 22mm 16mm;
    @bottom-center {
      content: counter(page) " / " counter(pages);
      font-size: 10px; color: #666;
    }
  }

  body {
    background: #fff !important;
    padding: 0 !important;
    max-width: none !important;
    font-size: 11px !important;
    line-height: 1.55 !important;
    color: #000 !important;
  }

  h1 { font-size: 20px; margin: 0 0 8px; }
  h2 {
    font-size: 15px; margin: 20px 0 10px; padding-bottom: 6px;
    border-bottom-color: #ccc; border-bottom-width: 1.5px;
    break-after: avoid; page-break-after: avoid;
  }
  h3 {
    font-size: 13px; margin: 14px 0 6px;
    break-after: avoid; page-break-after: avoid;
  }

  /* 标题与紧随内容不分离 */
  h2 + *, h3 + * { break-before: avoid; page-break-before: avoid; }

  /* 表格：默认整体不跨页 */
  table {
    break-inside: avoid; page-break-inside: avoid;
    margin: 10px 0; font-size: 10px;
  }
  th, td { padding: 5px 8px; }
  thead { display: table-header-group; }
  tbody { break-inside: avoid; page-break-inside: avoid; }
  tr { break-inside: avoid; page-break-inside: avoid; }

  /* 超长表降级：表可跨页，行不截断 */
  table.allow-break {
    break-inside: auto; page-break-inside: auto;
  }
  table.allow-break tbody { break-inside: auto; page-break-inside: auto; }
  table.allow-break tr { break-inside: avoid; page-break-inside: avoid; }

  /* 代码块、提示框、步骤块保持完整 */
  pre, .callout, .step, [class*="alert"], [class*="note"], [class*="tip"], [class*="warning"] {
    break-inside: avoid; page-break-inside: avoid;
    margin: 10px 0;
  }
  pre { padding: 10px 14px; font-size: 10px; line-height: 1.45; }

  ul, ol { margin: 6px 0; }
  li { margin: 2px 0; orphans: 3; widows: 3; }
  p { orphans: 3; widows: 3; margin: 6px 0; }
}
```

## 关键规则说明

| 规则 | 作用 |
|------|------|
| `break-inside: avoid` on `table` | 整表不跨页，过长时会被推到下一页 |
| `table.allow-break` | 超长表可选降级，允许在行之间分页 |
| `break-after: avoid` on `h2/h3` | 标题不孤悬页尾 |
| `h2 + * { break-before: avoid }` | 标题后内容不从新页开始 |
| `thead { display: table-header-group }` | 跨页表时每页重复表头 |
| `@bottom-center` | 页脚显示页码（需要 Paged.js） |
