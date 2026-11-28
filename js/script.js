/* ============================================================
   KEDAI KUE NIA — script.js
   Library dari video TikTok:
   - GSAP + ScrollTrigger → judul muncul per kata saat discroll
   - Lenis → smooth scroll
   (Sesuai tips video: pilih GSAP saja untuk project kecil + Lenis)
   Semua animasi dibungkus pengecekan "kalau library gagal dimuat,
   website tetap tampil normal" — jadi konten tidak pernah hilang.
   ============================================================ */

/* ---------- 1. Lenis smooth scroll ---------- */
let lenis = null;
if (window.Lenis) {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

/* ---------- 2. Klik menu navigasi → scroll halus ke section ---------- */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: -70 }); // -70 supaya tidak tertutup navbar
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
    // Tutup menu HP setelah diklik
    document.getElementById("navLinks").classList.remove("open");
  });
});

/* ---------- 3. GSAP + ScrollTrigger ---------- */
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  // Hubungkan Lenis dengan ScrollTrigger supaya animasi scroll sinkron
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
  }

  /* --- Judul hero muncul PER KATA (prompt dari video: "judul muncul per kata saat discroll") --- */
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    // Pecah judul jadi span per kata
    const words = heroTitle.textContent.trim().split(/\s+/);
    heroTitle.innerHTML = words
      .map(function (w) {
        return (
          '<span class="word"><span class="word-inner">' + w + "</span></span>"
        );
      })
      .join(" ");
    // Animasikan kata satu per satu dari bawah
    gsap.from(".hero-title .word-inner", {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.2,
    });
  }

  // Subjudul + tombol hero muncul halus
  gsap.from(".hero-sub, .hero-cta, .hero-info", {
    y: 30,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: "power2.out",
    delay: 0.6,
  });
  gsap.from(".hero-img", {
    x: 40,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
    delay: 0.3,
  });

  // Semua elemen .reveal muncul saat discroll ke sana
  gsap.utils.toArray(".reveal").forEach(function (el) {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  // Kartu menu muncul satu per satu saat discroll (animasi masuk card)
  gsap.utils.toArray(".menu-card").forEach(function (card, i) {
    gsap.from(card, {
      y: 50,
      opacity: 0,
      duration: 0.7,
      delay: (i % 3) * 0.1,
      ease: "power2.out",
      scrollTrigger: { trigger: card, start: "top 90%" },
    });
  });
}

/* ---------- 4. Navbar berbayang saat discroll ---------- */
const navbar = document.getElementById("navbar");
function onScroll() {
  if (window.scrollY > 10) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
}
window.addEventListener("scroll", onScroll);
onScroll();

/* ---------- 5. Menu hamburger (HP) ---------- */
document.getElementById("hamburger").addEventListener("click", function () {
  document.getElementById("navLinks").classList.toggle("open");
});

/* ---------- 6. Form "Pesan Cepat" → kirim ke WhatsApp ---------- */
/* GANTI nomor di bawah dengan nomor WhatsApp kamu (format: kode negara tanpa +) */
const NOMOR_WA = "/* ============================================================
   KEDAI KUE NIA — script.js
   Library dari video TikTok:
   - GSAP + ScrollTrigger → judul muncul per kata saat discroll
   - Lenis → smooth scroll
   (Sesuai tips video: pilih GSAP saja untuk project kecil + Lenis)
   Semua animasi dibungkus pengecekan "kalau library gagal dimuat,
   website tetap tampil normal" — jadi konten tidak pernah hilang.
   ============================================================ */

/* ---------- 1. Lenis smooth scroll ---------- */
let lenis = null;
if (window.Lenis) {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

/* ---------- 2. Klik menu navigasi → scroll halus ke section ---------- */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: -70 }); // -70 supaya tidak tertutup navbar
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    // Tutup menu HP setelah diklik
    document.getElementById('navLinks').classList.remove('open');
  });
});

/* ---------- 3. GSAP + ScrollTrigger ---------- */
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  // Hubungkan Lenis dengan ScrollTrigger supaya animasi scroll sinkron
  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
  }

  /* --- Judul hero muncul PER KATA (prompt dari video: "judul muncul per kata saat discroll") --- */
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    // Pecah judul jadi span per kata
    const words = heroTitle.textContent.trim().split(/\s+/);
    heroTitle.innerHTML = words
      .map(function (w) { return '<span class="word"><span class="word-inner">' + w + '</span></span>'; })
      .join(' ');
    // Animasikan kata satu per satu dari bawah
    gsap.from('.hero-title .word-inner', {
      yPercent: 110, opacity: 0, duration: 0.9,
      stagger: 0.08, ease: 'power3.out', delay: 0.2
    });
  }

  // Subjudul + tombol hero muncul halus
  gsap.from('.hero-sub, .hero-cta, .hero-info', {
    y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out', delay: 0.6
  });
  gsap.from('.hero-img', { x: 40, opacity: 0, duration: 1, ease: 'power2.out', delay: 0.3 });

  // Semua elemen .reveal muncul saat discroll ke sana
  gsap.utils.toArray('.reveal').forEach(function (el) {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  // Kartu menu muncul satu per satu saat discroll (animasi masuk card)
  gsap.utils.toArray('.menu-card').forEach(function (card, i) {
    gsap.from(card, {
      y: 50, opacity: 0, duration: 0.7, delay: (i % 3) * 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: card, start: 'top 90%' }
    });
  });
}

/* ---------- 4. Navbar berbayang saat discroll ---------- */
const navbar = document.getElementById('navbar');
function onScroll() {
  if (window.scrollY > 10) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}
window.addEventListener('scroll', onScroll);
onScroll();

/* ---------- 5. Menu hamburger (HP) ---------- */
document.getElementById('hamburger').addEventListener('click', function () {
  document.getElementById('navLinks').classList.toggle('open');
});

/* ---------- 6. Form "Pesan Cepat" → kirim ke WhatsApp ---------- */
/* GANTI nomor di bawah dengan nomor WhatsApp kamu (format: kode negara tanpa +) */
const NOMOR_WA = '6285758981324';

document.getElementById('orderForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const pesanan = document.getElementById('pesanan').value.trim();
  const catatan = document.getElementById('catatan').value.trim();
  let pesan = 'Halo Kedai Kue Nia, saya ' + nama + ' mau pesan: ' + pesanan;
  if (catatan) pesan += '. Catatan: ' + catatan;
  window.open('https://wa.me/' + NOMOR_WA + '?text=' + encodeURIComponent(pesan), '_blank');
});

/* ---------- 7. Tahun di footer otomatis ---------- */"

document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const pesanan = document.getElementById("pesanan").value.trim();
  const catatan = document.getElementById("catatan").value.trim();
  let pesan = "Halo Kedai Kue Nia, saya " + nama + " mau pesan: " + pesanan;
  if (catatan) pesan += ". Catatan: " + catatan;
  window.open(
    "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(pesan),
    "_blank",
  );
});

/* ---------- 7. Tahun di footer otomatis ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
