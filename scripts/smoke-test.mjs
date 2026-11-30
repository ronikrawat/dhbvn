// Post-build / staging smoke test for SSR HTML, JSON-LD, and /llms.txt
const BASE = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:3000';

const ROUTES = ['/', '/faridabad', '/gurugram', '/gurugram/sector-57', '/dhbvn-complaint'];

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function run() {
  for (const r of ROUTES) {
    const res = await fetch(BASE + r);
    assert(res.ok, `${r}: expected 200 OK, got ${res.status}`);
    const html = await res.text();
    assert(html.includes('Power Cut Status Today') || html.includes('DHBVN Complaint Number'), `${r}: expected H1 missing in raw HTML`);
    assert(html.includes('application/ld+json'), `${r}: JSON-LD missing`);
  }

  const llms = await fetch(BASE + '/llms.txt');
  assert(llms.ok, `/llms.txt: expected 200 OK, got ${llms.status}`);

  const sitemap = await fetch(BASE + '/sitemap.xml');
  assert(sitemap.ok, `/sitemap.xml: expected 200 OK, got ${sitemap.status}`);
  const xml = await sitemap.text();
  assert(xml.includes('/faridabad'), '/sitemap.xml missing /faridabad');

  console.log('Smoke test passed for all critical routes, JSON-LD, /llms.txt, and /sitemap.xml');
}

run().catch((err) => {
  console.error('Smoke test failed:', err.message);
  process.exit(1);
});
