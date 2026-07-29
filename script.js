const translations = {
    fr: {
        nav: { home: "Accueil", about: "À propos", experience: "Expérience", skills: "Compétences", projects: "Projets", contact: "Contact" },
        hero: { subtitle: "Bonjour, je suis Samuel", title: "Administrateur Système", role: "Infrastructure • Windows • Microsoft 365 • Sécurité", bio: "J'administre, sécurise et améliore des environnements informatiques de production, avec une approche orientée stabilité, disponibilité et automatisation.", projects: "Voir mes projets", cv: "Télécharger mon CV", contact: "Me contacter", point1: "Support et administration N2/N3", point2: "Environnements multi-sites", point3: "Automatisation PowerShell et Bash" },
        about: { kicker: "Profil", title: "À propos", lead: "Administrateur système expérimenté, spécialisé dans les infrastructures Windows, Microsoft 365 et les environnements de production.", p1: "Je travaille sur l'administration de Windows Server, Active Directory, GPO, DNS, la virtualisation, la sauvegarde, la supervision et la résolution d'incidents.", p2: "Mon objectif est de rendre les systèmes plus fiables, plus sûrs et plus simples à exploiter grâce aux bonnes pratiques et à l'automatisation.", valueTitle: "Ce que j'apporte", value1: "Stabilité et sécurité des services", value2: "Diagnostic méthodique et résolution d'incidents", value3: "Automatisation des tâches récurrentes", value4: "Collaboration avec les équipes réseau, sécurité et support" },
        experience: { kicker: "Parcours", title: "Expérience professionnelle", one: { title: "Administrateur Système | Infrastructure & Sécurité", date: "Avril 2025 — Présent", p1: "Administration de Windows Server, Active Directory, DNS et GPO pour des infrastructures clients multi-sites.", p2: "Gestion Microsoft 365, Exchange Online, utilisateurs, permissions et sécurité.", p3: "Support N2/N3, sauvegarde, virtualisation, supervision et participation aux projets d'infrastructure." }, ness: { title: "Ingénieur Système", p1: "Gestion et migration de postes Windows via SCCM dans un environnement à grande échelle.", p2: "Support N2/N3, Active Directory, DNS, GPO et VMware Horizon/VDI.", p3: "Création de scripts PowerShell et Bash pour automatiser les opérations." }, mamram: { title: "Technicien Réseau & Gestionnaire Réseau", p1: "Administration des utilisateurs, postes, serveurs et équipements réseau.", p2: "Maintenance d'environnements sensibles selon des procédures de sécurité strictes." } },
        skills: { kicker: "Expertise", title: "Compétences techniques", systems: "Systèmes", cloud: "Cloud & Microsoft 365", security: "Sécurité", virtualization: "Virtualisation & sauvegarde", automation: "Automatisation", devops: "DevOps & Web" },
        projects: { kicker: "Réalisations", title: "Projets & applications", intro: "Une sélection de projets fonctionnels mêlant cybersécurité, administration système et développement web.", filters: { all: "Tous", security: "Cybersécurité", web: "Applications web", system: "Système" }, security: { category: "Cybersécurité", desc: "Suite d'outils pour analyser des URL, e-mails, domaines, adresses IP, certificats SSL, en-têtes HTTP, hash, mots de passe et QR codes." }, webapp: "Application web", source: "Code source", live: "Voir le site", system: "Administration système", lyrics: { desc: "Application multilingue pour enregistrer, rechercher, classer et consulter des paroles, avec favoris, prise en charge RTL et mode karaoké." }, skytrace: { desc: "Projet web personnel déployé sur Cloudflare Pages, conçu avec une interface moderne et responsive." }, kids: { desc: "Plateforme de jeux éducatifs et ludiques pour enfants, conçue pour une utilisation simple sur ordinateur, tablette et mobile." }, portfolio: { title: "Portfolio personnel", desc: "Portfolio responsive et trilingue présentant mon parcours, mes compétences et mes projets techniques." }, powershell: { title: "Automatisation PowerShell", desc: "Scripts d'automatisation pour la gestion des utilisateurs, les rapports, la maintenance et les opérations Microsoft 365." }, lab: { title: "Laboratoire Infrastructure IT", desc: "Environnement d'entreprise simulé avec Active Directory, DNS, DHCP, serveurs de fichiers, GPO et scénarios de sécurisation." } },
        contact: { kicker: "Contact", title: "Discutons de votre projet", copy: "Disponible pour des opportunités en administration système, infrastructure, sécurité et automatisation.", name: "Nom", email: "E-mail", message: "Message", submit: "Préparer l'e-mail", note: "Le bouton ouvrira votre application de messagerie." },
        footer: { rights: "Tous droits réservés.", top: "Retour en haut" }
    },
    en: {
        nav: { home: "Home", about: "About", experience: "Experience", skills: "Skills", projects: "Projects", contact: "Contact" },
        hero: { subtitle: "Hello, I'm Samuel", title: "System Administrator", role: "Infrastructure • Windows • Microsoft 365 • Security", bio: "I administer, secure and improve production IT environments with a focus on stability, availability and automation.", projects: "View my projects", cv: "Download my resume", contact: "Contact me", point1: "L2/L3 support and administration", point2: "Multi-site environments", point3: "PowerShell and Bash automation" },
        about: { kicker: "Profile", title: "About", lead: "Experienced System Administrator specializing in Windows infrastructure, Microsoft 365 and production environments.", p1: "I work with Windows Server, Active Directory, Group Policy, DNS, virtualization, backup, monitoring and incident resolution.", p2: "My goal is to make systems more reliable, secure and easier to operate through best practices and automation.", valueTitle: "What I bring", value1: "Service stability and security", value2: "Methodical troubleshooting and incident resolution", value3: "Automation of recurring tasks", value4: "Collaboration with network, security and support teams" },
        experience: { kicker: "Career", title: "Professional experience", one: { title: "System Administrator | Infrastructure & Security", date: "April 2025 — Present", p1: "Administration of Windows Server, Active Directory, DNS and GPO for multi-site client infrastructures.", p2: "Microsoft 365, Exchange Online, user, permission and security management.", p3: "L2/L3 support, backup, virtualization, monitoring and infrastructure projects." }, ness: { title: "System Engineer", p1: "Management and migration of Windows endpoints with SCCM in a large-scale environment.", p2: "L2/L3 support, Active Directory, DNS, GPO and VMware Horizon/VDI.", p3: "PowerShell and Bash scripts to automate operations." }, mamram: { title: "Network Technician & Network Administrator", p1: "Administration of users, endpoints, servers and network equipment.", p2: "Maintenance of sensitive environments under strict security procedures." } },
        skills: { kicker: "Expertise", title: "Technical skills", systems: "Systems", cloud: "Cloud & Microsoft 365", security: "Security", virtualization: "Virtualization & backup", automation: "Automation", devops: "DevOps & Web" },
        projects: { kicker: "Work", title: "Projects & applications", intro: "A selection of working projects combining cybersecurity, system administration and web development.", filters: { all: "All", security: "Cybersecurity", web: "Web apps", system: "Systems" }, security: { category: "Cybersecurity", desc: "A toolkit for analyzing URLs, emails, domains, IP addresses, SSL certificates, HTTP headers, hashes, passwords and QR codes." }, webapp: "Web application", source: "Source code", live: "View website", system: "System administration", lyrics: { desc: "A multilingual app to save, search, organize and read lyrics, with favorites, RTL support and karaoke mode." }, skytrace: { desc: "A personal web project deployed on Cloudflare Pages with a modern responsive interface." }, kids: { desc: "An educational and entertaining game platform for children, designed for easy use on desktop, tablet and mobile." }, portfolio: { title: "Personal portfolio", desc: "A responsive trilingual portfolio presenting my experience, skills and technical projects." }, powershell: { title: "PowerShell automation", desc: "Automation scripts for user management, reporting, maintenance and Microsoft 365 operations." }, lab: { title: "IT Infrastructure Lab", desc: "A simulated enterprise environment with Active Directory, DNS, DHCP, file servers, GPO and security scenarios." } },
        contact: { kicker: "Contact", title: "Let's discuss your project", copy: "Available for opportunities in system administration, infrastructure, security and automation.", name: "Name", email: "Email", message: "Message", submit: "Prepare email", note: "The button will open your email application." },
        footer: { rights: "All rights reserved.", top: "Back to top" }
    },
    he: {
        nav: { home: "בית", about: "אודות", experience: "ניסיון", skills: "כישורים", projects: "פרויקטים", contact: "יצירת קשר" },
        hero: { subtitle: "שלום, אני שמואל", title: "מנהל מערכות", role: "תשתיות • Windows • Microsoft 365 • אבטחה", bio: "אני מנהל, מאבטח ומשפר סביבות IT ייצור, עם דגש על יציבות, זמינות ואוטומציה.", projects: "לצפייה בפרויקטים", cv: "הורדת קורות חיים", contact: "יצירת קשר", point1: "תמיכה וניהול L2/L3", point2: "סביבות מרובות אתרים", point3: "אוטומציה עם PowerShell ו-Bash" },
        about: { kicker: "פרופיל", title: "אודות", lead: "מנהל מערכות מנוסה המתמחה בתשתיות Windows, Microsoft 365 וסביבות ייצור.", p1: "אני עובד עם Windows Server, Active Directory, GPO, DNS, וירטואליזציה, גיבוי, ניטור ופתרון תקלות.", p2: "המטרה שלי היא להפוך מערכות לאמינות, מאובטחות ופשוטות יותר לתפעול באמצעות שיטות עבודה מומלצות ואוטומציה.", valueTitle: "מה אני מביא", value1: "יציבות ואבטחת שירותים", value2: "אבחון שיטתי ופתרון תקלות", value3: "אוטומציה של משימות חוזרות", value4: "שיתוף פעולה עם צוותי רשת, אבטחה ותמיכה" },
        experience: { kicker: "קריירה", title: "ניסיון מקצועי", one: { title: "מנהל מערכות | תשתיות ואבטחה", date: "אפריל 2025 — היום", p1: "ניהול Windows Server, Active Directory, DNS ו-GPO עבור תשתיות לקוח מרובות אתרים.", p2: "ניהול Microsoft 365, Exchange Online, משתמשים, הרשאות ואבטחה.", p3: "תמיכת L2/L3, גיבוי, וירטואליזציה, ניטור ופרויקטי תשתית." }, ness: { title: "מהנדס מערכות", p1: "ניהול והגירה של תחנות Windows באמצעות SCCM בסביבה רחבת היקף.", p2: "תמיכת L2/L3, Active Directory, DNS, GPO ו-VMware Horizon/VDI.", p3: "כתיבת סקריפטים ב-PowerShell וב-Bash לאוטומציה." }, mamram: { title: "טכנאי רשת ומנהל רשת", p1: "ניהול משתמשים, תחנות, שרתים וציוד רשת.", p2: "תחזוקת סביבות רגישות בהתאם לנהלי אבטחה מחמירים." } },
        skills: { kicker: "מומחיות", title: "כישורים טכניים", systems: "מערכות", cloud: "ענן ו-Microsoft 365", security: "אבטחה", virtualization: "וירטואליזציה וגיבוי", automation: "אוטומציה", devops: "DevOps ופיתוח Web" },
        projects: { kicker: "פרויקטים", title: "פרויקטים ואפליקציות", intro: "מבחר פרויקטים פעילים המשלבים סייבר, ניהול מערכות ופיתוח Web.", filters: { all: "הכול", security: "סייבר", web: "אפליקציות Web", system: "מערכות" }, security: { category: "סייבר", desc: "ערכת כלים לניתוח כתובות URL, דוא״ל, דומיינים, כתובות IP, תעודות SSL, כותרות HTTP, Hash, סיסמאות וקודי QR." }, webapp: "אפליקציית Web", source: "קוד מקור", live: "לצפייה באתר", system: "ניהול מערכות", lyrics: { desc: "אפליקציה רב-לשונית לשמירה, חיפוש, מיון וצפייה במילות שירים, עם מועדפים, תמיכת RTL ומצב קריוקי." }, skytrace: { desc: "פרויקט Web אישי שפורסם ב-Cloudflare Pages עם ממשק מודרני ורספונסיבי." }, kids: { desc: "פלטפורמת משחקים חינוכית ומהנה לילדים, המותאמת לשימוש פשוט במחשב, בטאבלט ובטלפון." }, portfolio: { title: "תיק עבודות אישי", desc: "תיק עבודות רספונסיבי ותלת-לשוני המציג את הניסיון, הכישורים והפרויקטים שלי." }, powershell: { title: "אוטומציה ב-PowerShell", desc: "סקריפטים לניהול משתמשים, דוחות, תחזוקה ופעולות Microsoft 365." }, lab: { title: "מעבדת תשתיות IT", desc: "סביבת ארגון מדומה עם Active Directory, DNS, DHCP, שרתי קבצים, GPO ותרחישי אבטחה." } },
        contact: { kicker: "יצירת קשר", title: "בואו נדבר על הפרויקט שלכם", copy: "זמין להזדמנויות בניהול מערכות, תשתיות, אבטחה ואוטומציה.", name: "שם", email: "דוא״ל", message: "הודעה", submit: "הכנת דוא״ל", note: "הכפתור יפתח את אפליקציית הדוא״ל שלכם." },
        footer: { rights: "כל הזכויות שמורות.", top: "חזרה למעלה" }
    }
};

