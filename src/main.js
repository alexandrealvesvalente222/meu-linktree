import "./styles.css";
import {
  education,
  events,
  experience,
  homeLinks,
  masterset,
  projects,
  research,
  site,
  skills,
  socials,
  workHighlights,
} from "./content.js";

const icons = {
  resume: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="2.2"/><circle cx="12" cy="9.2" r="2.1"/><path d="M8.7 16.1c.7-1.7 1.9-2.5 3.3-2.5s2.6.8 3.3 2.5"/><path d="M9.2 18.4h5.6"/></svg>`,
  building: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20.5h16"/><path d="M6.2 20.5V8.2h11.6v12.3"/><path d="M9 8.2V5.2h6v3"/><path d="M9.2 11.4h1.6M13.2 11.4h1.6M9.2 14.6h1.6M13.2 14.6h1.6"/><path d="M11 20.5v-3.2h2v3.2"/></svg>`,
  book: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.2c-1.3-1.3-3.1-2-5.2-2H4.5v13.4h2.6c2 0 3.7.6 4.9 1.8"/><path d="M12 7.2c1.3-1.3 3.1-2 5.2-2h2.3v13.4h-2.6c-2 0-3.7.6-4.9 1.8"/><path d="M12 7.2v13.2"/></svg>`,
  binder: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14.5" height="17" rx="2"/><path d="M9.2 3.5v17"/><circle cx="7.1" cy="8" r="0.7" fill="currentColor" stroke="none"/><circle cx="7.1" cy="12" r="0.7" fill="currentColor" stroke="none"/><circle cx="7.1" cy="16" r="0.7" fill="currentColor" stroke="none"/><path d="M12.2 9.2h4.4M12.2 12h4.4M12.2 14.8h3.2"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6.4 9H3.7v11.2h2.7V9ZM5 3.8A1.6 1.6 0 1 0 5 7a1.6 1.6 0 0 0 0-3.2ZM20.3 13.3c0-3-1.6-4.4-3.8-4.4a3.3 3.3 0 0 0-3 1.6V9h-2.7v11.2h2.7v-6.1c0-1.6.8-2.6 2.2-2.6 1.3 0 2 1 2 2.6v6.1h2.6v-6.9Z"/></svg>`,
  lattes: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19.5V6.5A2.5 2.5 0 0 1 7.5 4H19v15.5H7.5A2.5 2.5 0 0 1 5 17"/><path d="M8 8h8M8 12h6"/></svg>`,
  github: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.5A9.5 9.5 0 0 0 9 21c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>`,
  chevron: `<svg class="chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>`,
};

const page = document.body.dataset.page;

function avatarMarkup() {
  if (site.photo) {
    return `<img src="${site.photo}" alt="Foto de ${site.name}" />`;
  }
  return site.initials;
}

function roleMarkup() {
  return site.role.replace(", ", ",<br />");
}

function bioMarkup() {
  return site.bio.replaceAll("\n", "<br />");
}

