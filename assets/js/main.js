// Case-study paths in site-data.js are written from the homepage ("projects/x.html").
// On the projects page itself, the folder is already the current one, so drop the prefix.
function caseHref(path) {
  return /\/projects(\/|$)/.test(location.pathname) ? path.replace(/^projects\//, "") : path;
}
/* Renders data from site-data.js, hides controls with no link, and runs the mobile menu.
   The pages still read correctly without JavaScript; only the lists and link targets need it. */
(function () {
  "use strict";
  var S = window.SITE || { links: {}, resumes: [], projects: [] };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // Small DOM builder: el("a", {href: "..."}, "text") or el("p", {}, [node, "text"])
  function el(tag, attrs, kids) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === undefined || v === null || v === false) return;
      node.setAttribute(k, v === true ? "" : String(v));
    });
    [].concat(kids === undefined ? [] : kids).forEach(function (k) {
      if (k === null || k === undefined || k === false) return;
      node.appendChild(k.nodeType ? k : document.createTextNode(String(k)));
    });
    return node;
  }

  function externalAttrs(url) {
    return /^https?:/.test(url) ? { target: "_blank", rel: "noopener" } : {};
  }

  // 1. Site-wide links: <a data-link="linkedin|github|email">. Hidden when empty.
  $$("[data-link]").forEach(function (a) {
    var key = a.getAttribute("data-link");
    var value = S.links[key];
    if (!value) { a.hidden = true; return; }
    a.href = key === "email" ? "mailto:" + value : value;
    if (/^https?:/.test(value)) { a.target = "_blank"; a.rel = "noopener"; }
    if (a.hasAttribute("data-show-value")) a.textContent = value;
  });

  // 2. Project links in static case-study pages: <a data-proj-link="slug:field">.
  var bySlug = {};
  S.projects.forEach(function (p) { bySlug[p.slug] = p; });
  $$("[data-proj-link]").forEach(function (a) {
    var parts = a.getAttribute("data-proj-link").split(":");
    var project = bySlug[parts[0]];
    var url = project && project.links[parts[1]];
    if (!url) { a.hidden = true; return; }
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  });
  // Hide whole blocks (e.g. the "Project links" box) if every link inside is hidden.
  $$("[data-hide-if-empty]").forEach(function (box) {
    var visible = $$("a", box).some(function (a) { return !a.hidden; });
    if (!visible) box.hidden = true;
  });

  // 3. Project cards
  var LABELS = {
    repo: "View the repository",
    report: "Read the write-up",
    prototype: "Open the prototype code",
    demo: "Open the live demo",
    slides: "View the slides"
  };

  function projectCard(p) {
    var titleNode = p.caseStudy
      ? el("a", { href: caseHref(p.caseStudy) }, p.title)
      : p.title;
    var card = el("article", { class: "card", "data-tags": p.tags.join(" ") }, [
      el("p", { class: "card-kind" }, p.kind),
      el("h3", { class: "card-title" }, [titleNode]),
      el("p", { class: "card-summary" }, p.summary),
      el("p", { class: "card-line" }, [el("strong", {}, "Problem. "), p.problem]),
      el("p", { class: "card-line" }, [el("strong", {}, "My role. "), p.role]),
      el("ul", { class: "tags", "aria-label": "Tags" }, p.tags.map(function (t) {
        return el("li", {}, t);
      }))
    ]);
    // Card buttons: case study first (primary), then whatever links exist.
    // The write-up link is shown here only when there is no case study page.
    var actions = el("div", { class: "card-actions" });
    if (p.caseStudy) {
      actions.appendChild(el("a", { class: "btn btn-primary btn-small", href: caseHref(p.caseStudy) }, "Read the case study"));
    }
    var order = p.caseStudy ? ["repo", "demo", "prototype", "slides"] : ["repo", "report", "demo", "prototype", "slides"];
    order.forEach(function (field) {
      var url = p.links[field];
      if (!url) return;
      var cls = field === "repo" && !p.caseStudy ? "btn btn-primary btn-small" : "btn btn-text btn-small";
      actions.appendChild(el("a", Object.assign({ class: cls, href: url }, externalAttrs(url)), LABELS[field]));
    });
    if (actions.childNodes.length) card.appendChild(actions);
    return card;
  }

  // Homepage: featured projects, ordered by their "featured" number
  var featuredBox = $("[data-featured]");
  if (featuredBox) {
    S.projects
      .filter(function (p) { return p.featured; })
      .sort(function (a, b) { return a.featured - b.featured; })
      .forEach(function (p) { featuredBox.appendChild(projectCard(p)); });
  }

  // Projects page: all cards plus tag filters
  var gridBox = $("[data-projects]");
  var filterBox = $("[data-filter]");
  if (gridBox) {
    S.projects.forEach(function (p) { gridBox.appendChild(projectCard(p)); });
    if (filterBox) {
      var tags = [];
      S.projects.forEach(function (p) { p.tags.forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
      var all = ["All"].concat(tags);
      all.forEach(function (label, i) {
        var b = el("button", { type: "button", class: "filter", "aria-pressed": i === 0 ? "true" : "false" }, label);
        b.addEventListener("click", function () {
          $$(".filter", filterBox).forEach(function (f) { f.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          $$(".card", gridBox).forEach(function (card) {
            var cardTags = card.getAttribute("data-tags").split(" ");
            card.hidden = !(i === 0 || cardTags.indexOf(label) >= 0);
          });
        });
        filterBox.appendChild(b);
      });
    }
  }

  // Resumes page
  var resumeBox = $("[data-resumes]");
  if (resumeBox) {
    S.resumes.forEach(function (r) {
      var actions = el("div", { class: "card-actions" });
      if (r.file) {
        actions.appendChild(el("a", { class: "btn btn-primary btn-small", href: r.file, target: "_blank", rel: "noopener" }, "Open PDF"));
        actions.appendChild(el("a", { class: "btn btn-secondary btn-small", href: r.file, download: "" }, "Download PDF"));
      }
      resumeBox.appendChild(el("article", { class: "card resume-card" }, [
        el("h2", { class: "card-title" }, r.label),
        el("p", { class: "card-summary" }, r.focus),
        actions.childNodes.length ? actions : null
      ]));
    });
  }

  // 4. Mobile menu
  var toggle = $(".nav-toggle");
  var header = $(".site-header");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      header.classList.toggle("is-open", open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // 5. Footer year
  $$("[data-year]").forEach(function (n) { n.textContent = new Date().getFullYear(); });
})();
