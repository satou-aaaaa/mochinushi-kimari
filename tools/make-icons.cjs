// アプリのアイコン（icon-192.png・icon-512.png）を作る。紺の地に、かぎ（持ち主の印）。
// 使い方: node tools/make-icons.cjs（qa/ の playwright を使う）
const path = require("path");
const { chromium } = require(path.join(__dirname, "..", "qa", "node_modules", "playwright"));
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  for (const s of [192, 512]) {
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<body style="margin:0"><svg width="${s}" height="${s}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" fill="#123554"/>
      <circle cx="34" cy="38" r="16" fill="none" stroke="#fffdf7" stroke-width="7"/>
      <path d="M45 50 L82 86" fill="none" stroke="#fffdf7" stroke-width="7" stroke-linecap="round"/>
      <path d="M66 70 L76 60 M74 78 L83 69" fill="none" stroke="#f6d77a" stroke-width="7" stroke-linecap="round"/></svg></body>`);
    await p.screenshot({ path: path.join(__dirname, "..", `icon-${s}.png`), clip: { x: 0, y: 0, width: s, height: s } });
  }
  await b.close();
})();
