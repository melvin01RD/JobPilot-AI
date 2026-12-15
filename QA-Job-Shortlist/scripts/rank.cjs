'use strict';
const fs = require('node:fs');
function check(value, field) {
  if (!value) throw new Error('Invalid ' + field);
}
function clean(s, field, max = 160) {
  check(typeof s === 'string' && s.trim() && s.length <= max, field);
  return s.trim().replace(/\s+/gu,' ');
}
const fold = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
function list(a, field, max = 50) {
  check(Array.isArray(a) && a.length <= max, field);
  return [...new Set(a.map(s => fold(clean(s, field))))];
}
function matches(text, term) {
  const escaped = term.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
  return new RegExp('(?<![\\p{L}\\p{N}_])'+escaped+'(?![\\p{L}\\p{N}_])','u').test(text);
}
function canonical(url) {
  const u = new URL(clean(url,'url',2048));
  check(u.protocol === 'https:' && !u.username && !u.password,'url');
  for (const key of [...u.searchParams.keys()]) {
    if (/^(utm_.*|trk|trackingId|gclid|fbclid)$/i.test(key)) u.searchParams.delete(key);
  }
  u.searchParams.sort();
  return u.href;
}
function rank(input) {
  check(input && Array.isArray(input.jobs) && input.jobs.length <= 500,'jobs');
  const keywords = list(input.keywords,'keywords');
  check(keywords.length,'keywords');
  const skills = list(input.skills ?? [],'skills');
  const exclude = list(input.exclude ?? [],'exclude');
  const history = input.applied ?? [];
  check(Array.isArray(history) && history.length <= 10000,'applied');
  const applied = new Set(history.map(x => /^https:/i.test(x) ? canonical(x) : clean(x,'applied')));
  const limit = input.limit ?? 10;
  check(Number.isInteger(limit) && limit >= 1 && limit <= 50,'limit');
  check(typeof (input.remoteOnly ?? false) === 'boolean','remoteOnly');
  const result = {shortlist:[], skipped:[],invalid:[]};
  const seen = new Set();
  input.jobs.forEach((j,index) => {
    try {
      check(j && typeof j === 'object','job');
      const title = clean(j.title,'title'), company = clean(j.company,'company');
      const url = canonical(j.url);
      const source = fold(clean(j.source ?? 'manual','source'));
      const id = j.jobId ? clean(j.jobId,'jobId') : '';
      const keys = id ? [url,JSON.stringify([source,id])] : [url];
      const location = j.location ? clean(j.location,'location',300) : null;
      const mode = j.mode ?? 'unknown';
      const eligibility = j.eligibility ?? "unknown";
      check(["eligible","restricted","unknown"].includes(eligibility),"eligibility");
      check(['remote','onsite','hybrid','unknown'].includes(mode),'mode');
      const desc = j.description ? clean(j.description,'description',30000) : '';
      const skip = reason => result.skipped.push({index,reason});
      if (applied.has(url) || (id && applied.has(id))) return skip('applied');
      if (keys.some(k => seen.has(k))) return skip('duplicate');
      if (eligibility === "restricted") return skip("location-restricted");
      if (input.remoteOnly && mode !== 'remote') return skip('remote-unconfirmed');
      const name = fold(title);
      if (exclude.some(t=>matches(name,t))) return skip('excluded-title');
      const roles = keywords.filter(t=>matches(name,t));
      if (!roles.length) return skip('no-title-match');
      const body = fold(title+' '+desc);
      const mentions = skills.filter(t=>matches(body,t));
      const absent = skills.filter(t=>!mentions.includes(t));
      const score = skills.length ? Math.round(100*mentions.length/skills.length) : null;
      keys.forEach(k=>seen.add(k));
      result.shortlist.push({index,title,company,location,mode,eligibility,url,source,roles,mentions,absent,score});
    } catch(e) {
      result.invalid.push({index,reason:e instanceof TypeError?'invalid record or URL':e.message});
    }
  });
  result.shortlist.sort((a,b)=>b.score-a.score || a.index-b.index);
  result.omitted = Math.max(0,result.shortlist.length-limit);
  result.shortlist.length = Math.min(limit,result.shortlist.length);
  return result;
}
module.exports = rank;
if (require.main === module) {
  try {
    const raw = fs.readFileSync(process.argv[2] || 0,'utf8');
    const input = JSON.parse(raw.replace(/^\uFEFF/,''));
    console.log(JSON.stringify(rank(input), null, 2));
  } catch (e) {
    console.error(e.constructor === Error && e.message.startsWith('Invalid ') ? e.message : 'Check input file and JSON');
    process.exitCode = 1;
  }
}
