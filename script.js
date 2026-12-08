/* =====================================================================
   CUSTOM JAVASCRIPT — PORTOFOLIO FANNY ARYA YUSUF
   1. Kamus & Pengalih 2 Bahasa (ID / EN)
   2. Modal Lightbox Sertifikat (sertif.jpeg)
   3. Salin Email ke Clipboard tanpa alert()
   4. Active Scrollspy Menu Navigasi
===================================================================== */

/**
 * Kamus terjemahan 2 bahasa: Bahasa Indonesia (id) & Bahasa Inggris (en).
 */
const translations = {
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang Saya",
    nav_projects: "Proyek",
    nav_skills: "Keahlian",
    nav_certificates: "Sertifikat",
    nav_contact: "Kontak",

    hero_welcome: "Selamat Datang",
    hero_subtitle: "Pelajar SMKN 1 Blitar — Teknik Jaringan Komputer dan Telekomunikasi (TJKT) & Web Enthusiast",
    hero_desc: "Membangun fondasi kuat di bidang infrastruktur jaringan komputer, administrasi server, dan pengembangan aplikasi web yang fungsional serta modern.",
    hero_btn_project: "Lihat Proyek Saya",
    hero_btn_contact: "Hubungi Saya",

    about_badge: "Tentang Saya",
    about_title: "Mengenal Lebih Dekat Fanny Arya Yusuf",
    about_p1: "Halo! Saya <strong class='text-accent'>Fanny Arya Yusuf</strong>, seorang pelajar aktif di <strong class='text-accent'>SMKN 1 Blitar</strong> yang menempuh pendidikan pada kompetensi keahlian <strong class='text-accent'>TJKT (Teknik Jaringan Komputer dan Telekomunikasi)</strong>.",
    about_p2: "Saya memiliki ketertarikan mendalam pada bagaimana perangkat saling terhubung melalui jaringan komputer serta bagaimana perangkat lunak web dibangun untuk mempermudah aktivitas sehari-hari—seperti pengembangan sistem pencatatan transaksi kasir dan konfigurasi infrastruktur jaringan.",
    about_school_label: "Sekolah",
    about_major_label: "Jurusan",
    about_loc_label: "Lokasi",

    proj_badge: "Portofolio Karya",
    proj_title: "Proyek Yang Pernah Dibuat",
    proj_subtitle: "Implementasi logika pemrograman dan antarmuka pengguna yang bersih untuk menyelesaikan kebutuhan nyata.",
    proj_category: "Aplikasi Point of Sale (POS)",
    proj_kasir_title: "Aplikasi Sistem Kasir (Point of Sale)",
    proj_kasir_desc: "Aplikasi kasir yang dirancang untuk mempermudah proses transaksi penjualan, perhitungan total belanja secara otomatis, pengelolaan daftar produk, serta pencetakan struk pembayaran dengan antarmuka yang cepat dan mudah digunakan.",
    proj_feat_1: "Perhitungan total harga & kembalian otomatis",
    proj_feat_2: "Manajemen data barang dan stok masuk/keluar",
    proj_feat_3: "Tampilan bersih dan responsif untuk kasir",

    skill_badge: "Kompetensi Teknis",
    skill_title: "Keahlian & Kemampuan",
    skill_subtitle: "Keterampilan praktis di bidang teknik jaringan komputer dan pengembangan web yang terus saya asah di SMKN 1 Blitar.",
    skill_1_title: "Jaringan Komputer & MikroTik",
    skill_1_desc: "Konfigurasi dasar router, manajemen IP address, subnetting, serta pengaturan jaringan lokal (LAN/WLAN).",
    skill_2_title: "Administrasi Server & Linux",
    skill_2_desc: "Pengoperasian perintah dasar Linux CLI, manajemen hak akses file, dan konfigurasi layanan server dasar.",
    skill_3_title: "Hardware & Troubleshooting",
    skill_3_desc: "Perakitan perangkat komputer, instalasi sistem operasi, dan diagnosa gangguan perangkat keras maupun lunak.",
    skill_4_title: "HTML5, CSS3 & Bootstrap",
    skill_4_desc: "Penyusunan struktur halaman web semantik dan tata letak responsif yang rapi di berbagai ukuran layar.",
    skill_5_title: "JavaScript Dasar & Interaktivitas",
    skill_5_desc: "Penerapan logika aplikasi web interaktif, manipulasi DOM, dan perhitungan transaksi otomatis.",
    skill_6_title: "Instalasi & Topologi Jaringan",
    skill_6_desc: "Perancangan topologi jaringan, crimping kabel UTP (Straight & Cross), serta pengujian konektivitas.",

    cert_badge: "Pencapaian",
    cert_title: "Sertifikat & Penghargaan",
    cert_subtitle: "Bukti partisipasi pelatihan, uji kompetensi, dan pengembangan diri di bidang teknologi.",
    cert_zoom: "Klik untuk Memperbesar",
    cert_card_title: "Sertifikat Kompetensi & Pelatihan",
    cert_card_desc: "Diberikan kepada Fanny Arya Yusuf — Pelajar SMKN 1 Blitar (TJKT)",
    cert_btn_view: "Lihat Penuh",
    modal_cert_title: "Pratinjau Sertifikat — Fanny Arya Yusuf",

    contact_badge: "Mari Terhubung",
    contact_title: "Hubungi Saya",
    contact_subtitle: "Tertarik berdiskusi seputar jaringan komputer, proyek web, atau kolaborasi lainnya? Silakan hubungi melalui kontak di bawah ini.",
    contact_send_email: "Kirim",
    contact_visit_ig: "Kunjungi",
    copy_success: "Alamat email aryayusuf556@gmail.com berhasil disalin!",

    footer_text: "Pelajar SMKN 1 Blitar — Teknik Jaringan Komputer dan Telekomunikasi (TJKT)"
  },
  en: {
    nav_home: "Home",
    nav_about: "About Me",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_certificates: "Certificates",
    nav_contact: "Contact",

    hero_welcome: "Welcome",
    hero_subtitle: "Student at SMKN 1 Blitar — Computer and Network Engineering (TJKT) & Web Enthusiast",
    hero_desc: "Building a strong foundation in computer network infrastructure, server administration, and clean, functional web application development.",
    hero_btn_project: "View My Projects",
    hero_btn_contact: "Contact Me",

    about_badge: "About Me",
    about_title: "Get to Know Fanny Arya Yusuf",
    about_p1: "Hello! I am <strong class='text-accent'>Fanny Arya Yusuf</strong>, an active student at <strong class='text-accent'>SMKN 1 Blitar</strong> majoring in <strong class='text-accent'>TJKT (Computer and Network Engineering)</strong>.",
    about_p2: "I have a strong passion for how devices communicate over computer networks and how web software is engineered to simplify daily operations—such as building point-of-sale cashier systems and configuring network infrastructures.",
    about_school_label: "School",
    about_major_label: "Major",
    about_loc_label: "Location",

    proj_badge: "Featured Work",
    proj_title: "Projects I Have Built",
    proj_subtitle: "Practical implementation of programming logic and clean user interfaces to solve real-world needs.",
    proj_category: "Point of Sale (POS) Application",
    proj_kasir_title: "Cashier System Application (Point of Sale)",
    proj_kasir_desc: "A cashier application designed to streamline sales transactions, automatic total calculation, product inventory management, and receipt generation with a fast and intuitive interface.",
    proj_feat_1: "Automatic total price & change calculation",
    proj_feat_2: "Product catalog and stock management",
    proj_feat_3: "Clean and responsive cashier interface",

    skill_badge: "Technical Competencies",
    skill_title: "Skills & Capabilities",
    skill_subtitle: "Practical skills in computer network engineering and web development that I continuously sharpen at SMKN 1 Blitar.",
    skill_1_title: "Computer Networking & MikroTik",
    skill_1_desc: "Basic router configuration, IP address management, subnetting, and local area network (LAN/WLAN) setup.",
    skill_2_title: "Server Administration & Linux",
    skill_2_desc: "Operating basic Linux CLI commands, file permission management, and foundational server services.",
    skill_3_title: "Hardware & Troubleshooting",
    skill_3_desc: "PC assembly, operating system installation, and diagnosing hardware or software issues.",
    skill_4_title: "HTML5, CSS3 & Bootstrap",
    skill_4_desc: "Writing semantic web structures and clean responsive layouts across various screen sizes.",
    skill_5_title: "Basic JavaScript & Interactivity",
    skill_5_desc: "Implementing interactive web logic, DOM manipulation, and automated transaction calculations.",
    skill_6_title: "Network Installation & Topology",
    skill_6_desc: "Network topology design, UTP cable crimping (Straight & Cross), and connectivity testing.",

    cert_badge: "Achievements",
    cert_title: "Certificates & Recognition",
    cert_subtitle: "Proof of training participation, competency assessments, and continuous growth in technology.",
    cert_zoom: "Click to Enlarge",
    cert_card_title: "Competency & Training Certificate",
    cert_card_desc: "Awarded to Fanny Arya Yusuf — Student at SMKN 1 Blitar (TJKT)",
    cert_btn_view: "Full View",
    modal_cert_title: "Certificate Preview — Fanny Arya Yusuf",

    contact_badge: "Let's Connect",
    contact_title: "Contact Me",
    contact_subtitle: "Interested in discussing computer networks, web projects, or collaborations? Feel free to reach out via the contacts below.",
    contact_send_email: "Send",
    contact_visit_ig: "Visit",
    copy_success: "Email address aryayusuf556@gmail.com copied to clipboard!",

    footer_text: "Student at SMKN 1 Blitar — Computer and Network Engineering (TJKT)"
  }
};

