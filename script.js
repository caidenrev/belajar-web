document.addEventListener('DOMContentLoaded', () => {
    // --- 1. ELEMENT SELECTORS ---
    const tocContainer = document.getElementById('table-of-contents');
    const contentSections = document.querySelectorAll('.content-section');
    const placeholder = document.querySelector('.placeholder');
    const themeToggle = document.getElementById('theme-toggle');
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');

    // --- 2. INITIALIZATION ---
    function init() {
        const tocData = buildTOCFromDOM();
        renderTOC(tocData);
        setupEventListeners();

        const initialId = window.location.hash.substring(1) || null;
        renderContent(initialId);
    }

    // --- 3. TOC & CONTENT LOGIC (STATIC) ---
    
    /**
     * Builds a structured Table of Contents array by scanning the DOM.
     */
    function buildTOCFromDOM() {
        const chapters = [];
        contentSections.forEach(section => {
            // Ensure it's a content section with a valid ID and title
            if (section.id && section.dataset.title) {
                chapters.push({
                    id: section.id,
                    title: section.dataset.title,
                });
            }
        });
        return chapters;
    }

    /**
     * Renders the Table of Contents into the sidebar.
     * @param {Array} chapters - The structured TOC data.
     */
    function renderTOC(chapters) {
        if (!chapters || chapters.length === 0) {
            tocContainer.innerHTML = '<p>Gagal memuat daftar isi.</p>';
            return;
        }

        const ul = document.createElement('ul');
        chapters.forEach(chapter => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${chapter.id}`;
            a.textContent = chapter.title;
            li.appendChild(a);
            ul.appendChild(li);
        });
        tocContainer.appendChild(ul);
    }

    /**
     * Shows the relevant content section and hides others.
     * @param {string | null} id - The ID of the content section to show.
     */
    function renderContent(id) {
        let found = false;
        
        // Hide everything first
        contentSections.forEach(section => section.classList.remove('active'));
        if (placeholder) placeholder.classList.remove('active');

        if (id) {
            const targetSection = document.getElementById(id);
            if (targetSection) {
                targetSection.classList.add('active');
                found = true;
            }
        }
        
        // If no section was found or no id was provided, show the placeholder
        if (!found && placeholder) {
            placeholder.classList.add('active');
        }

        updateActiveLink(id);
        if (mainContent) mainContent.scrollTop = 0;
    }
    
    /**
     * Updates the active state on the TOC links.
     * @param {string | null} id - The ID of the currently active section.
     */
    function updateActiveLink(id) {
        document.querySelectorAll('#table-of-contents a').forEach(link => {
            link.classList.remove('active');
            if (id && link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
            }
        });
    }

    // --- 4. EVENT LISTENERS ---
    function setupEventListeners() {
        // Theme toggle
        if(themeToggle) {
            themeToggle.addEventListener('click', () => {
                const isDark = document.body.classList.toggle('dark-theme');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
            });
        }

        // Check for saved theme
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-theme');
        }

        // Menu toggle for mobile
        if(menuToggle && sidebar) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('is-open');
            });
        }

        // TOC link clicks
        if(tocContainer) {
            tocContainer.addEventListener('click', e => {
                if (e.target.tagName === 'A') {
                    e.preventDefault();
                    const href = e.target.getAttribute('href');
                    if (href) {
                        const id = href.substring(1);
                        renderContent(id);
                        window.history.pushState({id: id}, '', href);
                        if (window.innerWidth < 768 && sidebar) {
                            sidebar.classList.remove('is-open');
                        }
                    }
                }
            });
        }
        
        // Handle browser back/forward buttons
        window.addEventListener('popstate', (e) => {
            const id = e.state ? e.state.id : (window.location.hash.substring(1) || null);
            renderContent(id);
        });
    }

    init();
});