function renderHome() {
  const root = document.querySelector("#app");
  root.innerHTML = `
    <header class="hero">
      <div class="avatar">${avatarMarkup()}</div>
      <h1>${site.name}</h1>
      <p class="role">${roleMarkup()}</p>
      <p class="lead">${bioMarkup()}</p>
      <a class="handle" href="${site.links.instagram}" target="_blank" rel="noopener noreferrer">${site.handle}</a>
    </header>
    <nav class="stack" aria-label="Links principais">
      ${homeLinks
        .map(
          (item, index) => `
            <a class="link-card" href="${item.href}" style="--i:${index + 1}">
              <span class="icon-tile">${icons[item.icon]}</span>
              <span>
                <strong>${item.title}</strong>
                <span class="detail">${item.detail}</span>
              </span>
              ${icons.chevron}
            </a>
          `,
        )
        .join("")}
    </nav>
    <nav class="social" aria-label="Redes e contato">
      ${socials
        .map(
          (item, index) => `
            <a href="${item.href}" style="--i:${index + 5}" ${item.href.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'} aria-label="${item.label}">
              ${icons[item.icon]}
            </a>
          `,
        )
        .join("")}
    </nav>
    <a class="contact-email" href="mailto:${site.email}">${site.email}</a>
    <a class="contact-email secondary" href="mailto:${site.personalEmail}">${site.personalEmail}</a>
    <p class="footer-note">${site.location}</p>
  `;
}

function shell(title, content, options = {}) {
  const hero = options.portrait
    ? `
    <header class="hero profile-hero">
      <div class="avatar">${avatarMarkup()}</div>
      <div class="profile-copy">
        <p class="kicker">${site.name}</p>
        <h1>${title}</h1>
        <p class="role">${roleMarkup()}</p>
      </div>
    </header>`
    : `
    <header class="hero" style="text-align:left">
      <p class="kicker">${site.name}</p>
      <h1>${title}</h1>
    </header>`;

  return `
    <div class="topbar">
      <a class="back" href="/">← Voltar</a>
      <a class="brand-mini" href="/">${site.shortName}</a>
    </div>
    ${hero}
    ${content}
  `;
}

function renderCurriculo() {
  document.querySelector("#app").innerHTML = shell(
    "Currículo",
    `
      <section class="panel" style="--i:0">
        <p>${site.about}</p>
        <div class="actions">
          <a class="button" href="${site.links.lattes}" target="_blank" rel="noopener noreferrer">Ver Lattes</a>
          <a class="button secondary" href="${site.links.linkedin}" target="_blank" rel="noopener noreferrer">Ver LinkedIn</a>
        </div>
      </section>
      <section class="section">
        <h2>Experiência</h2>
        <div class="timeline">
          ${experience
            .map(
              (item, index) => `
                <article class="timeline-item" style="--i:${index + 1}">
                  <div class="meta"><span>${item.period}</span></div>
                  <h3>${item.role}</h3>
                  <p class="place">${item.place}</p>
                  <p>${item.detail}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="section">
        <h2>Formação</h2>
        <div class="timeline">
          ${education
            .map(
              (item, index) => `
                <article class="timeline-item" style="--i:${index + 1}">
                  <div class="meta"><span>${item.period}</span></div>
                  <h3>${item.title}</h3>
                  <p class="place">${item.place}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="section">
        <h2>Competências</h2>
        <div class="chips">
          ${skills.map((skill) => `<span class="chip">${skill}</span>`).join("")}
        </div>
      </section>
    `,
    { portrait: true },
  );
}

function renderTrabalho() {
  document.querySelector("#app").innerHTML = shell(
    "Trabalho",
    `
      <section class="stack">
        ${workHighlights
          .map(
            (item, index) => `
              <article class="panel" style="--i:${index}">
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </article>
            `,
          )
          .join("")}
      </section>
      <section class="section">
        <h2>Participações em eventos</h2>
        <div class="timeline">
          ${events
            .map(
              (item, index) => `
                <article class="timeline-item" style="--i:${index}">
                  <div class="meta"><span>${item.period}</span><span>${item.role}</span></div>
                  <h3>${item.title}</h3>
                  <p class="place">${item.place}</p>
                  <p>${item.detail}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="section">
        <h2>Projetos em destaque</h2>
        <div class="project-grid">
          ${projects
            .map(
              (item, index) => `
                <article class="project" style="--i:${index}">
                  <span class="tag">${item.tag}</span>
                  <h3>${item.name}</h3>
                  <p>${item.text}</p>
                  ${
                    item.href
                      ? `<a href="${item.href}" ${item.internal ? "" : 'target="_blank" rel="noopener noreferrer"'}>
                    ${item.internal ? "Ver página" : "Abrir projeto"}
                  </a>`
                      : `<p class="place">Repositório privado</p>`
                  }
                </article>
              `,
            )
            .join("")}
        </div>
        <p class="notice">Parte dos repositórios é privada por conter dados de projetos públicos. Demonstrações podem ser combinadas pelo e-mail <a href="mailto:${site.email}">${site.email}</a>.</p>
      </section>
    `,
  );
}

function renderPesquisa() {
  document.querySelector("#app").innerHTML = shell(
    "Pesquisa",
    `
      <section class="panel" style="--i:0">
        <p class="kicker">${research.institution}</p>
        <h2>${research.program}</h2>
        <p>${research.summary}</p>
        <p class="place" style="margin-top:14px">Orientação: ${research.advisor}</p>
      </section>
      <section class="section">
        <h2>${research.radar.title}</h2>
        <article class="panel" style="--i:1">
          <ul class="list">
            ${research.radar.points.map((point) => `<li>${point}</li>`).join("")}
          </ul>
          <div class="actions">
            <a class="button" href="${research.radar.repo}" target="_blank" rel="noopener noreferrer">Ver repositório</a>
          </div>
        </article>
      </section>
      <section class="section">
        <h2>Publicações e apresentações</h2>
        <div class="timeline">
          ${research.publications
            .map(
              (item, index) => `
                <article class="timeline-item" style="--i:${index + 2}">
                  <div class="meta"><span>${item.year}</span></div>
                  <h3>${item.title}</h3>
                  <p class="place">${item.venue}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
    `,
  );
}

function renderMasterset() {
  document.querySelector("#app").innerHTML = shell(
    masterset.title,
    `
      <section class="panel" style="--i:0">
        <p class="kicker">${masterset.subtitle}</p>
        <p>${masterset.summary}</p>
        <ul class="list">
          ${masterset.facts.map((fact) => `<li>${fact}</li>`).join("")}
        </ul>
        <div class="actions">
          <a class="button" href="${masterset.url}" target="_blank" rel="noopener noreferrer">Abrir o Masterset</a>
        </div>
      </section>
    `,
  );
}

function renderNotFound() {
  document.querySelector("#app").innerHTML = shell(
    "Página não encontrada",
    `
      <section class="panel">
        <p>Esse endereço não existe neste site.</p>
        <div class="actions">
          <a class="button" href="/">Voltar ao início</a>
        </div>
      </section>
    `,
  );
}

const renderers = {
  home: renderHome,
  curriculo: renderCurriculo,
  trabalho: renderTrabalho,
  pesquisa: renderPesquisa,
  masterset: renderMasterset,
  "not-found": renderNotFound,
};

document.title =
  page === "home"
    ? `${site.shortName} · Links`
    : `${document.body.dataset.title || "Página"} · ${site.shortName}`;

renderers[page]?.();
