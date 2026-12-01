/**
 * ============================================================
 * CONFIGURAÇÃO DO PORTFÓLIO — BENTO ROCHA
 * Edite apenas os campos abaixo para atualizar seus contatos
 * e o link do Vídeo Pitch no site e no currículo.
 * ============================================================
 */
const PROFILE_CONFIG = {
  name: "Bento Rocha",
  city: "Palmas — TO",
  email: "bento.rocha@exemplo.com", // Troque pelo seu e-mail profissional
  phone: "(63) 9XXXX-XXXX",         // Opcional: troque pelo seu telefone/WhatsApp
  github: "https://github.com/bentoXR",
  linkedin: "",                     // Opcional: cole sua URL do LinkedIn se desejar
  pitchVideoUrl: "",                // Cole aqui o link do YouTube ("Não listado") ou Google Drive
};

function applyProfileConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key && PROFILE_CONFIG[key]) {
      el.textContent = PROFILE_CONFIG[key];
    }
  });

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (key && PROFILE_CONFIG[key]) {
      el.setAttribute("href", PROFILE_CONFIG[key]);
    }
  });
}

function resolveVideoEmbed(rawUrl) {
  const url = (rawUrl || "").trim();
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      if (id) return { embedUrl: `https://www.youtube.com/embed/${id}`, directUrl: url };
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/")[2];
        if (id) return { embedUrl: `https://www.youtube.com/embed/${id}`, directUrl: url };
      }
      const id = parsed.searchParams.get("v");
      if (id) return { embedUrl: `https://www.youtube.com/embed/${id}`, directUrl: url };
      if (parsed.pathname.startsWith("/embed/")) {
        return { embedUrl: url, directUrl: url };
      }
    }

    if (host === "drive.google.com") {
      const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (match && match[1]) {
        return {
          embedUrl: `https://drive.google.com/file/d/${match[1]}/preview`,
          directUrl: url,
        };
      }
    }

    return { embedUrl: null, directUrl: url };
  } catch {
    return null;
  }
}

function renderPitchSection() {
  const container = document.getElementById("pitch-container");
  if (!container) return;

  const video = resolveVideoEmbed(PROFILE_CONFIG.pitchVideoUrl);

  if (video && video.embedUrl) {
    container.innerHTML = `
      <div class="card-header">
        <span class="mono-tag">APRESENTAÇÃO EM VÍDEO · 1 A 2 MINUTOS</span>
        <h3>Pitch Profissional — Bento Rocha</h3>
      </div>
      <div class="pitch-embed-wrap">
        <iframe
          src="${video.embedUrl}"
          title="Vídeo Pitch de Apresentação Profissional — Bento Rocha"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
      <div class="project-links">
        <a class="btn btn-primary btn-sm" href="${video.directUrl}" target="_blank" rel="noopener noreferrer">
          Assistir em nova aba ↗
        </a>
      </div>
    `;
    return;
  }

  if (video && video.directUrl) {
    container.innerHTML = `
      <div class="pitch-placeholder">
        <div>
          <span class="mono-tag">VÍDEO PITCH PUBLICADO</span>
          <h3>Apresentação Profissional — Bento Rocha</h3>
          <p>Clique abaixo para assistir ao vídeo de apresentação pessoal (1 a 2 minutos).</p>
        </div>
        <div class="project-links">
          <a class="btn btn-primary btn-sm" href="${video.directUrl}" target="_blank" rel="noopener noreferrer">
            Assistir ao Vídeo Pitch ↗
          </a>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="pitch-placeholder">
      <div>
        <span class="mono-tag">ESPAÇO PRONTO PARA O VÍDEO PITCH</span>
        <h3>Vídeo em Gravação (1 a 2 minutos)</h3>
        <p>
          Assim que gravar e subir o vídeo (YouTube como <strong>Não listado</strong> ou Google Drive), cole o link em
          <code>pitchVideoUrl</code> no arquivo <code>app.js</code> para ativar o player automaticamente aqui.
        </p>
      </div>
      <ul class="pitch-checklist">
        <li>Duração ideal: entre <strong>1 min e 2 min</strong> com áudio e imagem nítidos.</li>
        <li>Apresentar nome, 2º ano EMI (IFTO), qualidades, conquistas (CRF-TO, Poker Room, Curso de I.A.) e objetivo futuro.</li>
        <li>Testar o link em uma <strong>aba anônima</strong> antes da entrega para garantir acesso sem pedir permissão.</li>
      </ul>
    </div>
  `;
}

function setupThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

function setupPrintButtons() {
  ["print-cv-btn", "print-cv-btn-2"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", () => window.print());
    }
  });
}

function setupCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const feedback = document.getElementById("copy-feedback");
  if (!btn || !feedback) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.email);
      feedback.textContent = "Copiado!";
      setTimeout(() => {
        feedback.textContent = "Copiar";
      }, 1800);
    } catch {
      feedback.textContent = PROFILE_CONFIG.email;
    }
  });
}

function setupScriptToggle() {
  const btn = document.getElementById("toggle-script-btn");
  const box = document.getElementById("full-script-box");
  if (!btn || !box) return;

  btn.addEventListener("click", () => {
    const isHidden = box.hasAttribute("hidden");
    if (isHidden) {
      box.removeAttribute("hidden");
      btn.setAttribute("aria-expanded", "true");
      btn.textContent = "Ocultar fala completa";
    } else {
      box.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "Ler fala completa na tela";
    }
  });
}

function setupActiveNavHighlight() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === activeId);
        });
      }
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener("DOMContentLoaded", () => {
  applyProfileConfig();
  renderPitchSection();
  setupThemeToggle();
  setupPrintButtons();
  setupCopyEmail();
  setupScriptToggle();
  setupActiveNavHighlight();
});
