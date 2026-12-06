(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  var desktop = window.matchMedia("(min-width: 761px)");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    toggle.textContent = open ? "Close" : "Menu";
  }

  toggle.addEventListener("click", function (event) {
    var open = toggle.getAttribute("aria-expanded") !== "true";
    setOpen(open);
    if (open && event.detail === 0) {
      var first = nav.querySelector("a");
      if (first) first.focus();
    }
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  desktop.addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();

(function () {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var sections = document.querySelectorAll("#about, #experience, #projects, #more-work");
  if (!sections.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });

  sections.forEach(function (section) {
    section.classList.add("reveal");
    observer.observe(section);
  });
})();

(function () {
  var figures = document.querySelectorAll(".case-hero, .case-covers figure, .case-screens figure, .case-posts figure, .case-gallery figure");
  var zooms = document.querySelectorAll(".more-zoom");
  if (!figures.length && !zooms.length) return;

  var dialog = document.createElement("div");
  dialog.className = "lightbox";
  dialog.hidden = true;
  dialog.innerHTML = '<button type="button" class="lightbox-close">Close</button><img alt="">';
  document.body.appendChild(dialog);

  var lightImg = dialog.querySelector("img");
  var closeButton = dialog.querySelector(".lightbox-close");
  var lastFocus = null;

  function open(img) {
    lightImg.src = img.currentSrc || img.src;
    lightImg.alt = img.alt || "";
    lastFocus = document.activeElement;
    dialog.hidden = false;
    document.body.classList.add("lightbox-open");
    closeButton.focus();
  }

  function close() {
    if (dialog.hidden) return;
    dialog.hidden = true;
    lightImg.removeAttribute("src");
    lightImg.alt = "";
    document.body.classList.remove("lightbox-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  figures.forEach(function (figure) {
    var img = figure.querySelector("img");
    if (!img) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "case-zoom";
    button.setAttribute("aria-label", "Enlarge image: " + (img.getAttribute("alt") || "project image"));
    img.parentNode.insertBefore(button, img);
    button.appendChild(img);
    button.addEventListener("click", function () {
      open(img);
    });
  });

  zooms.forEach(function (card) {
    var img = card.querySelector("img");
    if (!img) return;
    card.addEventListener("click", function () {
      if (!img.naturalWidth || img.hidden) return;
      open(img);
    });
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog || event.target === closeButton) close();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") close();
  });
})();

(function () {
  var videos = document.querySelectorAll(".case-posts video");
  if (!videos.length) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  videos.forEach(function (video) {
    video.muted = true;
    video.defaultMuted = true;
    if (reduce) {
      video.removeAttribute("autoplay");
      video.pause();
    }
  });
})();
