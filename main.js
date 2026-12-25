/* main.js — dibuja la página a partir de data.js. No necesitas editarlo para cambiar contenido. */
(function () {
  "use strict";
  var S = window.SITE;
  var lang = "en";

  /* ---------- utilidades ---------- */
  function t(v) {
    if (v === null || v === undefined) return "";
    if (typeof v === "object") return v[lang] !== undefined ? v[lang] : (v.es || v.en || "");
    return String(v);
  }
  function esc(v) {
    return t(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function em(v) { return esc(v).replace(/\*(.+?)\*/g, "<em>$1</em>"); }
  function $(id) { return document.getElementById(id); }
  function set(id, html) { var el = $(id); if (el) el.innerHTML = html; }
  function ext(url, text, cls) {
    return '<a ' + (cls ? 'class="' + cls + '" ' : "") + 'href="' + esc(url) + '" target="_blank" rel="noopener">' + text + "</a>";
  }

  var ICON = {
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
  };
  function icons() {
    return ext(S.contacts.linkedin, ICON.linkedin, "ico").replace('class="ico"', 'class="ico" aria-label="LinkedIn" title="LinkedIn"') +
           ext(S.contacts.github, ICON.github, "ico").replace('class="ico"', 'class="ico" aria-label="GitHub" title="GitHub"');
  }

  /* ---------- secciones ---------- */
  function flowSvg() {
    var x = [2, 262, 522, 782], w = [190, 190, 190, 176];
    var out = '<svg viewBox="0 0 960 120" role="img" aria-label="' + S.flow.map(function (f) { return esc(f.title); }).join(" → ") + '">' +
      '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="tip"/></marker></defs>';
    S.flow.slice(0, 4).forEach(function (f, i) {
      out += '<rect class="box" x="' + x[i] + '" y="22" width="' + w[i] + '" height="76"/>' +
        '<text class="lbl" x="' + (x[i] + 18) + '" y="56">' + esc(f.title) + '</text>' +
        '<text class="sub" x="' + (x[i] + 18) + '" y="76">' + esc(f.sub) + '</text>';
      if (i < 3) out += '<path class="arrow" d="M' + (x[i] + w[i] + 2) + ' 60H' + (x[i + 1] - 4) + '" marker-end="url(#ah)"/>';
    });
    return out + "</svg><ol>" + S.flow.map(function (f) { return "<li>" + esc(f.title) + "<span>" + esc(f.sub) + "</span></li>"; }).join("") + "</ol>";
  }

  function renderHero() {
    var p = S.profile;
    set("eyebrow", esc(p.eyebrow));
    set("name", esc(p.name));
    set("headline", em(p.headline));
    set("lead", esc(p.lead));
    set("flow-title", esc(S.ui.flowTitle));
    set("flow", flowSvg());
    set("about", "<h2>" + esc(p.aboutTitle) + "</h2>" + p.about.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join(""));
    set("stats", S.stats.items.map(function (s) {
      return '<div class="stat"><div class="n">' + esc(s.value) + "</div><p>" + esc(s.label) + "</p></div>";
    }).join("") + '<p class="src">' + esc(S.stats.source) + "</p>");
  }

  function renderExperience() {
    set("experience-list", S.experience.map(function (e) {
      return '<div class="entry"><div class="when">' + esc(e.when) + "</div><div><h3>" + esc(e.title) + "</h3>" +
        '<p class="org">' + esc(e.org) + (e.orgNote ? " · " + esc(e.orgNote) : "") + "</p><ul>" +
        e.bullets.map(function (b) { return "<li><strong>" + esc(b.lead) + "</strong> " + esc(b.text) + "</li>"; }).join("") +
        "</ul></div></div>";
    }).join(""));
  }

  function renderEducation() {
    set("education-title", esc(S.ui.educationTitle));
    set("education-list", S.education.map(function (e) {
      return '<div class="entry' + (e.logo ? " logo" : "") + '"><div class="when">' + esc(e.when) + "</div><div><h3>" + esc(e.title) + "</h3>" +
        '<p class="org">' + esc(e.org) + "</p>" +
        (e.note ? "<p>" + esc(e.note) + "</p>" : "") +
        (e.link ? "<p>" + ext(e.link.url, esc(e.link.text) + " ↗") + "</p>" : "") +
        "</div>" + (e.logo ? '<img src="' + esc(e.logo) + '" alt="' + esc(e.org) + '">' : "") + "</div>";
    }).join(""));
  }

  /* ---------- galería ---------- */
  function stageHtml(p, m) {
    var cap = esc(m.caption);
    var body;
    if (m.type === "video") {
      body = '<video controls playsinline preload="none"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : "") +
        ' src="' + esc(m.src) + '" aria-label="' + cap + '"></video>';
    } else {
      body = '<button type="button" class="zoom" data-src="' + esc(m.src) + '" data-cap="' + cap + '" title="' + esc(S.ui.enlarge) + '">' +
        '<img src="' + esc(m.src) + '" alt="' + (cap || esc(p.name)) + '" loading="lazy"></button>';
    }
    return '<div class="stage' + (m.small ? " small" : "") + '">' + body + "</div>" + (cap ? "<figcaption>" + cap + "</figcaption>" : "");
  }

  function galleryHtml(p, pi) {
    if (!p.media || !p.media.length) return "";
    var thumbs = "";
    if (p.media.length > 1) {
      thumbs = '<div class="thumbs">' + p.media.map(function (m, i) {
        var src = m.type === "video" ? m.poster : m.src;
        return '<button type="button" class="thumb' + (i === 0 ? " on" : "") + (m.type === "video" ? " is-video" : "") + '" data-p="' + pi + '" data-m="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + (esc(m.caption) || (i + 1)) + '">' +
          (src ? '<img src="' + esc(src) + '" alt="" loading="lazy">' : "<span>" + esc(S.ui.video) + "</span>") + "</button>";
      }).join("") + "</div>";
    }
    return '<div class="gallery"><figure id="view-' + pi + '">' + stageHtml(p, p.media[0]) + "</figure>" + thumbs + "</div>";
  }

  function compareHtml(c) {
    if (!c) return "";
    var h = "<h4>" + esc(S.ui.time) + '</h4><div class="scroll"><table><thead><tr>' + c.head.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      c.rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + esc(x) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    return h + (c.note ? '<p class="note">' + esc(c.note) + "</p>" : "");
  }

  function renderProjects() {
    set("projects-title", esc(S.ui.projectsTitle));
    set("project-index", S.projects.map(function (p, i) {
      return '<a href="#p-' + esc(p.id) + '"><span>' + (i < 9 ? "0" : "") + (i + 1) + "</span>" + esc(p.name) + "</a>";
    }).join(""));
    set("project-list", S.projects.map(function (p, pi) {
      return '<article class="case" id="p-' + esc(p.id) + '">' +
        '<header><p class="badge">' + esc(p.badge) + "</p><h3>" + esc(p.name) + "</h3><p class=\"summary\">" + esc(p.summary) + "</p></header>" +
        galleryHtml(p, pi) +
        '<div class="detail"><div>' +
          (p.why ? "<h4>" + esc(S.ui.why) + "</h4><p>" + esc(p.why) + "</p>" : "") +
          (p.features ? "<ul>" + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : "") +
          (p.sections || []).map(function (s) { return "<h4>" + esc(s.title) + "</h4><p>" + esc(s.text) + "</p>"; }).join("") +
        "</div><div>" + compareHtml(p.compare) +
          (p.tags ? '<ul class="tags">' + p.tags.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
          (p.links && p.links.length ? '<p class="links">' + p.links.map(function (l) { return ext(l.url, esc(l.text) + " ↗"); }).join("") + "</p>" : "") +
        "</div></div></article>";
    }).join(""));
    set("others-title", esc(S.ui.othersTitle));
    set("others-list", S.others.map(function (o) {
      return ext(o.url, '<span class="t">' + esc(o.name) + '</span><span class="d">' + esc(o.text) + '</span><span class="k">' + esc(o.tag) + "</span>", "row");
    }).join(""));
  }

  function renderSkillsContact() {
    set("skills-list", S.skills.map(function (g) {
      return "<div><h4>" + esc(g.group) + "</h4><ul>" + g.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    }).join(""));
    set("contact-title", esc(S.contacts.title));
    set("mail", esc(S.contacts.email));
    $("mail").href = "mailto:" + S.contacts.email;
    set("contact-icons", icons());
    set("bar-icons", icons());
    set("footer-name", "© " + new Date().getFullYear() + " " + esc(S.profile.name) + " · " + esc(S.contacts.location));
    set("footer-note", esc(S.ui.disclaimer));
  }

  function renderUi() {
    var labels = { about: "navAbout", experience: "navExperience", education: "navEducation", projects: "navProjects", skills: "navSkills", contact: "navContact" };
    Object.keys(labels).forEach(function (k) {
      [].forEach.call(document.querySelectorAll('[data-nav="' + k + '"]'), function (el) { el.textContent = t(S.ui[labels[k]]); });
    });
    [].forEach.call(document.querySelectorAll("[data-ui]"), function (el) { el.textContent = t(S.ui[el.getAttribute("data-ui")]); });
    [].forEach.call(document.querySelectorAll("[data-lang]"), function (el) { el.setAttribute("aria-pressed", String(el.getAttribute("data-lang") === lang)); });
    var pdf = S.config.cv[lang];
    $("cv-open").href = pdf;
    $("cv-download").href = pdf;
    $("cv-download").setAttribute("download", "CV-Patrick-Jusephy-Melo-Ramos-" + lang.toUpperCase() + ".pdf");
  }

  function render() {
    document.documentElement.lang = lang;
    document.title = S.profile.name + " | " + t(S.profile.cvTitle) + " — " + t(S.contacts.location);
    renderHero(); renderExperience(); renderEducation(); renderProjects(); renderSkillsContact(); renderUi();
  }

  /* ---------- idioma ---------- */
  function initialLang() {
    var q = /[?&]lang=(es|en)\b/.exec(location.search);
    if (q) return q[1];
    try { var s = localStorage.getItem("lang"); if (s === "es" || s === "en") return s; } catch (e) {}
    if (S.config.defaultLang === "es" || S.config.defaultLang === "en") return S.config.defaultLang;
    return /^es\b/i.test((navigator.languages && navigator.languages[0]) || navigator.language || "") ? "es" : "en";
  }

  /* ---------- eventos ---------- */
  var cv = $("cv"), frame = cv.querySelector("iframe"), box = $("lightbox");

  function openCv() {
    frame.src = "cv.html?lang=" + lang;
    cv.showModal();
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-lang],[data-open-cv],[data-close],.thumb,.zoom");
    if (e.target === cv || e.target === box) { e.target.close(); return; }
    if (!el) return;
    if (el.hasAttribute("data-lang")) {
      lang = el.getAttribute("data-lang");
      try { localStorage.setItem("lang", lang); } catch (err) {}
      render();
    } else if (el.hasAttribute("data-open-cv")) {
      openCv();
    } else if (el.hasAttribute("data-close")) {
      el.closest("dialog").close();
    } else if (el.classList.contains("thumb")) {
      var p = S.projects[+el.getAttribute("data-p")], m = p.media[+el.getAttribute("data-m")];
      $("view-" + el.getAttribute("data-p")).innerHTML = stageHtml(p, m);
      [].forEach.call(el.parentNode.children, function (b) {
        b.classList.toggle("on", b === el); b.setAttribute("aria-pressed", String(b === el));
      });
    } else if (el.classList.contains("zoom")) {
      var img = box.querySelector("img");
      img.src = el.getAttribute("data-src");
      img.alt = el.getAttribute("data-cap");
      box.querySelector("p").textContent = el.getAttribute("data-cap");
      box.showModal();
    }
  });

  /* Pausa los demás videos cuando uno empieza */
  document.addEventListener("play", function (e) {
    [].forEach.call(document.querySelectorAll("video"), function (v) { if (v !== e.target) v.pause(); });
  }, true);

  lang = initialLang();
  render();

  /* La página se dibuja con JavaScript: si el enlace traía #sección, se salta a ella ahora */
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
