document.addEventListener("DOMContentLoaded", () => {
  // 1. MENU HAMBURGER MOBILE
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      mainNav.classList.toggle("active");
      mainNav.classList.toggle("open");
      navToggle.classList.toggle("active");
    });

    // Tutup menu otomatis saat area luar diklik
    document.addEventListener("click", (e) => {
      if (!mainNav.contains(e.target) && !navToggle.contains(e.target)) {
        mainNav.classList.remove("active", "open");
        navToggle.classList.remove("active");
      }
    });
  }

  // 2. AUTO SLIDER HERO (3 SLIDE + TITIK INDIKATOR)
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".dot");

  if (slides.length > 0) {
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
      });
      currentSlide = index;
    }

    function nextSlide() {
      const next = (currentSlide + 1) % slides.length;
      showSlide(next);
    }

    function startAutoSlide() {
      slideInterval = setInterval(nextSlide, 4000);
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        clearInterval(slideInterval);
        showSlide(idx);
        startAutoSlide();
      });
    });

    startAutoSlide();
  }

  // 3. PEMESANAN WHATSAPP OTOMATIS (Untuk halaman lain yang memakai class .wa-order-btn / .wa-general-btn)
  const whatsappNumber = "6285174488584";
  const productOrderButtons = document.querySelectorAll(".wa-order-btn");

  productOrderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const productName = btn.getAttribute("data-product") || "Produk Cendolin";
      const productPrice = btn.getAttribute("data-price") ? ` (${btn.getAttribute("data-price")})` : "";
      const message = `Halo Cendolin, saya mau pesan *${productName}*${productPrice}. Apakah masih tersedia?`;
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  });

  const generalOrderButtons = document.querySelectorAll(".wa-general-btn");

  generalOrderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const message = "Halo Cendolin, saya tertarik dan ingin memesan produk Cendolin. Boleh minta info menunya?";
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  });
});