/**
 * Mengubah bahasa seluruh antarmuka website antara 'id' dan 'en'.
 * @param {string} lang - Kode bahasa ('id' atau 'en')
 */
function setLanguage(lang) {
  if (!translations[lang]) return;

  document.documentElement.lang = lang;
  document.getElementById("btn-lang-id").classList.toggle("active", lang === "id");
  document.getElementById("btn-lang-en").classList.toggle("active", lang === "en");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

/**
 * Membuka lightbox sertifikat ukuran penuh.
 */
function openCertModal() {
  document.getElementById("certLightbox").classList.add("open");
}

/**
 * Menutup lightbox sertifikat saat klik backdrop atau tombol tutup.
 * @param {Event} [event] - Event klik opsional
 */
function closeCertModal(event) {
  const overlay = document.getElementById("certLightbox");
  if (!event || event.target === overlay) {
    overlay.classList.remove("open");
  }
}

/**
 * Menyalin alamat email ke clipboard tanpa alert().
 */
function copyEmail() {
  const emailText = "aryayusuf556@gmail.com";

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(emailText).catch(() => fallbackCopy(emailText));
  } else {
    fallbackCopy(emailText);
  }

  const feedbackEl = document.getElementById("copyFeedback");
  feedbackEl.style.display = "block";
  setTimeout(() => {
    feedbackEl.style.display = "none";
  }, 3500);
}

/**
 * Fallback penyalinan teks untuk browser lama atau konteks non-HTTPS.
 * @param {string} text - Teks yang akan disalin
 */
function fallbackCopy(text) {
  const tempInput = document.createElement("input");
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand("copy");
  document.body.removeChild(tempInput);
}

/**
 * Menandai tautan navbar yang aktif saat halaman di-scroll.
 */
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-menu-link");
  const sections = document.querySelectorAll("header[id], section[id]");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 130) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });
});
