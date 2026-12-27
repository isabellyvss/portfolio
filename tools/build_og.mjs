// Gera public/og.png (a imagem que aparece quando o link do site é compartilhado)
// a partir do molde tools/og.html. Precisa do Playwright: npx playwright install chromium
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const molde = new URL('./og.html', import.meta.url);
const saida = fileURLToPath(new URL('../public/og.png', import.meta.url));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(molde.href);
await page.waitForLoadState('networkidle');
await page.screenshot({ path: saida });
await browser.close();
console.log('og.png gerada em', saida);
