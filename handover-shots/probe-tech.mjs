const targets = [
  ['scriptmath','https://scriptmath.vercel.app'],
  ['mobileshop-whatsapp-automation','https://mobileshop-whatsapp-automation.vercel.app'],
  ['ai-teacher-beta-red','https://ai-teacher-beta-red.vercel.app'],
  ['cab-booking-flax','https://cab-booking-flax.vercel.app'],
  ['hotel-institute','https://hotel-institute.vercel.app'],
  ['vidhairobotics','https://vidhairobotics.vercel.app'],
  ['civil-engineer-app','https://civil-engineer-app.vercel.app'],
  ['hotel-manegement-web-dashboard','https://hotel-manegement-web-dashboard.vercel.app'],
  ['www.vibemedianetworks.in','https://www.vibemedianetworks.in'],
  ['tamilnadu-bussines','https://tamilnadu-bussines.vercel.app'],
  ['www.sicoinx.com','https://www.sicoinx.com'],
  ['temple-india','https://temple-india.vercel.app'],
  ['vandi-go','https://vandi-go.vercel.app'],
  ['valanvandigo-driver','https://valanvandigo-driver.vercel.app'],
  ['vandigoadmin','https://vandigoadmin.vercel.app'],
  ['poeage-hub-user','https://poeage-hub-user.vercel.app'],
  ['poeage-hub-vendor','https://poeage-hub-vendor.vercel.app'],
  ['poeage-hub-driver','https://poeage-hub-driver.vercel.app'],
  ['poeage-hub-admin','https://poeage-hub-admin.vercel.app'],
  ['www.peopletaxi.in','https://www.peopletaxi.in'],
  ['www.nesamcabs.in','https://www.nesamcabs.in'],
  ['www.onewaycarrentals.in','https://www.onewaycarrentals.in'],
  ['nesamtravelsadmin','https://nesamtravelsadmin.vercel.app'],
  ['legendaryonehub','https://legendaryonehub.vercel.app'],
  ['k7fitnessstudio','https://k7fitnessstudio.vercel.app'],
  ['sreeaadithya','https://sreeaadithya.vercel.app'],
  ['sreeaadithyaadmin','https://sreeaadithyaadmin.vercel.app'],
  ['vtaxi','https://vtaxi.vercel.app'],
  ['pest-control-user-worker','https://pest-control-user-worker.vercel.app'],
  ['pest-control-admin','https://pest-control-admin.vercel.app'],
  ['whatsapp-automation-leo','https://whatsapp-automation-leo.vercel.app'],
  ['ajkksaptadmin','https://ajkksaptadmin.vercel.app'],
  ['montrealcreditcustomer','https://montrealcreditcustomer.vercel.app'],
  ['montrealcreditowner','https://montrealcreditowner.vercel.app'],
  ['montrealcreditadmin','https://montrealcreditadmin.vercel.app'],
  ['course1-six','https://course1-six.vercel.app'],
  ['herito-erp','https://herito-erp.vercel.app'],
  ['parthipan-events-website','https://parthipan-events-website.vercel.app'],
  ['secure-online-examination','https://secure-online-examination.vercel.app'],
  ['bluebelladmin','https://bluebelladmin.vercel.app'],
  ['email-validator-node','https://email-validator-node.vercel.app'],
  ['pms-orpin-five','https://pms-orpin-five.vercel.app'],
  ['www.tvkkasipalayam.in','https://www.tvkkasipalayam.in'],
];

async function probe(slug, url) {
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(10000) });
    const html = await res.text();
    const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] || '').trim().replace(/\s+/g, ' ');
    const tech = new Set();
    if (/__next|_next\/static|__NEXT_DATA__/i.test(html)) tech.add('Next.js');
    if (/assets\/index-|\/vite\.svg|type="module" crossorigin/i.test(html)) tech.add('Vite');
    if (/firebase|gstatic\.com\/firebasejs/i.test(html)) tech.add('Firebase');
    if (/supabase/i.test(html)) tech.add('Supabase');
    if (/bootstrap/i.test(html)) tech.add('Bootstrap');
    if (/tailwindcss|tailwind/i.test(html)) tech.add('Tailwind CSS');
    if (/fonts\.googleapis\.com/i.test(html)) {}
    // Check main JS bundle (first module script) and CSS
    const jsMatch = html.match(/<script[^>]+src=["']([^"']+\.js[^"']*)["']/i);
    const cssMatch = html.match(/<link[^>]+href=["']([^"']+\.css[^"']*)["']/i);
    if (cssMatch) {
      try {
        const cssUrl = new URL(cssMatch[1], res.url).href;
        const c = await (await fetch(cssUrl, { signal: AbortSignal.timeout(8000) })).text();
        if (/--tw-|tailwindcss/i.test(c)) tech.add('Tailwind CSS');
        if (/bootstrap/i.test(c)) tech.add('Bootstrap');
      } catch {}
    }
    let jsNote = '';
    if (jsMatch) {
      try {
        const jsUrl = new URL(jsMatch[1], res.url).href;
        const j = await (await fetch(jsUrl, { signal: AbortSignal.timeout(10000) })).text();
        if (/react\.element|__REACT_DEVTOOLS|react-dom|createRoot|jsx-runtime|reactVersion/i.test(j) || /"18\.\d+\.\d+"|"19\.\d+\.\d+"/.test(j) && /fiber/i.test(j)) tech.add('React');
        if (/vue(?:\.runtime)?|__VUE__/i.test(j)) tech.add('Vue');
        if (/firebaseapp\.com|firebaseio\.com|getFirestore|initializeApp|firebase\/auth/i.test(j)) tech.add('Firebase');
        if (/supabase\.co|createClient.*supabase/i.test(j)) tech.add('Supabase');
        if (/framer-motion|motion\.div|data-framer/i.test(j)) tech.add('Framer Motion');
        if (/lucide/i.test(j)) tech.add('Lucide');
        if (/recharts/i.test(j)) tech.add('Recharts');
        if (/chart\.js|Chart\.register/i.test(j)) tech.add('Chart.js');
        if (/openai|gpt-4|gemini/i.test(j)) tech.add('AI');
        if (/katex|mathjax/i.test(j)) tech.add('KaTeX');
        if (/leaflet/i.test(j)) tech.add('Leaflet');
        if (/socket\.io/i.test(j)) tech.add('Socket.io');
        if (slug === 'herito-erp') jsNote = ' jsLen=' + j.length + ' head=' + j.slice(0,120).replace(/\n/g,' ');
      } catch (e) { jsNote = ' jsErr=' + e.message; }
    } else if (slug === 'herito-erp') {
      jsNote = ' NO_JS htmlLen=' + html.length + ' body=' + html.slice(0, 300).replace(/\s+/g,' ');
    }
    if (/__next/i.test(html)) tech.add('React');
    return { slug, status: res.status, title: title.slice(0,60), tech: [...tech], jsNote };
  } catch (e) {
    return { slug, status: 'ERR', title: e.message, tech: [], jsNote: '' };
  }
}

const out = await Promise.all(targets.map(([s,u]) => probe(s,u)));
import fs from 'node:fs';
fs.writeFileSync('handover-shots/probe-tech.json', JSON.stringify(out, null, 2));
for (const r of out) {
  console.log(String(r.status).padEnd(3), '|', r.slug.padEnd(32), '|', r.tech.join(', ').padEnd(42), '|', r.title, r.jsNote);
}

