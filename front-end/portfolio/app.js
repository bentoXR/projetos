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
  pitchVideoUrl: "./video/pitch-bento.mp4",
  pitchPosterUrl: "./img/pitch-poster.jpg",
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

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { type: "native", directUrl: url };
  }

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      if (id) return { type: "embed", embedUrl: `https://www.youtube.com/embed/${id}`, directUrl: url };
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/")[2];
        if (id) return { type: "embed", embedUrl: `https://www.youtube.com/embed/${id}`, directUrl: url };
      }
      const id = parsed.searchParams.get("v");
      if (id) return { type: "embed", embedUrl: `https://www.youtube.com/embed/${id}`, directUrl: url };
      if (parsed.pathname.startsWith("/embed/")) {
        return { type: "embed", embedUrl: url, directUrl: url };
      }
    }

    if (host === "drive.google.com") {
      const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (match && match[1]) {
        return {
          type: "embed",
          embedUrl: `https://drive.google.com/file/d/${match[1]}/preview`,
          directUrl: url,
        };
      }
    }

    return { type: "link", embedUrl: null, directUrl: url };
  } catch {
    return null;
  }
}

function renderPitchSection() {
  const container = document.getElementById("pitch-container");
  if (!container) return;

  const video = resolveVideoEmbed(PROFILE_CONFIG.pitchVideoUrl);

  if (video && video.type === "native") {
    const posterAttr = PROFILE_CONFIG.pitchPosterUrl ? ` poster="${PROFILE_CONFIG.pitchPosterUrl}"` : "";
    container.innerHTML = `
      <div class="pitch-player-head">
        <h3>Vídeo de Apresentação — Bento Rocha</h3>
        <span class="evidence-tech">MP4 · 720p · Acesso Público</span>
      </div>
      <div class="pitch-video-stage">
        <video
          class="pitch-video-el"
          controls
          playsinline
          preload="metadata"${posterAttr}
        >
          <source src="${video.directUrl}" type="video/mp4" />
          Seu navegador não suporta reprodução de vídeo HTML5.
        </video>
      </div>
      <div class="evidence-links">
        <a class="btn btn-primary btn-sm" href="${video.directUrl}" target="_blank" rel="noopener noreferrer">
          Abrir vídeo em nova aba ↗
        </a>
        <a class="btn btn-outline btn-sm" href="${video.directUrl}" download="Pitch_Bento_Rocha_IFTO.mp4">
          Baixar MP4
        </a>
      </div>
    `;
    return;
  }

  if (video && video.embedUrl) {
    container.innerHTML = `
      <h3>Vídeo de Apresentação — Bento Rocha</h3>
      <div class="pitch-embed-wrap">
        <iframe
          src="${video.embedUrl}"
          title="Vídeo Pitch de Apresentação Profissional — Bento Rocha"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
      <div class="evidence-links">
        <a class="btn btn-primary btn-sm" href="${video.directUrl}" target="_blank" rel="noopener noreferrer">
          Abrir vídeo em nova aba ↗
        </a>
      </div>
    `;
    return;
  }

  if (video && video.directUrl) {
    container.innerHTML = `
      <div class="pitch-placeholder">
        <h3>Vídeo Pitch Publicado</h3>
        <p>Clique no botão abaixo para assistir à apresentação profissional (1 a 2 minutos).</p>
        <div class="evidence-links">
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
      <h3>Espaço Pronto para o Vídeo Pitch (1 a 2 minutos)</h3>
      <p>
        Após gravar e hospedar o vídeo no YouTube (<strong>Não listado</strong>), Google Drive ou Canva, cole o link em
        <code>pitchVideoUrl</code> no arquivo <code>app.js</code> para o player aparecer automaticamente aqui.
      </p>
      <ul class="pitch-checklist">
        <li><strong>Conteúdo obrigatório:</strong> nome, ano/série (2º ano EMI — IFTO), principais qualidades, conquistas (CRF-TO, Poker Room, Curso de I.A.) e o que busca para o futuro.</li>
        <li><strong>Duração:</strong> respeitar o intervalo de <strong>1 a 2 minutos</strong> com postura segura e áudio nítido.</li>
        <li><strong>Verificação:</strong> testar o link em uma <strong>aba anônima</strong> para garantir que o professor consiga assistir sem pedir permissão.</li>
      </ul>
    </div>
  `;
}

function setupThemeToggle() {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme-v2");

  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  } else {
    root.setAttribute("data-theme", "light");
  }

  ["theme-toggle", "theme-toggle-mobile"].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme-v2", next);
    });
  });
}

function setupPrintButtons() {
  ["print-cv-btn", "print-cv-btn-2", "print-cv-btn-mobile"].forEach((id) => {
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
      btn.textContent = "Ocultar texto completo";
    } else {
      box.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "Ver texto completo da fala";
    }
  });
}

function setupActiveNavHighlight() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const stageIds = ["etapa-1", "etapa-2", "etapa-3", "etapa-4", "etapa-5", "etapa-6"];
  const sections = stageIds.map((id) => document.getElementById(id)).filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const activeHref = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
        });
      }
    },
    { rootMargin: "-20% 0px -60% 0px", threshold: 0.01 }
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
