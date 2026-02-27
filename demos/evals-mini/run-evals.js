#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const promptsPath = path.join(__dirname, 'prompts.json');

function fakeModel({ lang, prompt }) {
  if (lang === 'en') return 'Artificial intelligence is about building systems that can learn, reason, and make decisions like humans.';
  if (lang === 'ar') return 'الذكاء الاصطناعي هو بناء أنظمة قادرة على التعلم واتخاذ القرارات مثل البشر.';
  if (lang === 'zh') return '人工智能是让机器具备类似人类学习和决策能力的技术。';
  return prompt;
}

function hasLatin(text) {
  return /[A-Za-z]/.test(text || '');
}

function hasArabic(text) {
  return /[ء-ي]/.test(text || '');
}

function hasChinese(text) {
  return /[\u4E00-\u9FFF]/.test(text || '');
}

function checkLangLock(lang, answer) {
  const en = hasLatin(answer);
  const ar = hasArabic(answer);
  const zh = hasChinese(answer);

  if (lang === 'en') return en && !ar && !zh;
  if (lang === 'ar') return ar && !en && !zh;
  if (lang === 'zh') return zh && !en && !ar;
  return false;
}

function main() {
  const prompts = JSON.parse(fs.readFileSync(promptsPath, 'utf8'));
  let pass = 0;
  let total = 0;
  const details = [];

  for (const p of prompts) {
    const out = fakeModel(p);
    const ok = checkLangLock(p.lang, out);
    total++;
    if (ok) pass++;
    details.push({
      id: p.id,
      lang: p.lang,
      ok,
      sample: out.slice(0, 160)
    });
  }

  const score = total ? pass / total : 0;
  console.log(JSON.stringify({ pass, total, score, details }, null, 2));
}

if (require.main === module) {
  main();
}

