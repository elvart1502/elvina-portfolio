# Elvina Arthur portfolio

A static site: plain HTML, CSS and JavaScript, with no build step and no paid services.

## Structure

```
index.html                  Homepage: name, positioning, View Projects / View Resumes, featured projects
projects/index.html         Project grid with tag filters
projects/*.html             Case studies for the featured projects
resumes.html                Consulting, Analytics and Cybersecurity resumes
about.html                  About, plus the contact section (#contact)
assets/js/site-data.js      EDIT THIS: links, resumes, and every project card
assets/js/main.js           Renders the data; no need to edit
assets/css/site.css         Styles
assets/img/                 Screenshots, favicon and the share-preview image
files/                      Resume PDFs go here
```

## Update the site

Almost everything you change lives in `assets/js/site-data.js`:

- **Add a link:** fill in `linkedin` or `email` under `links`. Empty values hide the button everywhere (header, footer, contact section).
- **Add a resume:** put the PDF in `files/`, then set its `file` path, for example `"files/Elvina-Arthur-Consulting-Resume.pdf"`. The Open and Download buttons appear automatically.
- **Add a project:** copy one of the entries under `projects` and fill in its fields. Set `featured` to 1, 2 or 3 to show it on the homepage.
- **Add a case study:** copy `projects/cfpb-complaint-intelligence.html`, edit the text, then set `caseStudy` in the project entry to the new file. The link buttons in a case study use `data-proj-link="slug:repo|report|prototype"` and hide automatically when a link is empty.

## Preview it on your computer

Open a terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. Stop the server with Ctrl+C.

## Publish it (free)

**GitHub Pages** is the simplest option, since your projects are already on GitHub:

1. Create a public repository, for example `elvina-portfolio`, and push this folder to it.
2. In the repository, go to Settings, then Pages. Set the source to the `main` branch, root folder.
3. The site appears at `https://elvart1502.github.io/elvina-portfolio/` within a few minutes.

To update the site later, edit the files and push. Pages republishes automatically.

**Share previews:** social and messaging previews need an absolute image address. Once the final address is known, change `og:image` in each HTML file from `assets/img/og-card.png` to the full address, for example `https://elvart1502.github.io/elvina-portfolio/assets/img/og-card.png`.

## Accessibility and performance

- Every page has a skip link, a descriptive title, keyboard-operable navigation, and visible focus outlines.
- The mobile menu opens with the button and closes with Escape.
- Animations are restrained and turn off for readers who prefer reduced motion.
- Images load lazily, and there are no frameworks or large scripts.
