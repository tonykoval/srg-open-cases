// NAV, HEAD and FOOT below write a page in the OLD form. After any build_*.mjs run, call `node tools/site_shell.mjs`
// from the site root: it converts the page to the current shell (top bar, title band, footer) and keeps its text.
export const NAV = cur => {
  const items = [['srg69.html','69'],['srg85_42.html','85'],['srg99_42.html','99'],['srg105.html','105'],['srg154.html','154'],['srg162.html','162'],['srg196.html','196'],['srg217.html','217'],['srg232.html','232 (k = 77)'],['srg243_22.html','243 (k = 22)'],['srg288.html','288 (k = 105)'],['srg288_112.html','288 (k = 112)'],['srg300.html','300'],['srg405.html','405'],['srg442.html','442'],['srg476.html','476'],['srg833.html','833'],['bmv.html','70 pairs'],['twographs.html','Two-graphs'],['uniq243_253.html','243/253'],['aut_orders.html','Automorphisms'],['cayley_conference.html','Cayley'],['gq.html','GQ'],['graphs.html','New graphs'],['drg.html','DRG'],['open.html','Open leads'],['map.html','Map'],['timeline.html','Timeline'],['verify.html','Verify'],['https://tonykoval.github.io/srg-database/','SRG Library'],['papers.html','Papers'],['about.html','About'],['method.html','Method'],['how.html','How we work']];
  return '<nav class="site-nav" aria-label="Site"><a class="brand" href="index.html">Open cases of Brouwer\'s SRG table</a>' + items.map(([h, t]) => `<a href="${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('') + '</nav>';
};
export const HEAD = (title, desc, css) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="assets/site.css">
<style>
${css}
</style>
</head>
<body>
<div class="wrap">
`;
export const FOOT = `<footer>
  <div>Anton Kovaľ · AI Lead, VÚB banka, Bratislava</div>
  <div>Parameter table: <a href="https://aeb.win.tue.nl/graphs/srg/">A. E. Brouwer, Parameters of strongly regular graphs</a> · Text CC BY 4.0</div>
</footer>
</div>
</body>
</html>
`;
export const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export const fmt = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${MON[m - 1]} ${y}`; };
export const doiA = d => `<a href="https://doi.org/${d}">doi:${d}</a>`;
