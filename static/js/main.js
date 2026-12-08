(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Fullscreen Menu Drawer
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const menuDrawer = document.getElementById("menuDrawer");

  function setMenuOpen(open) {
    if (!menuDrawer || !menuToggle) return;
    menuDrawer.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuToggle && menuDrawer) {
    menuToggle.addEventListener("click", () => setMenuOpen(true));
    menuClose?.addEventListener("click", () => setMenuOpen(false));
    menuDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menuDrawer.hidden) setMenuOpen(false);
    });
  }

  // 2. Hero 3D Cosmic Orbital Eclipse (Three.js + 2D Canvas Fallback)
  function initHeroCosmic3D() {
    const canvas = document.getElementById("hero3dCanvas");
    if (!canvas) return;

    let pointerX = 0;
    let pointerY = 0;
    window.addEventListener("pointermove", (e) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    }, { passive: true });

    if (window.THREE) {
      try {
        const THREE = window.THREE;
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
        camera.position.set(0, 0, 7.5);

        const root = new THREE.Group();
        scene.add(root);

        // Starfield
        const starCount = 420;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
          starPos[i * 3] = (Math.random() - 0.5) * 22;
          starPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
          starPos[i * 3 + 2] = -2 - Math.random() * 10;
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
        const starMat = new THREE.PointsMaterial({
          color: 0xf4f2ee,
          size: 0.045,
          transparent: true,
          opacity: 0.68,
        });
        const stars = new THREE.Points(starGeo, starMat);
        root.add(stars);

        // Eclipse Planet Group (off-center right, matching Orbaical cosmic horizon)
        const planetGroup = new THREE.Group();
        planetGroup.position.set(2.35, -0.35, 0);
        root.add(planetGroup);

        const sphereGeo = new THREE.SphereGeometry(2.65, 64, 64);
        const sphereMat = new THREE.MeshStandardMaterial({
          color: 0x0b0814,
          roughness: 0.55,
          metalness: 0.35,
        });
        const planet = new THREE.Mesh(sphereGeo, sphereMat);
        planetGroup.add(planet);

        // Luminous lavender + electric violet rim lights
        const rimLavender = new THREE.PointLight(0xd8b4fe, 16, 20);
        rimLavender.position.set(-1.6, 2.2, 2.6);
        planetGroup.add(rimLavender);

        const rimPurple = new THREE.PointLight(0x8b5cf6, 12, 18);
        rimPurple.position.set(1.8, -2.1, 2.2);
        planetGroup.add(rimPurple);

        const ambient = new THREE.AmbientLight(0x221a36, 0.85);
        scene.add(ambient);

        // Tilted Glowing Orbital Arcs
        const arc1Geo = new THREE.TorusGeometry(3.45, 0.016, 16, 160);
        const arc1Mat = new THREE.MeshBasicMaterial({
          color: 0xc4b5fd,
          transparent: true,
          opacity: 0.72,
        });
        const arc1 = new THREE.Mesh(arc1Geo, arc1Mat);
        arc1.rotation.set(1.18, 0.42, -0.25);
        planetGroup.add(arc1);

        const arc2Geo = new THREE.TorusGeometry(4.15, 0.01, 12, 160);
        const arc2Mat = new THREE.MeshBasicMaterial({
          color: 0x8b5cf6,
          transparent: true,
          opacity: 0.48,
        });
        const arc2 = new THREE.Mesh(arc2Geo, arc2Mat);
        arc2.rotation.set(1.42, -0.35, 0.45);
        planetGroup.add(arc2);

        const syncSize = () => {
          const parent = canvas.parentElement;
          const w = parent ? parent.clientWidth : window.innerWidth;
          const h = parent ? parent.clientHeight : window.innerHeight;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        syncSize();
        window.addEventListener("resize", syncSize);

        const clock = new THREE.Clock();
        const animate = () => {
          const t = clock.getElapsedTime();
          if (!prefersReducedMotion) {
            stars.rotation.y = t * 0.012;
            arc1.rotation.z = -0.25 + t * 0.035;
            arc2.rotation.z = 0.45 - t * 0.025;
          }
          planetGroup.rotation.y += (pointerX * 0.18 - planetGroup.rotation.y) * 0.05;
          planetGroup.rotation.x += (pointerY * 0.12 - planetGroup.rotation.x) * 0.05;
          renderer.render(scene, camera);
          if (!prefersReducedMotion) requestAnimationFrame(animate);
        };
        animate();
        return;
      } catch {
        // Fallback below
      }
    }

    // Pure-Canvas Cosmic Eclipse Fallback
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.4,
      a: Math.random() * 0.7 + 0.2,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    const renderFallback = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      if (!prefersReducedMotion) tick += 0.008;

      // Stars
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 242, 238, ${s.a})`;
        ctx.fill();
      });

      // Glowing planetary arc on right
      const cx = w * 0.78 + pointerX * 14;
      const cy = h * 0.56 + pointerY * 14;
      const radius = Math.min(w, h) * 0.48;

      const glow = ctx.createRadialGradient(cx - radius * 0.65, cy - radius * 0.35, 10, cx, cy, radius * 1.45);
      glow.addColorStop(0, "rgba(196, 181, 253, 0.52)");
      glow.addColorStop(0.35, "rgba(139, 92, 246, 0.28)");
      glow.addColorStop(1, "rgba(11, 8, 18, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = "#080610";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(196, 181, 253, 0.72)";
      ctx.stroke();

      // Diagonal orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.35 + Math.sin(tick) * 0.03);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.42, radius * 0.34, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(167, 139, 250, 0.42)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      if (!prefersReducedMotion) requestAnimationFrame(renderFallback);
    };
    renderFallback();
  }
  initHeroCosmic3D();

  // 3. Mid-Page Interactive 3D Monolith Sculpture (#mid3dCanvas)
  function initMid3D() {
    const canvas = document.getElementById("mid3dCanvas");
    if (!canvas) return;
    const frame = canvas.parentElement;
    if (!frame) return;

    let dragRotX = 0.25;
    let dragRotY = 0.4;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    frame.addEventListener("pointerdown", (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener("pointerup", () => { isDragging = false; });
    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      dragRotY += (e.clientX - lastX) * 0.01;
      dragRotX += (e.clientY - lastY) * 0.01;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    if (window.THREE) {
      try {
        const THREE = window.THREE;
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
        camera.position.set(0, 0, 5.2);

        const group = new THREE.Group();
        scene.add(group);

        const knotGeo = new THREE.TorusKnotGeometry(1.05, 0.32, 128, 24);
        const knotMat = new THREE.MeshStandardMaterial({
          color: 0x161124,
          roughness: 0.22,
          metalness: 0.85,
        });
        const knot = new THREE.Mesh(knotGeo, knotMat);
        group.add(knot);

        const wireGeo = new THREE.IcosahedronGeometry(1.92, 1);
        const wireMat = new THREE.MeshBasicMaterial({
          color: 0x8b5cf6,
          wireframe: true,
          transparent: true,
          opacity: 0.32,
        });
        const cage = new THREE.Mesh(wireGeo, wireMat);
        group.add(cage);

        const key = new THREE.PointLight(0xffffff, 8, 15);
        key.position.set(3, 3, 4);
        scene.add(key);

        const accentLight = new THREE.PointLight(0x8b5cf6, 12, 15);
        accentLight.position.set(-3, -2, 3);
        scene.add(accentLight);

        const amb = new THREE.AmbientLight(0x404040, 1.2);
        scene.add(amb);

        const syncSize = () => {
          const w = frame.clientWidth;
          const h = frame.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        syncSize();
        window.addEventListener("resize", syncSize);

        const clock = new THREE.Clock();
        const animate = () => {
          const dt = clock.getDelta();
          if (!prefersReducedMotion && !isDragging) {
            dragRotY += dt * 0.42;
          }
          group.rotation.x += (dragRotX - group.rotation.x) * 0.1;
          group.rotation.y += (dragRotY - group.rotation.y) * 0.1;
          cage.rotation.y -= dt * 0.18;
          renderer.render(scene, camera);
          if (!prefersReducedMotion) requestAnimationFrame(animate);
        };
        animate();
        return;
      } catch {
        // Fallback below
      }
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = frame.clientWidth * dpr;
      canvas.height = frame.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = frame.clientWidth;
      const h = frame.clientHeight;
      ctx.clearRect(0, 0, w, h);
      if (!prefersReducedMotion && !isDragging) dragRotY += 0.015;
      const cx = w / 2;
      const cy = h / 2;
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(dragRotY * 0.5 + (i * Math.PI) / 4);
        ctx.beginPath();
        ctx.ellipse(0, 0, 110, 48, 0, 0, Math.PI * 2);
        ctx.strokeStyle = i % 2 === 0 ? "rgba(139, 92, 246, 0.62)" : "rgba(255, 255, 255, 0.28)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
      if (!prefersReducedMotion) requestAnimationFrame(draw);
    };
    draw();
  }
  initMid3D();

  // 4. 3D Pointer Card Tilt
  if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".tilt-3d").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 5.5).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 5. Scroll Reveal & Count-Up Numbers
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  const statFigures = document.querySelectorAll(".stat-figure[data-target]");
  if (statFigures.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const numObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.target || "0");
          const suffix = el.dataset.suffix || "";
          const isFloat = String(el.dataset.target).includes(".");
          const start = performance.now();
          const duration = 950;

          const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            el.textContent = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          numObs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    statFigures.forEach((el) => numObs.observe(el));
  }

  // 6. Services Interactive Dark Tab Switcher
  const tabButtons = document.querySelectorAll(".service-tab-row");
  const svcNum = document.getElementById("svcPreviewNum");
  const svcTitle = document.getElementById("svcPreviewTitle");
  const svcList = document.getElementById("svcPreviewList");
  const svcDesc = document.getElementById("svcActiveDesc");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (svcNum) svcNum.textContent = btn.dataset.num || "";
      if (svcTitle) svcTitle.textContent = btn.dataset.title || "";
      if (svcDesc) svcDesc.textContent = btn.dataset.desc || "";
      if (svcList) {
        const items = (btn.dataset.highlights || "").split("||").filter(Boolean);
        svcList.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
      }
    });
  });

  // 7. Pricing Mode Toggle (Organic Growth vs Full-Funnel + Ads)
  const pricingToggle = document.getElementById("pricingToggle");
  const labelOrganic = document.getElementById("labelOrganic");
  const labelFull = document.getElementById("labelFull");
  const pricingGrids = document.querySelectorAll(".pricing-grid[data-pricing-mode]");

  if (pricingToggle) {
    pricingToggle.addEventListener("click", () => {
      const isFull = pricingToggle.getAttribute("aria-pressed") !== "true";
      pricingToggle.setAttribute("aria-pressed", String(isFull));
      labelOrganic?.classList.toggle("active", !isFull);
      labelFull?.classList.toggle("active", isFull);

      pricingGrids.forEach((grid) => {
        const mode = grid.dataset.pricingMode;
        grid.classList.toggle("is-hidden", isFull ? mode !== "full" : mode !== "organic");
      });
    });
  }

  // Choose Plan -> Prefill Contact Form & WhatsApp Link
  const waDirectBtn = document.getElementById("whatsappDirectBtn");
  const goalInput = document.getElementById("leadGoal");
  const waNumber = window.VAEG_WA_NUMBER || window.VAGUE_WA_NUMBER;
  document.querySelectorAll(".choose-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const planName = btn.dataset.plan || "Growth Plan";
      if (goalInput) {
        goalInput.value = `Interested in ${planName}`;
      }
      if (waDirectBtn && waNumber) {
        const text = `Hi Vaeg! I'm interested in the ${planName} plan for my business.`;
        waDirectBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
      }
    });
  });

  // 8. FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      const panel = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!isOpen));
      if (panel) panel.hidden = isOpen;
    });
  });

  // 9. Contact Brief Form (/api/contact)
  const form = document.getElementById("briefForm");
  const statusEl = document.getElementById("formStatus");

  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.classList.remove("error");
      statusEl.textContent = "Sending brief...";

      const formData = new FormData(form);
      const payload = {
        name: (formData.get("name") || "").toString().trim(),
        brand: (formData.get("brand") || "").toString().trim(),
        goal: (formData.get("goal") || "").toString().trim(),
        contact: (formData.get("contact") || "").toString().trim(),
      };

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          statusEl.classList.add("error");
          statusEl.textContent = data.error || "Please enter your name and WhatsApp or email.";
          return;
        }
        statusEl.textContent = data.message;
        if (waDirectBtn && waNumber) {
          const text = `Hi Vaeg! I'm ${payload.name}${payload.brand ? ` (${payload.brand})` : ""}. Project: ${payload.goal || "Digital Growth"}. Contact: ${payload.contact}`;
          waDirectBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
        }
        form.reset();
      } catch {
        statusEl.classList.add("error");
        statusEl.textContent = "Network error. Please use the WhatsApp button directly.";
      }
    });
  }

  // 10. Footer Newsletter Quick Submit
  const newsForm = document.getElementById("newsletterForm");
  const newsStatus = document.getElementById("newsStatus");
  if (newsForm && newsStatus) {
    newsForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = (document.getElementById("newsEmail")?.value || "").trim();
      if (!email) return;
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: "Newsletter Subscriber", contact: email, goal: "Newsletter" }),
        });
        if (res.ok) {
          newsStatus.textContent = "Subscribed — talk soon.";
          newsForm.reset();
        }
      } catch {
        newsStatus.textContent = "Could not subscribe right now.";
      }
    });
  }
})();
