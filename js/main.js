(function () {
  var filterButtons = document.querySelectorAll(".filter-btn");
  var sections = document.querySelectorAll(".showcase[data-category]");
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightbox-image");
  var lightboxTitle = document.getElementById("lightbox-title");
  var lightboxMeta = document.getElementById("lightbox-meta");
  var lastFocus = null;

  function setFilter(category) {
    filterButtons.forEach(function (button) {
      var active = button.getAttribute("data-filter") === category;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    sections.forEach(function (section) {
      var show = category === "all" || section.getAttribute("data-category") === category;
      section.classList.toggle("is-hidden", !show);
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setFilter(button.getAttribute("data-filter"));
    });
  });

  function openLightbox(trigger) {
    var img = trigger.querySelector("img");
    if (!img) return;
    lastFocus = trigger;
    lightboxImage.src = img.getAttribute("src");
    lightboxImage.alt = img.getAttribute("alt") || "";
    lightboxTitle.textContent = trigger.getAttribute("data-title") || img.getAttribute("alt") || "";
    lightboxMeta.textContent = trigger.getAttribute("data-meta") || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openLightbox(trigger);
    });
  });

  lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
