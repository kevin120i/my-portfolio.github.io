// BUSINESS LOGIC LAYER (BLL)
// Reads data.js and injects dynamic sections into DOM targets

import { skillsData, projectsData, educationData, contactData } from './data.js';

document.addEventListener("DOMContentLoaded", () => {
    renderSkills();
    renderProjects();
    renderEducation();
    renderContact();
    initScrollAnimations();
    initNavScroll();
    initResumeTabs();
});

// ── Skills: render groups with animated level bars ──────────
function renderSkills() {
    const container = document.getElementById("skills-container");
    if (!container) return;

    container.innerHTML = skillsData.map(group => `
        <div class="skills-group reveal">
            <h4 class="skills-group__label">${group.category}</h4>
            <div class="skills-stack">
                ${group.items.map(skill => `
                    <div class="skill-item">
                        <div class="skill-item__header">
                            <span class="skill-item__name">${skill.name}</span>
                            <span class="skill-item__pct">${skill.level}%</span>
                        </div>
                        <div class="skill-bar" role="progressbar" aria-valuenow="${skill.level}" aria-valuemax="100">
                            <div class="skill-bar__fill" style="--w: ${skill.level}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// ── Projects ────────────────────────────────────────────────
function renderProjects() {
    const target = document.getElementById("projects-target");
    if (!target) return;

    target.innerHTML = projectsData.map(proj => `
        <div class="project-card reveal">
            <div class="project-card__meta">
                <h3 class="project-card__title">${proj.title}</h3>
                <p class="project-card__sub">${proj.subtitle}</p>
            </div>
            <div class="project-card__body">
                <p class="project-card__desc">${proj.description}</p>
                <ul class="project-card__bullets">
                    ${proj.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>
                <div class="project-card__tags">
                    ${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ── Education ───────────────────────────────────────────────
function renderEducation() {
    const target = document.getElementById("education-target");
    if (!target) return;

    target.innerHTML = educationData.map(edu => `
        <div class="timeline-row reveal">
            <span class="timeline-row__year">${edu.timeline}</span>
            <div class="timeline-row__body">
                <h4 class="timeline-row__degree">${edu.degree}</h4>
                <p class="timeline-row__school">${edu.school}</p>
                <p class="timeline-row__detail">${edu.details}</p>
            </div>
        </div>
    `).join('');
}

// ── Contact links ───────────────────────────────────────────
function renderContact() {
    const emailEl = document.getElementById("contact-email");
    const phoneEl = document.getElementById("contact-phone");
    const socialsEl = document.getElementById("contact-socials");

    if (emailEl) {
        emailEl.href = `mailto:${contactData.email}`;
        emailEl.textContent = contactData.email;
    }
    if (phoneEl) {
        phoneEl.href = `tel:${contactData.phone}`;
        phoneEl.textContent = contactData.phone;
    }
    if (socialsEl) {
        socialsEl.innerHTML = contactData.socials.map(s =>
            `<a href="${s.link}" target="_blank" rel="noopener" class="social-link">${s.name}</a>`
        ).join('');
    }
}

// ── Intersection Observer: reveal + skill bars ──────────────
function initScrollAnimations() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    // Stagger children of reveal parents
    document.querySelectorAll(".reveal").forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * 80}ms`;
        io.observe(el);
    });

    // Skill bars fire when their fill div enters view
    const barIO = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.style.width = entry.target.style.getPropertyValue("--w");
            barIO.unobserve(entry.target);
        });
    }, { threshold: 0.4 });

    document.querySelectorAll(".skill-bar__fill").forEach(bar => barIO.observe(bar));
}

// ── Nav background on scroll ────────────────────────────────
function initNavScroll() {
    const nav = document.querySelector("nav");
    if (!nav) return;
    window.addEventListener("scroll", () => {
        nav.classList.toggle("nav--scrolled", window.scrollY > 30);
    }, { passive: true });
}

// ── Resume section tabs ─────────────────────────────────────
function initResumeTabs() {
    const tabs   = document.querySelectorAll(".resume-tab");
    const panels = document.querySelectorAll(".resume-panel");
    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const id = tab.dataset.panel;
            tabs.forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected","false"); });
            panels.forEach(p => p.hidden = true);
            tab.classList.add("active");
            tab.setAttribute("aria-selected","true");
            const panel = document.getElementById(id);
            if (panel) panel.hidden = false;
        });
    });
}