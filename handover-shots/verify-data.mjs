import fs from 'node:fs';
import path from 'node:path';
import { githubProjects } from '../src/data/githubProjects.js';

const pjRaw = fs.readFileSync('src/pages/Projects.jsx', 'utf8');
const pjMatch = pjRaw.match(/const projectsData = (\[[\s\S]*?\n\]);/);
const projectsData = new Function('return ' + pjMatch[1])();
const sortKey = (p) => p.date || `${p.year}-00-00`;
const all = [...projectsData, ...githubProjects].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

console.log('projectsData:', projectsData.length, 'githubProjects:', githubProjects.length, 'total:', all.length);

const missingImgs = all.filter(p => p.image && !fs.existsSync(path.join('public', p.image.replace(/^\//, ''))));
console.log('Missing images:', missingImgs.map(p => p.title + ' -> ' + p.image));

const noImg = all.filter(p => !p.image).map(p => p.title);
console.log('No image (placeholder):', noImg);

const keys = new Set();
const dups = [];
for (const p of all) {
  const k = p.title + p.year;
  if (keys.has(k)) dups.push(k);
  keys.add(k);
}
console.log('Duplicate keys:', dups);

const bad = all.filter(p => /cake-shop-demo-stage|resturent-hotel-demo-stage|youpeak|\bvk-/i.test((p.link || '') + ' ' + p.title));
console.log('Forbidden matches (demo/youpeak/vk):', bad.map(p => p.title));

const noLink = all.filter(p => !p.link).map(p => p.title);
console.log('Entries without link (' + noLink.length + '):', noLink);

const cats = { Websites: 0, 'Web Apps': 0, 'E-commerce': 0 };
for (const p of all) for (const c of p.categories) cats[c] = (cats[c] || 0) + 1;
console.log('Category counts:', cats);

console.log('\nFirst 12 sorted:');
all.slice(0, 12).forEach((p, i) => console.log(`${i+1}. [${p.date || p.year + ' (year only)'}] ${p.title} (${p.categories.join(',')}) ${p.link ? '🔗' : '🔒'}`));
console.log('\nLast 8 sorted:');
all.slice(-8).forEach((p, i) => console.log(`${all.length-7+i}. [${p.date || p.year + ' (year only)'}] ${p.title}`));
