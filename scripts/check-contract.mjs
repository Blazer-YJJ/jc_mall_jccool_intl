#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const [app, main, html] = await Promise.all([
  readFile(resolve(root, 'src/App.vue'), 'utf8'),
  readFile(resolve(root, 'src/main.js'), 'utf8'),
  readFile(resolve(root, 'index.html'), 'utf8'),
]);

const checks = [
  ['挂载共享站点渲染器', app.includes('@shared/views/SitePage.vue')],
  ['使用国际站 edition', app.includes('edition="intl"')],
  ['加载共享样式', main.includes('@shared/style.css')],
  ['字体本地化', !/fonts\.(googleapis|gstatic)\.com/i.test(html + main)],
  ['静态元信息不含旧品牌', !/AURELIS|深圳市JC/i.test(html)],
];

const failed = checks.filter(([, pass]) => !pass);
for (const [label, pass] of checks) console.log(`${pass ? 'PASS' : 'FAIL'}  ${label}`);
if (failed.length) process.exit(1);
