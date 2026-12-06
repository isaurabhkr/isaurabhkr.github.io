# Portfolio Website

A personal portfolio and blog built with plain HTML, CSS and JavaScript. It is ready for GitHub Pages and needs no build step.

## Structure
```
index.html              Home page (terminal hero, work, skills, education, certifications, research, contact)
beyond-code/index.html  Beyond Code page (served at /beyond-code/)
referrals/index.html    Job and product referrals (served at /referrals/)
research/index.html     Research publications (served at /research/)
contact/index.html      Contact page: email envelope, LinkedIn/GitHub/Topmate stickers (served at /contact/)
beyond-code.html, referrals.html  Redirects from the old .html URLs
404.html                Custom not-found page (styled by assets/404.css)
blog/
  index.html            Blog listing
  post-template.html    Starting point for new posts
  mcp-servicenow-guide.html, servicenow-catalog-forms-in-claude.html  Published posts
assets/
  style.css             All styling
  script.js             Scroll progress bar, dark mode button, terminal typing, terminal/static toggle, hero particles
  theme.js              Sets light/dark in <head> before the page paints (saved choice, else system setting)
  header.js, footer.js  Shared header and footer (see COMPONENTS.md)
  favicon.svg           Site icon
  logos/                Company, school, certification and brand logos
  research/             Paper figures and the animated MANET diagram used on /research/
robots.txt, sitemap.xml SEO files
.nojekyll               Tells GitHub Pages to serve files as they are
```

## Deploy on GitHub Pages
1. Create a public repository named `<your-github-username>.github.io`.
2. Upload the contents of this folder to the repository root, including `.nojekyll`.
3. Go to Settings > Pages, set Source to "Deploy from a branch", then choose `main` and `/ (root)`.
4. Wait a minute or two. The site will be live at `https://<your-github-username>.github.io`.

## Add a blog post
1. Copy `blog/post-template.html` to a new file, for example `blog/my-post.html`.
2. Remove the `noindex` meta tag, then update the title, date and content.
3. Add a post card for it at the top of the list in `blog/index.html`. An example is in the HTML comment.
4. To feature it on the home page, add a `post-card` at the top of the `#writing` section in `index.html`.
5. Add the new URL to `sitemap.xml`.
6. Commit and push your changes.

## Edit content
- **Home page:** edit the matching section in `index.html`.
- **Terminal commands:** edit the `commands` array in `assets/script.js` (each entry has a `cmd` and an HTML `output`). The red and yellow terminal buttons switch to the static intro.
- **Certifications:** add a `<li class="badge">` in the `#badges` section of `index.html` (use `badge featured` to highlight it), and add a matching `hasCredential` entry in the JSON-LD at the top of the page.
- **Research:** each paper is an `<article class="rs-pub">` in `research/index.html`. Put figures in `assets/research/` and add them with a `.rs-image` block and an `.rs-caption`. Also update the `ScholarlyArticle` JSON-LD at the top of the page.
- **Contact:** edit the envelope (`.ct-env`), the stickers (`.ct-sticker`) and the terminal rows (`.ct-term-row`) in `contact/index.html`. Set each sticker's colour in `assets/style.css` (for example `.ct-topmate`).
- **Referrals:** edit the `.rf-ticket` (job referral) and `.rf-coupon` cards in `referrals/index.html`. Set each coupon's brand colour with `style="--c:#hex"`.
- **Colours and fonts:** change the variables at the top of `assets/style.css` (the ServiceNow theme overrides are further down).
- **SEO:** when you change a page, update its `<lastmod>` date in `sitemap.xml`.

## Local preview
Run `python3 -m http.server` in this folder and visit `http://localhost:8000`. Opening `index.html` directly also works, but root-relative links such as `/beyond-code/` only resolve through a server.