const getTranslation = (lang, key) => key.split('.').reduce((value, part) => value?.[part], translations[lang]);

function addProjectEnhancements() {
    const securityCard = document.querySelector('.project-card .security-visual')?.closest('.project-card');
    const securityLinks = securityCard?.querySelector('.project-links');
    if (securityLinks && !securityLinks.querySelector('[data-live-security]')) {
        const liveLink = document.createElement('a');
        liveLink.href = 'https://it-security-assistant-v2.vercel.app/';
        liveLink.target = '_blank';
        liveLink.rel = 'noopener noreferrer';
        liveLink.dataset.liveSecurity = 'true';
        liveLink.innerHTML = '<i class="fas fa-arrow-up-right-from-square"></i><span data-i18n="projects.live">Voir le site</span>';
        securityLinks.appendChild(liveLink);
    }

    const grid = document.querySelector('.projects-grid');
    if (grid && !document.getElementById('kids-play-project')) {
        const kidsCard = document.createElement('article');
        kidsCard.id = 'kids-play-project';
        kidsCard.className = 'project-card featured';
        kidsCard.dataset.category = 'web';
        kidsCard.innerHTML = `
            <div class="project-visual kids-visual"><i class="fas fa-gamepad"></i><span>Kids Play V2</span></div>
            <div class="project-info">
                <div class="project-meta"><span data-i18n="projects.webapp">Application web</span><span>Jeux pour enfants</span></div>
                <h3>Kids Play V2</h3>
                <p data-i18n="projects.kids.desc">Plateforme de jeux éducatifs et ludiques pour enfants, conçue pour une utilisation simple sur ordinateur, tablette et mobile.</p>
                <div class="project-tags"><span>Web App</span><span>Responsive</span><span>Cloudflare Pages</span><span>Kids</span></div>
                <div class="project-links"><a href="https://kidsplayv2.pages.dev/" target="_blank" rel="noopener noreferrer"><i class="fas fa-arrow-up-right-from-square"></i><span data-i18n="projects.live">Voir le site</span></a></div>
            </div>`;
        const portfolioCard = [...grid.querySelectorAll('.project-card')].find(card => card.querySelector('.portfolio-visual'));
        grid.insertBefore(kidsCard, portfolioCard || null);
    }
}

