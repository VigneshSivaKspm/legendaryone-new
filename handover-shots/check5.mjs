for (const u of ['https://valanvandigo-driver.vercel.app','https://email-validator-node.vercel.app','https://www.vibemedianetworks.in','https://www.sicoinx.com','https://pms-orpin-five.vercel.app']) {
  const r = await fetch(u);
  const h = await r.text();
  console.log('===', u, 'htmlLen=', h.length, '===');
  const scripts = [...h.matchAll(/<script[^>]*src=["']([^"']+)["']/gi)].map(m => m[1]);
  const css = [...h.matchAll(/<link[^>]*href=["']([^"']+\.css[^"']*)["']/gi)].map(m => m[1]);
  console.log('scripts:', scripts);
  console.log('css:', css);
  if (scripts.length === 0) console.log('no external scripts; hasInlineStyle:', /<style/i.test(h), 'hasInlineScript:', /<script/i.test(h));
  for (const s of scripts.slice(0, 3)) {
    const ju = new URL(s, r.url).href;
    const jt = await (await fetch(ju)).text();
    console.log('  js:', s, 'len:', jt.length, 'react:', /react-dom|createRoot|jsx-runtime|__react/i.test(jt), 'flutter:', /flutter/i.test(jt));
  }
}
