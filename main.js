// Kiwi Washing Group — interactions
(function () {
  // Intro overlay
  var intro = document.querySelector(".intro");
  if (intro) {
    window.addEventListener("load", function () {
      setTimeout(function () { intro.classList.add("done"); }, 900);
    });
    // safety fallback
    setTimeout(function () { intro.classList.add("done"); }, 2200);
  }

  // Nav scroll state
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 30) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.style.display === "flex";
      links.style.display = open ? "" : "flex";
      links.style.flexDirection = "column";
      links.style.position = "absolute";
      links.style.top = "100%";
      links.style.right = "20px";
      links.style.background = "#fff";
      links.style.padding = open ? "" : "1.2rem 1.6rem";
      links.style.borderRadius = "14px";
      links.style.boxShadow = "0 18px 50px -28px rgba(12,38,48,0.45)";
      links.querySelectorAll("a").forEach(function (a) { a.style.color = "#0f2230"; });
    });
  }

  // Hero rotation
  var slides = document.querySelectorAll(".hero-slide");
  if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove("active");
      i = (i + 1) % slides.length;
      slides[i].classList.add("active");
    }, 6000);
  }

  // Reveal on scroll
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
})();
