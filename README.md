# Jayachithra Kumar — Forward Deployed Engineer

A small, writing-first personal website. Posts are written in Markdown and published by GitHub Pages' built-in Jekyll build; the homepage and archive lists are generated from the posts. No client-side framework, external fonts, or build pipeline to maintain.

## Writing a post

1. Create `_posts/YYYY-MM-DD-slug.md`, using the real publication date. The slug becomes the URL: `_posts/2025-08-06-mcpserver.md` is published at `/blog/mcpserver/`.
2. Start the file with front matter, then write the post in Markdown:

   ```markdown
   ---
   title: "A simple MCP server in C#"
   description: "One or two sentences. Shown under the title and in the homepage and archive lists."
   topics: [AI tooling, "C# & .NET"]
   code_url: https://github.com/jayachithra/weathermcpserver   # optional: adds a "Code on GitHub" link
   ---

   ## Introduction

   Write the post here.
   ```

   Only `title` is required. Without `description`, the first paragraph is used as the summary. Posts are labelled "Technical note" unless you set `kind:` (for example `kind: Project write-up`). Quote values that contain `#` or `:`.
3. Use `##` headings for sections. Posts with three or more `##` sections get an "In this note" contents list automatically; add `toc: false` to the front matter to hide it.
4. Use fenced code blocks with a language (` ```bash `, ` ```csharp `, ` ```json `) for highlighted, keyboard-scrollable code. Links to other sites open in a new tab automatically.
5. Save images in `assets/img/` and add them with their real size, so the page does not jump while they load:

   ```liquid
   {% include figure.html src="/assets/img/mcp1.jpg" alt="What the image shows" caption="Optional caption." width=1681 height=805 %}
   ```

6. Push to `master`. GitHub Pages rebuilds the site, adds the post to the archive, and shows it on the homepage if it is one of the three newest (`homepage_posts` in `_config.yml`).

To list something published elsewhere, create a post with `redirect_to: <url>` and `published_on: <site name>`; see `_posts/2017-01-18-earthquake-analyzer.md`. Its list entries link to the original site.

Keep a post's filename slug when revising it, so its URL does not change. If a URL must change, add the old path under `redirect_from:` in the post's front matter.

## Local preview

GitHub publishes the site without any local setup. To preview a post before pushing, run Jekyll with the same versions GitHub Pages uses, then open `http://localhost:4000/jaya.github.io/`. Changes are picked up when you save; refresh the browser.

With Docker:

```powershell
docker run --rm -it -p 4000:4000 -v "${PWD}:/srv/site" -v jaya-jekyll-bundle:/usr/local/bundle -w /srv/site ruby:3.3 bash -c "bundle install && bundle exec jekyll serve --host 0.0.0.0 --force_polling"
```

Or with Ruby 3.3 installed (on Windows, [RubyInstaller](https://rubyinstaller.org/) with the DevKit): `bundle install` once, then `bundle exec jekyll serve`.

## Structure

- `_posts/`: one Markdown file per post.
- `_layouts/default.html`: shared page head, header, navigation, and footer. `_layouts/post.html`: article page. `_layouts/redirect.html`: forwarding pages for moved URLs.
- `_includes/post-preview.html`: one entry in the homepage and archive lists. `_includes/figure.html`: images in posts.
- `index.html`: short introduction and the newest posts. `archive/index.html`: every post, newest first. `about/index.html`: background, community work, and contact links.
- `_config.yml`: site title, URL, post URL pattern, and the number of homepage posts. The site is served from `/jaya.github.io`; if the repository is renamed, update `baseurl`.
- `css/styles.css`: shared responsive design; system sans-serif for navigation and Georgia for editorial headings and article text.
- `js/scripts.js`: compatibility redirects for the original homepage section links. All navigation and content work without JavaScript.
- `Gemfile`: local preview only; GitHub Pages ignores it.

The original `#portfolio` and `#contribution` homepage links lead to the Open source & community section of the About page when JavaScript is enabled; `#about` and `#contact` lead to their corresponding About content, and `#blogs` leads to the latest writing. Older `.html` URLs (`about.html`, `assets/blog.html`, `assets/blogs/mcpserver.html`) forward to `/about/`, `/archive/`, and `/blog/mcpserver/`.

Older template styles and images remain in `assets/` for historical content, but are not loaded by the current pages.

## License

[MIT](LICENSE). The previous portfolio used [Start Bootstrap Freelancer](https://startbootstrap.com/themes/freelancer) and [Navendu Pottekkat's template](https://github.com/navendu-pottekkat/navendu-pottekkat.github.io); see the retained license for attribution.