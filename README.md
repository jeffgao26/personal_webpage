# Your personal site

A simple static site: resume + thought log + learning log. No build step, no backend — plain HTML/CSS/JS, so it works straight out of the box on GitHub Pages.

## Structure

```
index.html          Home page
resume.html          Resume
thoughts.html        Thought-of-the-day log
learning.html        Learning log
css/style.css         All styling
js/render.js          Renders log entries onto the page
data/data-thoughts.js Thought log entries (edit this to add thoughts)
data/data-learning.js Learning log entries (edit this to add learnings)
```

## Customize it

1. **Your name and info**: search-and-replace `Your Name`, the placeholder email, and social links across the four HTML files.
2. **Resume**: edit the placeholder text directly in `resume.html` (Experience, Education, Skills sections).
3. **Colors/fonts**: all in `css/style.css` under `:root` at the top — `--accent` (resume/links), `--accent-warm` (thought log), `--accent-green` (learning log).

## Add a log entry

Open `data/data-thoughts.js` or `data/data-learning.js` and add a new object to the **top** of the array:

```js
{
  date: "2026-08-12",
  title: "Optional short title",
  text: "Your thought here.",
  tags: ["tag1", "tag2"]
}
```

Learning entries also support an optional `resource: { label: "...", url: "..." }` for linking a source. Save the file — no build step needed, the page picks it up on next load.

## Preview locally

Because the pages load data via `<script>` tags (not `fetch`), you can just double-click `index.html` to open it in a browser — no local server required.

## Deploy to GitHub Pages

1. Create a new GitHub repo. If you want it at `yourname.github.io`, name the repo exactly that; otherwise any name works and it'll be served at `yourname.github.io/repo-name`.
2. Push these files to the repo's `main` branch:
   ```
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/yourname/your-repo.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages → Source → Deploy from a branch**, pick `main` and `/ (root)`, save.
4. Your site will be live at the URL GitHub shows there within a minute or two.

To publish a new log entry later, just edit the relevant `data/*.js` file, commit, and push — the live site updates automatically.
