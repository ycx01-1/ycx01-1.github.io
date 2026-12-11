'use strict';

// Generate /sitemap.xml without extra dependencies (same approach as feed.js),
// so the build keeps working with a frozen lockfile.
hexo.extend.generator.register('sitemap', function (locals) {
  const config = hexo.config;
  const siteUrl = String(config.url || '').replace(/\/$/, '');

  const escapeXml = (str) => String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const toDate = (d) => (d && typeof d.toDate === 'function' ? d.toDate() : new Date(d));
  const isoDay = (d) => {
    const date = toDate(d);
    return isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
  };

  const entries = [{ loc: siteUrl + '/', priority: '1.0' }];

  locals.posts.sort('-date').toArray().forEach((post) => {
    entries.push({
      loc: post.permalink,
      lastmod: isoDay(post.updated || post.date),
      priority: '0.8'
    });
  });

  locals.pages.toArray().forEach((page) => {
    // Skip the home page (already added) and anything without a clean path.
    if (!page.path || page.path === 'index.html') return;
    // Keep admin and non-page files out of the sitemap.
    const excluded = ['manage/', '404.html', 'manifest.json', 'sw.js', 'resources/catalog.json'];
    const cleanPath = page.path.replace(/^\//, '');
    if (excluded.some((prefix) => cleanPath.indexOf(prefix) === 0)) return;
    if (cleanPath === '404.html' || cleanPath.indexOf('404/') === 0) return;
    const path = page.path.replace(/index\.html$/, '');
    entries.push({
      loc: siteUrl + '/' + path.replace(/^\//, ''),
      lastmod: isoDay(page.updated || page.date),
      priority: '0.6'
    });
  });

  const seen = new Set();
  const urls = entries.filter((e) => {
    if (seen.has(e.loc)) return false;
    seen.add(e.loc);
    return true;
  }).map((e) =>
    '  <url>\n' +
    '    <loc>' + escapeXml(e.loc) + '</loc>\n' +
    (e.lastmod ? '    <lastmod>' + e.lastmod + '</lastmod>\n' : '') +
    '    <priority>' + e.priority + '</priority>\n' +
    '  </url>'
  ).join('\n');

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls + '\n</urlset>\n';

  return { path: 'sitemap.xml', data: xml };
});

