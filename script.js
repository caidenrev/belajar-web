/*
  Nama      : Ali Fatih Syubair, Eka Revandi, Riyan Hadi Permana
  Kelas     : 05TPLP017
  Nama File : script.js
  Fungsi    : Mengatur logika interaktivitas website (sidebar, navigasi)
  Tanggal   : 07 Januari 2026
*/
const chapters = [
    { number: 1, title: "Pendahuluan Web", file: "chapter1.html" },
    { number: 2, title: "Struktur HTML5", file: "chapter2.html" },
    { number: 3, title: "Struktur Semantik", file: "chapter3.html" },
    { number: 4, title: "Pengenalan CSS3", file: "chapter4.html" },
    { number: 5, title: "Box Model & Layout", file: "chapter5.html" }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Render Sidebar Navigation
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.innerHTML = `
            <div class="branding">
                <i class="fas fa-code"></i> Belajar Web
            </div>
            <ul class="nav-links" id="nav-links">
                <li class="nav-item">
                    <a href="index.html" class="nav-link ${window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/') ? 'active' : ''}">
                        <i class="fas fa-home" style="width: 24px;"></i> Home
                    </a>
                </li>
                <!-- Chapters will be injected here -->
            </ul>
        `;

        const navList = document.getElementById('nav-links');
        chapters.forEach(chap => {
            const li = document.createElement('li');
            li.className = 'nav-item';
            const isActive = window.location.pathname.includes(chap.file);
            li.innerHTML = `
                <a href="${chap.file}" class="nav-link ${isActive ? 'active' : ''}">
                    <span style="width: 24px; font-weight: bold;">${chap.number}</span> ${chap.title}
                </a>
            `;
            navList.appendChild(li);
        });
    }

    // 2. Theme Handling
    const themeToggleBtn = document.createElement('button');
    themeToggleBtn.className = 'btn-icon';
    themeToggleBtn.id = 'theme-toggle';
    themeToggleBtn.title = 'Toggle Theme';
    themeToggleBtn.innerHTML = `
        <i class="fas fa-sun sun"></i>
        <i class="fas fa-moon moon" style="display: none;"></i>
    `;

    // Inject controls container if not exists (for chapters)
    let controls = document.querySelector('.controls');
    if (!controls) {
        controls = document.createElement('div');
        controls.className = 'controls';
        document.body.appendChild(controls);
    }

    // Add mobile menu toggle if not exists
    if (!document.getElementById('menu-toggle')) {
        const menuToggle = document.createElement('button');
        menuToggle.id = 'menu-toggle';
        menuToggle.className = 'btn-icon mobile-menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        controls.appendChild(menuToggle);

        // Mobile menu logic
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.5);z-index:40;opacity:0;pointer-events:none;transition:opacity 0.3s;';
        document.body.appendChild(overlay);

        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            const isOpen = sidebar.classList.contains('open');
            overlay.style.opacity = isOpen ? '1' : '0';
            overlay.style.pointerEvents = isOpen ? 'auto' : 'none';
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.style.opacity = '0';
            overlay.style.pointerEvents = 'none';
        });
    }

    controls.appendChild(themeToggleBtn);

    // Theme Logic
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');

    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        const sun = themeToggleBtn.querySelector('.sun');
        const moon = themeToggleBtn.querySelector('.moon');
        if (theme === 'dark') {
            sun.style.display = 'block';
            moon.style.display = 'none';
        } else {
            sun.style.display = 'none';
            moon.style.display = 'block';
        }
    }

    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        setTheme(prefersDark.matches ? 'dark' : 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
    });

    // 3. Chapter Navigation (Next/Prev)
    const currentChapterIndex = chapters.findIndex(c => window.location.pathname.includes(c.file));
    if (currentChapterIndex !== -1) {
        const mainContent = document.querySelector('.content-container');
        if (mainContent) {
            const navDiv = document.createElement('div');
            navDiv.className = 'chapter-nav';

            let html = '';
            if (currentChapterIndex > 0) {
                const prev = chapters[currentChapterIndex - 1];
                html += `<a href="${prev.file}" class="nav-btn"><i class="fas fa-arrow-left"></i> ${prev.title}</a>`;
            } else {
                html += `<div></div>`; // Spacer
            }

            if (currentChapterIndex < chapters.length - 1) {
                const next = chapters[currentChapterIndex + 1];
                html += `<a href="${next.file}" class="nav-btn">${next.title} <i class="fas fa-arrow-right"></i></a>`;
            }

            navDiv.innerHTML = html;
            mainContent.appendChild(navDiv);
        }
    }
});