// Rebuild the current local HTML pages as editable SVG text and vector shapes.
// Run: NODE_PATH=<Codex bundled node_modules> node lunacy-pages/generate.cjs
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const base = 'http://127.0.0.1:8765/';
const pages = ['home', 'cozy', 'agent', 'churn', 'parking'];
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const number = value => Number(value).toFixed(2).replace(/\.00$/, '');

function imageData(url) {
  if (!url || !url.startsWith(base)) return null;
  const file = path.join(root, decodeURIComponent(url.slice(base.length)));
  if (!fs.existsSync(file)) return null;
  const ext = path.extname(file).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.svg' ? 'image/svg+xml' : 'image/jpeg';
  return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
}

function renderSvg(name, payload) {
  const width = 1440;
  const height = Math.ceil(payload.height);
  let clipId = 0;
  const defs = [];
  const groups = new Map();
  for (const op of payload.ops) {
    let fragment = '';
    const r = op.rect;
    if (op.type === 'box') {
      const rx = Math.min(r.w / 2, r.h / 2, op.radius || 0);
      if (op.bg) fragment += `<rect x="${number(r.x)}" y="${number(r.y)}" width="${number(r.w)}" height="${number(r.h)}" rx="${number(rx)}" fill="${escape(op.bg)}"/>`;
      if (op.borders) {
        const b = op.borders;
        const uniform = b.every(side => side.width === b[0].width && side.color === b[0].color);
        if (uniform && b[0].width > 0) fragment += `<rect x="${number(r.x + b[0].width / 2)}" y="${number(r.y + b[0].width / 2)}" width="${number(r.w - b[0].width)}" height="${number(r.h - b[0].width)}" rx="${number(Math.max(0, rx - b[0].width / 2))}" fill="none" stroke="${escape(b[0].color)}" stroke-width="${number(b[0].width)}"/>`;
        else {
          const sides = [[r.x,r.y,r.x+r.w,r.y],[r.x+r.w,r.y,r.x+r.w,r.y+r.h],[r.x,r.y+r.h,r.x+r.w,r.y+r.h],[r.x,r.y,r.x,r.y+r.h]];
          b.forEach((side,i) => {if (side.width > 0) fragment += `<line x1="${number(sides[i][0])}" y1="${number(sides[i][1])}" x2="${number(sides[i][2])}" y2="${number(sides[i][3])}" stroke="${escape(side.color)}" stroke-width="${number(side.width)}"/>`;});
        }
      }
    } else if (op.type === 'text') {
      const fontFamily = op.fontFamily.includes('Portfolio Heading') ? 'GangwonEduPower' : op.fontFamily.includes('Portfolio Body') ? 'Source Han Sans KR VF' : op.fontFamily.includes('Geist') ? 'Geist' : 'Source Han Sans KR VF';
      const text = op.text.replace(/\s+/g, ' ').trim();
      if (text) {
        const baseline = r.y + (r.h + op.fontSize) / 2 - op.fontSize * .13;
        fragment = `<text x="${number(r.x)}" y="${number(baseline)}" fill="${escape(op.color)}" font-family="${escape(fontFamily)}" font-size="${number(op.fontSize)}" font-weight="${escape(op.fontWeight)}" letter-spacing="${number(op.letterSpacing)}" xml:space="preserve">${escape(text)}</text>`;
      }
    } else if (op.type === 'image') {
      const data = imageData(op.src);
      if (data) {
        const clip = `image-clip-${++clipId}`;
        defs.push(`<clipPath id="${clip}"><rect x="${number(r.x)}" y="${number(r.y)}" width="${number(r.w)}" height="${number(r.h)}" rx="${number(op.radius || 0)}"/></clipPath>`);
        fragment = `<image x="${number(r.x)}" y="${number(r.y)}" width="${number(r.w)}" height="${number(r.h)}" preserveAspectRatio="${op.fit === 'cover' ? 'xMidYMin slice' : 'xMidYMid meet'}" href="${data}" clip-path="url(#${clip})"/>`;
      }
    }
    if (!fragment) continue;
    const key = op.section || 'other';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(fragment);
  }
  const art = [...groups].map(([id, items]) => `<g id="${escape(id.replace(/[^A-Za-z0-9_-]/g, '-'))}">${items.join('\n')}</g>`).join('\n');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><title>${escape(name)} — 전하영 포트폴리오 편집 화면</title><desc>텍스트, 카드, 차트, 배경은 개별 SVG 객체입니다. 사진만 원본 이미지로 포함했습니다.</desc><defs>${defs.join('')}</defs><rect width="${width}" height="${height}" fill="#f7f4d5"/>${art}</svg>`;
  const target = path.join(__dirname, `${name}.svg`);
  fs.writeFileSync(target, svg);
  console.log(name, `${width}×${height}`, payload.ops.length, 'objects', Math.round(fs.statSync(target).size / 1024) + ' KB');
}

async function collect(page) {
  return page.evaluate(() => {
    const ops = [];
    const scrollY = window.scrollY;
    const visible = (element, style) => {
      const r = element.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0 && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < document.documentElement.scrollHeight;
    };
    const rect = r => ({x:r.left, y:r.top + scrollY, w:r.width, h:r.height});
    function addText(node, parentStyle, section) {
      if (!node.data.trim()) return;
      const chars = [];
      const range = document.createRange();
      for (let i = 0; i < node.length; i++) {
        const ch = node.data[i];
        range.setStart(node, i); range.setEnd(node, i + 1);
        const r = range.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        chars.push({ch, x:r.left, y:r.top, w:r.width, h:r.height});
      }
      let current = null;
      const flush = () => {
        if (!current || !current.text.trim()) return;
        const fontSize = parseFloat(parentStyle.fontSize);
        const letterSpacing = parseFloat(parentStyle.letterSpacing);
        ops.push({type:'text', section, rect:{x:current.x,y:current.y+scrollY,w:current.maxX-current.x,h:current.h}, text:current.text, color:parentStyle.color, fontSize, fontWeight:parentStyle.fontWeight, fontFamily:parentStyle.fontFamily, letterSpacing:Number.isFinite(letterSpacing)?letterSpacing:0});
      };
      for (const c of chars) {
        if (c.ch === '\n') {flush(); current=null; continue;}
        if (!current || Math.abs(c.y-current.y)>2.5) {flush(); current={text:'',x:c.x,y:c.y,h:c.h,maxX:c.x+c.w};}
        current.text += c.ch;
        current.maxX = Math.max(current.maxX,c.x+c.w);
      }
      flush();
    }
    function visit(element, inheritedSection) {
      if (!(element instanceof Element)) return;
      const tag = element.tagName.toLowerCase();
      if (['script','style','noscript','meta','link'].includes(tag) || element.classList.contains('skip')) return;
      const style = getComputedStyle(element);
      if (!visible(element,style)) return;
      const section = element.id && ['home','work','about','skills','contact','project-view'].includes(element.id) ? element.id : inheritedSection;
      const r = element.getBoundingClientRect();
      const bg = style.backgroundColor;
      const borders = ['Top','Right','Bottom','Left'].map(side => ({width:parseFloat(style[`border${side}Width`]) || 0,color:style[`border${side}Color`]}));
      const radius = parseFloat(style.borderTopLeftRadius) || 0;
      if (tag !== 'html' && tag !== 'body' && (bg !== 'rgba(0, 0, 0, 0)' || borders.some(side => side.width > 0))) {
        ops.push({type:'box',section,rect:rect(r),bg:bg !== 'rgba(0, 0, 0, 0)'?bg:null,borders,radius});
      }
      if (tag === 'img') ops.push({type:'image',section,rect:rect(r),src:element.src,fit:style.objectFit,radius});
      for (const child of element.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) addText(child,style,section);
        else if (child.nodeType === Node.ELEMENT_NODE) visit(child,section);
      }
    }
    visit(document.body, 'navigation');
    return {height:document.documentElement.scrollHeight,ops};
  });
}

(async () => {
  const browser = await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  const page = await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
  await page.addInitScript(() => { window.matchMedia = new Proxy(window.matchMedia,{apply(target,thisArg,args){if(args[0]==='(prefers-reduced-motion: reduce)')return {matches:true,media:args[0],addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}};return Reflect.apply(target,thisArg,args);}}); });
  for (const name of pages) {
    await page.goto(base + (name==='home' ? '' : '#project/'+name), {waitUntil:'networkidle'});
    await page.evaluate(async () => {await document.fonts.ready;window.scrollTo(0,0);});
    const payload = await collect(page);
    renderSvg(name,payload);
  }
  await browser.close();
})().catch(error => {console.error(error);process.exitCode=1;});
