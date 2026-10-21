# Portfolio Website

A personal portfolio and blog built with HTML and CSS. It is ready for GitHub Pages and needs no build step.

## Structure
```
index.html        Home page (about, industry, research, skills, education)
beyond-code/index.html  Beyond Code page (served at /beyond-code/)
referrals/index.html    Referral links (served at /referrals/)
beyond-code.html, referrals.html  Redirects from the old .html URLs
blog/
  index.html      Blog listing
  post-template.html   Starting point for new posts
assets/style.css  All styling
.nojekyll         Tells GitHub Pages to serve files as they are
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
4. Commit and push your changes.

## Edit content
- **Home page:** edit the matching section in `index.html`.
- **Referrals:** edit the `.ref` blocks in `referrals/index.html`.
- **Colors and fonts:** change the variables at the top of `assets/style.css`.

## Local preview
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.
