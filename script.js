/**
 * 藍心虹 (Lan Xin-Hong) | 多媒體視覺設計師作品集
 * Interactive Logic & Micro-animations
 */

// Project Data for Modal Display
const projectsData = {
  project1: {
    title: "NEURAL SYNAPSE 神經交錯 — 3D 動態視覺演繹",
    category: "3D & Motion",
    categoryZh: "3D 動態視覺",
    client: "CyberArt Future Media 展演專案",
    role: "3D 動畫設計師 / 視覺特效總監",
    tools: "Blender 3D, After Effects, Octane Render",
    date: "2026",
    image: "./assets/images/motion.jpg",
    description: "本專案以神經網絡與資訊流動為概念起點，透過液態結晶幾何與高能全息霓虹折射，塑造具未來感的資訊生物體空間。探索數位感官在三維動態中的韻律與光影折射美學，曾於數位新銳藝術季進行沉浸式投影展示。"
  },
  project2: {
    title: "AURORA TECHNOLOGIES 極光智能 — 未來科技品牌識別",
    category: "Branding",
    categoryZh: "品牌識別設計",
    client: "Aurora Tech 智能科技實驗室",
    role: "品牌視覺統籌 / CIS 識別規劃",
    tools: "Adobe Illustrator, Photoshop, Figma",
    date: "2025 - 2026",
    image: "./assets/images/branding.jpg",
    description: "專為前瞻運算實驗室打造的完整視覺識別系統（Visual Identity System）。以極光光譜與光子擴散意象提煉標誌符號，結合暗色系霧面質地與高彩度雷射電漿光彩，呈現高科技、專業與前沿科技的核心價值。"
  },
  project3: {
    title: "AURA FINANCE 智能財務體驗 — 次世代暗色系介面",
    category: "UI/UX",
    categoryZh: "UI/UX 介面設計",
    client: "Aura FinTech 應用開發",
    role: "UI/UX 設計師 / 互動原型架構",
    tools: "Figma, Principle, After Effects",
    date: "2025",
    image: "./assets/images/uiux.jpg",
    description: "運用深邃的深色模式（Dark Mode）搭配精緻毛玻璃質感（Glassmorphism），重構繁雜的資產數據視覺化體系。透過平滑的微交互反饋與發光圖表，降低使用者的認知負擔，營造尊榮且直覺的次世代數位體驗。"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Ambient Dynamic Particle Canvas
  initAmbientCanvas();

  // 2. Navbar Scroll State & Spy
  initNavbar();

  // 3. Project Filtering
  initProjectFilters();

  // 4. Project Modal / Lightbox
  initProjectModal();

  // 5. Contact Form & Toast
  initContactForm();

  // 6. Mobile Menu Toggle
  initMobileMenu();
});

/* Ambient Particle Canvas */
function initAmbientCanvas() {
  const canvas = document.getElementById("ambientCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(width > 768 ? 45 : 20, 50);

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      color: i % 2 === 0 ? "rgba(168, 85, 247," : "rgba(6, 182, 212,",
      alpha: Math.random() * 0.4 + 0.2
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color} ${p.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color + " 0.8)";
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  render();
}

/* Navbar Scroll Effect & Active Link Spy */
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* Project Filtering */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(15px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 200);
        }
      });
    });
  });
}

/* Project Lightbox Modal */
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const projectCards = document.querySelectorAll(".project-card");

  if (!modal || !closeBtn) return;

  projectCards.forEach(card => {
    card.addEventListener("click", () => {
      const projectId = card.getAttribute("data-id");
      const data = projectsData[projectId];
      if (!data) return;

      document.getElementById("modalImg").src = data.image;
      document.getElementById("modalImg").alt = data.title;
      document.getElementById("modalBadge").textContent = data.categoryZh;
      document.getElementById("modalTitle").textContent = data.title;
      document.getElementById("modalDesc").textContent = data.description;
      document.getElementById("modalClient").textContent = data.client;
      document.getElementById("modalRole").textContent = data.role;
      document.getElementById("modalTools").textContent = data.tools;

      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  };

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", e => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

/* Contact Form Simulation & Toast Notification */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const toast = document.getElementById("toastNotice");

  if (!form || !toast) return;

  form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMsg").value.trim();

    if (!name || !email || !message) {
      showToast("⚠️ 請完整填寫姓名、Email 與諮詢內容！", "warning");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = "<span>傳送中... ⏳</span>";
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      form.reset();
      showToast("✨ 感謝您的來信！藍心虹 將儘速與您聯繫。", "success");
    }, 1000);
  });

  function showToast(text, type = "success") {
    const toastText = document.getElementById("toastText");
    if (toastText) toastText.textContent = text;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 4500);
  }
}

/* Mobile Menu Toggle */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
    toggleBtn.textContent = navLinks.classList.contains("mobile-open") ? "✕" : "☰";
  });

  // Close when clicking a link
  navLinks.querySelectorAll(".nav-link, .nav-cta-btn").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      toggleBtn.textContent = "☰";
    });
  });
}
