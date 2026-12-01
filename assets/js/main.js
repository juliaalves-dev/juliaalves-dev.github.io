
/* =========================================================
   JÚLIA ALVES — SOFTWARE DEVELOPMENT
   PROFESSIONAL PORTFOLIO
   VERSION 2.1
   ========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       01. GLOBAL CONFIGURATION
       ===================================================== */

    const CONFIG = Object.freeze({
        mobileBreakpoint: 768,
        scrollOffset: 80,
        revealThreshold: 0.08,
        iconBaseURL:
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/"
    });

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const header = document.querySelector(".header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    const sections = Array.from(
        document.querySelectorAll("main section[id]")
    );

    const navigationLinks = Array.from(
        document.querySelectorAll('.nav-links a[href^="#"]')
    );


    /* =====================================================
       02. MOBILE NAVIGATION
       ===================================================== */

    function isMenuOpen() {

        return menuToggle?.getAttribute(
            "aria-expanded"
        ) === "true";

    }

    function openMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.add("open");

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.setAttribute("aria-label", "Fechar menu");

    }

    function closeMenu(restoreFocus = false) {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Abrir menu");

        if (restoreFocus) {
            menuToggle.focus();
        }

    }

    function initializeMobileMenu() {

        if (!menuToggle || !navLinks) return;

        menuToggle.addEventListener("click", () => {

            if (isMenuOpen()) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                closeMenu();

            });

        });

        document.addEventListener("click", event => {

            if (
                isMenuOpen() &&
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                closeMenu();

            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape" && isMenuOpen()) {

                closeMenu(true);

            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > CONFIG.mobileBreakpoint) {

                closeMenu();

            }

        });

    }


    /* =====================================================
       03. SCROLL REVEAL ANIMATIONS
       ===================================================== */

    function initializeRevealAnimations() {

        const elements = document.querySelectorAll(`
            .section-heading,
            .project-card,
            .about-content,
            .expertise-item,
            .technology-card,
            .education-item,
            .contact-content
        `);

        if (
            !("IntersectionObserver" in window) ||
            reducedMotion.matches ||
            !elements.length
        ) {

            return;

        }

        const observer = new IntersectionObserver(

            (entries, currentObserver) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: CONFIG.revealThreshold,
                rootMargin: "0px 0px 0px 0px"
            }

        );

        elements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

        document.documentElement.classList.add("js-ready");

        reducedMotion.addEventListener("change", event => {

            if (event.matches) {

                observer.disconnect();

                elements.forEach(element => {

                    element.classList.add("visible");

                });

                document.documentElement.classList.remove(
                    "js-ready"
                );

            }

        });

    }


    /* =====================================================
       04. ACTIVE NAVIGATION
       ===================================================== */

    function updateActiveNavigation() {

        if (!sections.length) return;

        const headerHeight = header?.offsetHeight || 80;

        const scrollPosition =
            window.scrollY +
            headerHeight +
            CONFIG.scrollOffset;

        let currentSection = sections[0].id;

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top +
                window.scrollY;

            if (sectionTop <= scrollPosition) {

                currentSection = section.id;

            }

        });

        const reachedBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;

        if (reachedBottom) {

            currentSection = sections[sections.length - 1].id;

        }

        navigationLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    /* =====================================================
       05. SCROLL PERFORMANCE
       ===================================================== */

    function initializeScrollEvents() {

        let frameScheduled = false;

        function requestUpdate() {

            if (frameScheduled) return;

            frameScheduled = true;

            window.requestAnimationFrame(() => {

                updateActiveNavigation();

                frameScheduled = false;

            });

        }

        window.addEventListener(
            "scroll",
            requestUpdate,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            requestUpdate
        );

        window.addEventListener(
            "load",
            requestUpdate
        );

        updateActiveNavigation();

    }


    /* =====================================================
       06. TECHNOLOGY ICON LIBRARY
       ===================================================== */

    const TECHNOLOGY_ICONS = Object.freeze({

        "HTML5":
            "html5/html5-original.svg",

        "CSS3":
            "css3/css3-original.svg",

        "JavaScript":
            "javascript/javascript-original.svg",

        "TypeScript":
            "typescript/typescript-original.svg",

        "React":
            "react/react-original.svg",

        "Next.js":
            "nextjs/nextjs-original.svg",

        "Node.js":
            "nodejs/nodejs-original.svg",

        "Python":
            "python/python-original.svg",

        "PostgreSQL":
            "postgresql/postgresql-original.svg",

        "Supabase":
            "supabase/supabase-original.svg",

        "Git":
            "git/git-original.svg",

        "GitHub":
            "github/github-original.svg",

        "VS Code":
            "vscode/vscode-original.svg",

        "Google Drive":
            "googledrive/googledrive-original.svg",

        "macOS":
            "apple/apple-original.svg",

        "Homebrew":
            "homebrew/homebrew-original.svg",

        "SQL":
            "azuresqldatabase/azuresqldatabase-original.svg"

    });

    const LIGHT_ICONS = new Set([

        "GitHub",
        "macOS"

    ]);


    /* =====================================================
       07. TECHNOLOGY ICON RENDERING
       ===================================================== */

    function initializeTechnologyIcons() {

        const tags = document.querySelectorAll(".tags span");

        tags.forEach(tag => {

            const technology = tag.textContent.trim();

            const iconPath = TECHNOLOGY_ICONS[technology];

            if (!iconPath || tag.querySelector(".tech-icon")) {

                return;

            }

            const icon = document.createElement("img");

            icon.src = CONFIG.iconBaseURL + iconPath;

            icon.alt = "";

            icon.className = "tech-icon";

            icon.width = 18;

            icon.height = 18;

            icon.loading = "lazy";

            icon.decoding = "async";

            icon.setAttribute("aria-hidden", "true");

            if (LIGHT_ICONS.has(technology)) {

                icon.style.filter =
                    "brightness(0) invert(1)";

            }

            icon.addEventListener(

                "error",

                () => {

                    icon.remove();

                },

                { once: true }

            );

            tag.prepend(icon);

        });

    }


    /* =====================================================
       08. AUTOMATIC COPYRIGHT YEAR
       ===================================================== */

    function initializeCopyrightYear() {

        const yearElement =
            document.getElementById("current-year");

        if (!yearElement) return;

        yearElement.textContent =
            String(new Date().getFullYear());

    }


    /* =====================================================
       09. INTERNAL LINK VALIDATION
       ===================================================== */

    function validateInternalLinks() {

        const links = document.querySelectorAll(
            'a[href^="#"]'
        );

        links.forEach(link => {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.getElementById(
                href.slice(1)
            );

            if (!target) {

                console.warn(
                    `[Portfolio] Destino não encontrado: ${href}`
                );

            }

        });

    }


    /* =====================================================
       10. INITIALIZATION
       ===================================================== */

    function initializePortfolio() {

        initializeMobileMenu();

        initializeRevealAnimations();

        initializeScrollEvents();

        initializeTechnologyIcons();

        initializeCopyrightYear();

        validateInternalLinks();

        console.info(
            "Júlia Alves | Software Development"
        );

        console.info(
            "Professional Portfolio — Version 2.1"
        );

    }

    initializePortfolio();

});


/* =========================================================
   END OF JAVASCRIPT
   JÚLIA ALVES — SOFTWARE DEVELOPMENT
   ========================================================= */
