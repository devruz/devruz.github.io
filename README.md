# devruz.me

My personal website, built with [Hugo](https://gohugo.io) and hosted on GitHub Pages at https://devruz.me.

## Add a post

1. Create a Markdown file in the right section folder, e.g. `content/blog/my-new-post.md`:

   ```markdown
   ---
   title: "My new post"
   date: 2026-12-05
   note: "5 min read"   # optional: text under the title on the home page tile
   ---

   Write the post here in Markdown.
   ```

2. Push it:

   ```
   git add .
   git commit -m "Add new post"
   git push
   ```

GitHub Actions rebuilds the site and it goes live in about a minute (check the **Actions** tab).

## Edit my profile

Everything on the home page card is in `hugo.toml` under `[params]`: name, about text, photo, resume and profile links (GitHub, LinkedIn, Telegram, LeetCode, YouTube). A link is hidden until its `url` is filled in.

- Photo: put it in `static/images/` (e.g. `static/images/me.jpg`) and set `photo = "/images/me.jpg"`.
- Resume: put it in `static/` (e.g. `static/resume.pdf`) and set `resume = "/resume.pdf"`.

## Preview on my computer (optional)

```
winget install Hugo.Hugo.Extended
hugo server
```

Then open http://localhost:1313. The page reloads every time you save a file.

## Where things are

| Folder | What's inside |
|---|---|
| `content/` | All pages and posts (Markdown), one folder per section |
| `layouts/baseof.html` | The base page every page uses (like a Thymeleaf layout) |
| `layouts/_partials/header.html` | The top menu and Night mode button |
| `layouts/home.html` | Home page: profile card + Latest tiles |
| `layouts/section.html` | Section list pages (/blog, /gym, ...) |
| `layouts/page.html` | A single post or page |
| `assets/css/style.css` | All styles, with light/night colors as CSS variables |
| `assets/js/theme.js` | Night mode button (remembered with localStorage) |
| `static/` | Files copied as-is: images, resume, `CNAME` |
| `.github/workflows/hugo.yaml` | Builds and deploys the site on every push |
