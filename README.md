# Saurabh Kumar: portfolio

Static site for GitHub Pages. No build step.

## Deploy
1. Create a public repo named `<your-github-username>.github.io` (e.g. `isaurabhkr.github.io`).
2. Upload everything in this folder to the repo root (keep `.nojekyll`).
4. Repo Settings > Pages > Deploy from branch > `main` / root. The site goes live in about a minute.

## Add a blog post
1. Copy `blog/post-template.html` to `blog/my-post.html`, remove the `noindex` meta line, edit title, date and body.
2. Add an entry to the list in `blog/index.html` (example is in the HTML comment), and delete the "No posts yet" line.

## Edit referrals
Edit the `.ref` blocks in `referrals.html`.
