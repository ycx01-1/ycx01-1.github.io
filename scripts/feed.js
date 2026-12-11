'use strict';

// Generate /feed.xml (RSS 2.0) without extra dependencies,
// so the build keeps working with a frozen lockfile.
hexo.extend.generator.register('feed', function (locals) {
  const config = hexo.config;
  const posts = locals.posts.sort('-date').limit(20).toArray();

  const escapeXml = (str) => String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const cdata = (str) => '<![CDATA[' +
    String(str == null ? '' : str).replace(/\]\]>/g, ']]]]><![CDATA[>') +
    ']]>';

  const toDate = (d) => (d && typeof d.toDate === 'function' ? d.toDate() : new Date(d));

  const items = posts.map((post) => {
    const categories = post.categories && post.categories.length
      ? post.categories.map((c) => '      <category>' + escapeXml(c.name) + '</category>').join('\n') + '\n'
      : '';
    return '    <item>\n' +
      '      <title>' + escapeXml(post.title) + '</title>\n' +
      '      <link>' + escapeXml(post.permalink) + '</link>\n' +
      '      <guid isPermaLink="true">' + escapeXml(post.permalink) + '</guid>\n' +
      '      <pubDate>' + toDate(post.date).toUTCString() + '</pubDate>\n' +
      categories +
      '      <description>' + cdata(post.excerpt || '') + '</description>\n' +
      '      <content:encoded>' + cdata(post.content || '') + '</content:encoded>\n' +
      '    </item>';
  }).join('\n');

  const lastBuild = posts.length
    ? toDate(posts[0].updated || posts[0].date).toUTCString()
    : new Date().toUTCString();

  const siteUrl = String(config.url || '').replace(/\/$/, '');

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">\n' +
    '  <channel>\n' +
    '    <title>' + escapeXml(config.title) + '</title>\n' +
    '    <link>' + escapeXml(siteUrl) + '</link>\n' +
    '    <description>' + escapeXml(config.description || '') + '</description>\n' +
    '    <language>' + escapeXml(config.language || 'zh-CN') + '</language>\n' +
    '    <lastBuildDate>' + lastBuild + '</lastBuildDate>\n' +
    '    <atom:link href="' + escapeXml(siteUrl) + '/feed.xml" rel="self" type="application/rss+xml"/>\n' +
    items + '\n' +
    '  </channel>\n' +
    '</rss>\n';

  return { path: 'feed.xml', data: xml };
});
