(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#080a0e" : "#f5f4ef");
    }
  }

  if (window.__initialTheme) {
    applyTheme(window.__initialTheme);
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.setAttribute(
      "aria-label",
      root.getAttribute("data-theme") === "dark"
        ? "切换到浅色模式"
        : "切换到深色模式"
    );
  });

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("guonl-theme", next);
      } catch (e) {}
      btn.setAttribute(
        "aria-label",
        next === "dark" ? "切换到浅色模式" : "切换到深色模式"
      );
    });
  });

  /* ---------- Nav ---------- */
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");

  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Copy code ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var selector = btn.getAttribute("data-copy");
      var block = document.querySelector(selector);
      if (!block) return;
      var text = block.innerText;
      var done = function () {
        var original = btn.innerHTML;
        btn.textContent = "已复制";
        setTimeout(function () {
          btn.innerHTML = original;
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          done();
        } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* ---------- Lightbox ---------- */
  var shots = document.querySelectorAll("[data-zoom]");
  if (shots.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "截图预览");
    box.innerHTML =
      '<button class="lightbox-close" aria-label="关闭">&times;</button><img alt="">';
    document.body.appendChild(box);

    var boxImg = box.querySelector("img");

    function closeBox() {
      box.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    shots.forEach(function (shot) {
      shot.addEventListener("click", function (e) {
        e.preventDefault();
        var img = shot.querySelector("img");
        if (!img) return;
        boxImg.src = img.src;
        boxImg.alt = img.alt || "";
        box.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    });

    box.addEventListener("click", function (e) {
      if (e.target === box || e.target.classList.contains("lightbox-close")) {
        closeBox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeBox();
    });
  }

  /* ---------- Project filters ---------- */
  var filterBar = document.querySelector("[data-filter-bar]");
  if (filterBar) {
    var cards = document.querySelectorAll("[data-category]");
    var countEl = document.querySelector("[data-filter-count]");

    filterBar.addEventListener("click", function (e) {
      var chip = e.target.closest(".filter-chip");
      if (!chip) return;
      var value = chip.getAttribute("data-filter");

      filterBar.querySelectorAll(".filter-chip").forEach(function (c) {
        c.classList.toggle("is-active", c === chip);
      });

      var visible = 0;
      cards.forEach(function (card) {
        var match =
          value === "all" || card.getAttribute("data-category") === value;
        card.classList.toggle("is-hidden", !match);
        if (match) visible++;
      });

      if (countEl) {
        countEl.textContent =
          "显示 " + visible + " / " + cards.length + " 个项目";
      }
    });
  }

  /* ---------- Year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
