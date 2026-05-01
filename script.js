/* ============================================================
   AIDEN COLE STUDIO PORTFOLIO — script.js
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ============================================================
     ELEMENT SELECTORS
     ============================================================ */
  const cursor = document.getElementById("cursor");
  const cursorRing = document.getElementById("cursorRing");
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const year = document.getElementById("year");

  const revealEls = document.querySelectorAll(".reveal");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  const videoItems = document.querySelectorAll(".video-item");
  const videoModal = document.getElementById("videoModal");
  const closeVideo = document.getElementById("closeVideo");
  const portfolioVideo = document.getElementById("portfolioVideo");

  videoItems.forEach(item=>{
  item.addEventListener("click", ()=>{
    youtubeFrame.src = item.dataset.video;
    videoModal.classList.add("show");
  });
});

closeVideo.addEventListener("click", ()=>{
  videoModal.classList.remove("show");
  youtubeFrame.src = "";
});


  /* ============================================================
     CURRENT YEAR
     ============================================================ */
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* ============================================================
     CUSTOM CURSOR
     ============================================================ */
  if (cursor && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursor.style.left = mouseX + "px";
      cursor.style.top = mouseY + "px";
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      cursorRing.style.left = ringX + "px";
      cursorRing.style.top = ringY + "px";

      requestAnimationFrame(animateRing);
    }

    animateRing();

    // Hover effect
    const hoverTargets = document.querySelectorAll(
      "a, button, .portfolio-item, .service-card"
    );

    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
        cursorRing.classList.add("hover");
      });

      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
        cursorRing.classList.remove("hover");
      });
    });
  }

  /* ============================================================
     NAVBAR SCROLL EFFECT
     ============================================================ */
  function handleNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleNavbar);
  handleNavbar();

  /* ============================================================
     MOBILE MENU
     ============================================================ */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      mobileMenu.classList.toggle("open");
    });

    // Close menu when clicking link
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        mobileMenu.classList.remove("open");
      });
    });
  }

  /* ============================================================
     SCROLL REVEAL
     ============================================================ */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealEls.forEach((el) => observer.observe(el));

  /* ============================================================
     PORTFOLIO FILTER
     ============================================================ */
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // active button
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      portfolioItems.forEach((item) => {
        const tag = item.dataset.tag;

        if (filter === "all" || filter === tag) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  /* ============================================================
     SMOOTH CLOSE MOBILE MENU ON RESIZE
     ============================================================ */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      hamburger.classList.remove("open");
      mobileMenu.classList.remove("open");
    }
  });
});

