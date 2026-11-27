# Jayachithra Kumar — Software & writing

A small, writing-first personal website. Plain HTML and CSS, hosted on GitHub Pages; no build step, dependencies, or client-side framework.

## Local preview

From the repository root, run `python -m http.server 8000`, then open `http://localhost:8000`. Nothing needs to be installed if Python is already available.

## Publishing a note

1. Copy `assets/blogs/mcpserver.html` to a new, descriptive filename in `assets/blogs/`. Keep the shared header, footer, stylesheet link, skip link, and semantic article structure.
2. Replace the title, description, Open Graph metadata, actual publication date, article heading, summary, and body. Update the contents links to match the new section IDs, or remove that aside for a short note.
3. Use paragraphs and headings for prose, `<pre><code>` for commands, and `<figure>` with descriptive image alternative text and a caption for screenshots. Keep `tabindex="0"`, `role="region"`, and a descriptive `aria-label` on command blocks so keyboard readers can scroll long lines. Save images in `assets/img/`; use their actual width and height to reserve space without layout shift.
4. Add the post to `assets/blog.html` in reverse chronological order, with a `<time datetime="YYYY-MM-DD">` date, topics, a short excerpt, and a descriptive link.
5. Update the latest-writing preview in `index.html`. Keep the homepage bounded to the three newest local notes at most; the archive holds the complete list. Move the existing preview to the archive only when it is not already there.
6. Preview the homepage, archive, and article at desktop and mobile widths. Check keyboard navigation, links, images, and horizontal overflow before committing.

Publish through the repository's existing GitHub Pages setup. Article URLs are stable: preserve existing filenames when revising a post, and do not invent publication dates.

## Structure

- `index.html`: compact introduction and latest writing.
- `assets/blog.html`: complete chronological writing archive, including the earlier externally hosted project write-up.
- `assets/blogs/`: individual HTML articles.
- `about.html`: background, selected projects, community work, and contact links.
- `css/styles.css`: shared responsive design; system sans-serif for navigation and Georgia for editorial headings and article text. No external font requests.
- `js/scripts.js`: compatibility redirects for the original homepage section links. All primary navigation and content work without JavaScript.

The original `#portfolio`, `#contribution`, `#about`, and `#contact` homepage links lead to the corresponding About content when JavaScript is enabled; `#blogs` leads to the latest writing. The existing MCP article URL is unchanged. The former Blogs navigation target, `assets/blog.html`, now provides the archive.

No automated build or test suite is required by this static site. The homepage intentionally has no project grid, third-party stats embeds, or portfolio hero. Older template styles and images remain available for historical content, but are not loaded by the redesigned pages.

## License

[MIT](LICENSE). The previous portfolio used [Start Bootstrap Freelancer](https://startbootstrap.com/themes/freelancer) and [Navendu Pottekkat's template](https://github.com/navendu-pottekkat/navendu-pottekkat.github.io); see the retained license for attribution.
