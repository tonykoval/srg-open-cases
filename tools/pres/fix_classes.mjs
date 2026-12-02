import fs from 'fs';
const R = s => s.replace(/class="g no"/g, 'class="g gn"').replace(/class="g yes"/g, 'class="g gy"').replace(/<a class="yes" href=/g, '<a class="fy" href=').replace(/<a class="no" href=/g, '<a class="fn" href=');
// apply script (source of the snippet)
let p = process.argv[2], s = fs.readFileSync(p, 'utf8'); fs.writeFileSync(p, R(s));
// index.html: only inside the glance block
p = process.argv[3]; s = fs.readFileSync(p, 'utf8'); const a = s.indexOf('<!-- pres:glance -->'), b = s.indexOf('</section>', a);
if (a < 0) throw new Error('no block'); fs.writeFileSync(p, s.slice(0, a) + R(s.slice(a, b)) + s.slice(b));
// css
p = process.argv[4]; s = fs.readFileSync(p, 'utf8');
s = s.replace('.glance .g.no b', '.glance .g.gn b').replace('.glance .g.yes b', '.glance .g.gy b').replace('.fl a.no{', '.fl a.fn{').replace('.fl a.yes{', '.fl a.fy{');
fs.writeFileSync(p, s); console.log('ok');
