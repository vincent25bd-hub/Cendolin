document.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // 1. MENU HAMBURGER MOBILE
  // =========================================
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
  }

  // =========================================
  // 2. HERO SLIDER OTOMATIS (HALAMAN HOME)
  // =========================================
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dots .dot");

  if (slides.length > 0 && dots.length > 0) {
    let currentIndex = 0;
    let slideInterval;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
      });
      currentIndex = index;
    }

    function nextSlide() {
      const next = (currentIndex + 1) % slides.length;
      showSlide(next);
    }

    function startAutoSlide() {
      slideInterval = setInterval(nextSlide, 4500);
    }

    function resetAutoSlide() {
      clearInterval(slideInterval);
      startAutoSlide();
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const targetIndex = Number(dot.getAttribute("data-slide"));
        showSlide(targetIndex);
        resetAutoSlide();
      });
    });

    startAutoSlide();
  }

  // =========================================
  // 3. PEMESANAN WHATSAPP OTOMATIS
  // =========================================
  const whatsappNumber = "6285174488584";

  // Tombol "Pesan di Sini" pada masing-masing kartu produk
  const productOrderButtons = document.querySelectorAll(".wa-order-btn");
  productOrderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const productName = btn.getAttribute("data-product") || "Produk Cendolin";
      const productPrice = btn.getAttribute("data-price") || "";
      const priceInfo = productPrice ? ` (${productPrice})` : "";

      const message = `Halo Cendolin, saya mau pesan *${productName}*${priceInfo}. Apakah masih tersedia?`;
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.location.href = waUrl;
    });
  });

  // Tombol "Pesan di Sini" pada banner CTA bawah
  const generalOrderButtons = document.querySelectorAll(".wa-general-btn");
  generalOrderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const message = "Halo Cendolin, saya tertarik dan ingin memesan produk Cendolin. Boleh minta info menunya?";
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.location.href = waUrl;
    });
  });

  // Tombol "Pesan di Sini" pada banner CTA bawah
  const generalOrderButtons = document.querySelectorAll(".wa-general-btn");
  generalOrderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const message = "Halo Cendolin, saya tertarik dan ingin memesan produk Cendolin. Boleh minta info menunya?";
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  });
});