function setLanguage(lang) {
    if (!translations[lang]) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    localStorage.setItem('portfolio-language', lang);
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const value = getTranslation(lang, element.dataset.i18n);
        if (typeof value === 'string') element.textContent = value;
    });
    document.querySelectorAll('.lang-btn').forEach(button => button.classList.toggle('active', button.dataset.lang === lang));
}

addProjectEnhancements();

const menuButton = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
menuButton?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('.lang-btn').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));

const themeButton = document.getElementById('theme-toggle');
const themeIcon = themeButton?.querySelector('i');
function applyTheme(theme) {
    const light = theme === 'light';
    document.body.classList.toggle('light-mode', light);
    if (themeIcon) themeIcon.className = light ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('portfolio-theme', theme);
}
themeButton?.addEventListener('click', () => applyTheme(document.body.classList.contains('light-mode') ? 'dark' : 'light'));

document.querySelectorAll('.filter-btn').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    document.querySelectorAll('.project-card').forEach(card => {
        const categories = card.dataset.category?.split(' ') || [];
        card.classList.toggle('hidden', filter !== 'all' && !categories.includes(filter));
    });
}));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => observer.observe(section));

const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Portfolio - message de ${data.get('name')}`);
    const body = encodeURIComponent(`Nom : ${data.get('name')}\nE-mail : ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:shmouel6@gmail.com?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
const savedLanguage = localStorage.getItem('portfolio-language') || 'fr';
const savedTheme = localStorage.getItem('portfolio-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
setLanguage(savedLanguage);
applyTheme(savedTheme);
