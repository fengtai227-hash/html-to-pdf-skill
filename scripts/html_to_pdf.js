#!/usr/bin/env node
/**
 * HTML → PDF 优雅转换脚本（跨平台版）
 *
 * 使用 Playwright + 系统自带浏览器 + Paged.js 智能分页引擎，
 * 将本地 HTML 文件渲染为 A4 PDF，保留彩色背景、避免表格/代码块跨页截断。
 *
 * 用法:
 *   node html_to_pdf.js <input.html> [output.pdf]
 *   node html_to_pdf.js doc.html
 *   node html_to_pdf.js doc.html output.pdf
 *
 * 依赖:
 *   - Node.js >= 18
 *   - npm install playwright
 *   - 推荐运行 npx playwright install chromium
 */

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2);
const inputArg = args[0];
const outputArg = args[1];

if (!inputArg) {
  console.log('用法: node html_to_pdf.js <input.html> [output.pdf]');
  console.log('示例: node html_to_pdf.js doc.html');
  console.log('      node html_to_pdf.js doc.html output.pdf');
  process.exit(1);
}

const inputFile = path.resolve(inputArg);
const outputFile = path.resolve(outputArg || inputArg.replace(/\.html?$/i, '.pdf'));

if (!fs.existsSync(inputFile)) {
  console.error(`错误：找不到文件 ${inputFile}`);
  process.exit(1);
}

/**
 * 检测可用的浏览器，优先级: Chromium > Edge > Chrome
 */
async function detectBrowser() {
  // 尝试系统 Chromium/Chrome path, 最终 fallback 到 Playwright 自带 Chromium
  const os = require('os');
  const candidates = [];

  if (os.platform() === 'win32') {
    candidates.push(
      { executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', name: 'Edge' },
      { executablePath: 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', name: 'Edge' },
      { executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', name: 'Chrome' },
      { executablePath: process.env.LOCALAPPDATA + '/Google/Chrome/Application/chrome.exe', name: 'Chrome' },
    );
  } else if (os.platform() === 'darwin') {
    candidates.push(
      { executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', name: 'Chrome' },
      { executablePath: '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', name: 'Edge' },
    );
  } else {
    candidates.push(
      { executablePath: '/usr/bin/google-chrome', name: 'Chrome' },
      { executablePath: '/usr/bin/chromium-browser', name: 'Chromium' },
      { executablePath: '/usr/bin/microsoft-edge', name: 'Edge' },
    );
  }

  for (const c of candidates) {
    if (fs.existsSync(c.executablePath)) {
      console.log(`使用浏览器: ${c.name} (${c.executablePath})`);
      return { executablePath: c.executablePath };
    }
  }

  // Fallback: Playwright 自带 Chromium
  console.log('使用 Playwright 自带 Chromium');
  return {};
}

(async () => {
  console.log(`输入: ${inputFile}`);
  console.log(`输出: ${outputFile}`);

  const browserOpts = {
    headless: true,
    ...(await detectBrowser()),
  };

  const browser = await chromium.launch(browserOpts);
  const page = await browser.newPage();

  await page.goto('file://' + inputFile, { waitUntil: 'networkidle' });

  // 等待 Paged.js 分页完成
  try {
    await page.evaluate(() => {
      return new Promise((resolve, reject) => {
        if (document.querySelector('.pagedjs_pages')) { resolve(); return; }
        document.addEventListener('pagedjs-ready', resolve);
        setTimeout(() => reject(new Error('Paged.js timeout after 30s')), 30000);
      });
    });
    console.log('Paged.js 分页完成');
  } catch (err) {
    console.warn('Paged.js 等待警告:', err.message);
  }

  await page.waitForTimeout(500);

  await page.pdf({
    path: outputFile,
    format: 'A4',
    printBackground: true,
    margin: { top: '18mm', right: '16mm', bottom: '18mm', left: '16mm' },
    preferCSSPageSize: true,
  });

  await browser.close();
  const outputSize = (fs.statSync(outputFile).size / 1024).toFixed(0);
  console.log(`PDF 已生成: ${outputFile} (${outputSize} KB)`);
})();
