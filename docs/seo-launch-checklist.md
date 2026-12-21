# Search indexing launch checklist

## Files prepared in the project

- `public/robots.txt` allows crawler access and advertises the sitemap.
- `public/sitemap.xml` lists the homepage, About page, service directory, six service detail pages and project gallery.
- `public/.htaccess` selects `https://leeplumbing.co.za` as the preferred host and routes React URLs to the Vite app. HTTPS must be active on HostAfrica before this redirect is enabled.
- `index.html` contains the default home title/description and the registered-company Organization JSON-LD.
- Each implemented route sets its own title, description, canonical URL and social share metadata.
- The site currently sends `noindex,follow` on every page while it is being reviewed. Crawling remains allowed so Google can read this instruction.

## After deploying to HostAfrica

1. Upload the contents of the production `dist` folder into the domain's web root (`public_html`). Keep `.htaccess`, `robots.txt` and `sitemap.xml` at that root.
2. When all intended pages are ready for search, enable indexing by setting `searchIndexingEnabled` to `true` in `src/components/seo/PageMetadata.jsx` and changing the static robots meta tag in `index.html` to `index,follow`. Deploy that change.
3. Confirm SSL is active and that both `http://leeplumbing.co.za` and `https://www.leeplumbing.co.za` redirect to `https://leeplumbing.co.za`.
4. Check that `/robots.txt` and `/sitemap.xml` load publicly and that direct service URLs load after a fresh browser visit.
5. In Google Search Console, create a URL-prefix property for `https://leeplumbing.co.za/` if using HTML-tag verification. Add Google's exact `google-site-verification` meta tag to `index.html` inside `<head>`, deploy it, then click Verify. A Domain property uses DNS verification instead.
6. Submit `https://leeplumbing.co.za/sitemap.xml` in Search Console's Sitemaps report.
7. Use URL Inspection for the home page, About page and key service pages. After Google can fetch each page, request indexing for the important URLs.
8. Review Search Console's Pages and Sitemaps reports after crawling begins and fix blocked, duplicate or unavailable URLs.

Google treats a sitemap as a discovery hint, not an indexing guarantee. Search Console verification and indexing requests also do not guarantee a ranking or immediate appearance. Keep the sitemap limited to the live URLs that should appear in search.

## Current scope notes

- `/sectors`, `/compliance` and `/contact` are still referenced by existing site links but do not yet have their own implemented pages. They are intentionally omitted from the sitemap; add them after those pages are built and their copy is ready.
- The Vite app is client-rendered. Google can render JavaScript, but pre-rendering or server rendering can help speed and other crawlers. Revisit this if indexing reports show rendering problems or if server-rendered SEO is required.
- No Search Console verification tag is included yet because Google has not provided the property's unique token. Add the exact tag after creating the property.
