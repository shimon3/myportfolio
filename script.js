// Translations
const translations = {
    fr: {
        nav: {
            home: "Accueil",
            about: "À Propos",
            experience: "Expérience",
            projects: "Projets",
            skills: "Compétences",
            contact: "Discutons"

        },
        hero: {
            subtitle: "Bonjour, je suis",
            title: "Samuel",
            role: "Administrateur Système",
            bio: "<strong>Infrastructure • Windows • Microsoft 365 • Sécurité</strong><br><br>Avec des connaissances solides en DevOps, je me concentre sur la stabilité, la sécurité et la disponibilité des systèmes.",
            cta_projects: "Voir mes projets",
            cta_contact: "Discutons",
            cv: "Télécharger CV",
            impact: "J'assure que les systèmes informatiques soutiennent les opérations sans interruption."
        },
        about: {
            title: "À Propos",
            impact_stmt: "Je me concentre sur la stabilité, la sécurité et la disponibilité, garantissant que les systèmes informatiques soutiennent les opérations commerciales sans interruption.",
            bring_title: "Ce que j'apporte :",
            bring_1: "Administration système fiable dans des environnements de production",
            bring_2: "Dépannage solide et résolution d'incidents (N2/N3)",
            bring_3: "Communication claire avec les équipes de sécurité, réseau et support",
            p1: "Je suis un Administrateur Système expérimenté, spécialisé dans les infrastructures informatiques d'entreprise et les environnements de production. Je me concentre sur l'administration, la maintenance et l'optimisation des infrastructures Windows Server, incluant Active Directory, les stratégies de groupe (GPO), le DNS et les services système essentiels.",
            p2: "Je travaille quotidiennement sur la gestion des postes de travail et des utilisateurs, les environnements virtualisés et Microsoft 365, en assurant la stabilité, la sécurité et la continuité des activités. Je suis reconnu pour mon approche méthodique, mes compétences en résolution d'incidents et ma capacité à collaborer efficacement avec les équipes de sécurité, réseau et support.",
            p3: "Mon objectif est de contribuer en tant qu'Administrateur Système fiable et opérationnel, en renforçant les infrastructures informatiques par les meilleures pratiques, l'automatisation et l'amélioration continue.",
            focus_title: "Compétences Clés en Administration Système",
            focus_1: "Windows Server (Administration, maintenance, dépannage)",
            focus_2: "Active Directory, GPO, DNS",
            focus_3: "Microsoft 365 & Exchange Online",
            focus_4: "Virtualisation & environnements VDI",
            focus_5: "Stratégies de sauvegarde et de récupération",
            focus_6: "Surveillance, gestion des incidents (N2/N3)",
            focus_7: "Automatisation & scripting (PowerShell, Bash)"
        },
        languages: {
            title: "Langues",
            list: "Hébreu, Anglais, Français (Maîtrise complète)"
        },
        experience: {
            title: "Expérience Professionnelle"
        },
        expr: {
            onetech: {
                title: "Administrateur Système | Infrastructure & Sécurité",
                loc: "Israël",
                date: "Avril 2025 - Présent",
                desc1: "Administration et maintenance des environnements Windows Server (AD, DNS, GPO) pour des infrastructures clients multi-sites.",
                desc2: "Gestion des environnements Microsoft 365 : utilisateurs, licences, sécurité, Exchange Online, permissions et bonnes pratiques.",
                desc3: "Opération et configuration des solutions de sécurité Fortinet (FortiGate) : règles pare-feu, VPN, segmentation réseau et surveillance.",
                desc4: "Mise en œuvre et gestion continue des stratégies de sauvegarde et de reprise après sinistre avec Veeam.",
                desc5: "Support technique avancé (N2/N3) et résolution d'incidents critiques sur les systèmes de production.",
                desc6: "Participation à des projets d'infrastructure et de sécurité (optimisation des performances, durcissement du système).",
                desc7: "Collaboration étroite avec les équipes cybersécurité, réseau et support dans des environnements exigeants."
            },
            ness: {
                title: "Ingénieur Système - Ness Technologies",
                loc: "Aéroport Ben Gourion",
                desc1: "Installation, mise à jour et gestion des postes de travail via SCCM.",
                desc2: "Support Helpdesk niveau 2/3, résolution de pannes Windows.",
                desc3: "Écriture de scripts d'automatisation en <strong>PowerShell</strong> et <strong>Bash</strong>.",
                desc4: "Gestion de l'environnement Windows : DNS, GPO, Active Directory.",
                desc5: "Collaboration avec les équipes de sécurité pour intégrer des projets transverses.",
                desc6: "Travail avec des outils de virtualisation avancés (VMware Horizon/VDI)."
            },
            mamram: {
                title: "Technicien Réseau - Unité Mamram",
                loc: "Armée de Défense d'Israël",
                desc1: "Gestion des utilisateurs et groupes via Active Directory.",
                desc2: "Installation et configuration de matériel informatique et serveurs.",
                desc3: "Gestion de l'infrastructure réseau (switchs, routeurs) et sécurité.",
                desc4: "Gestion de systèmes classifiés \"Secret Défense\", respect des standards de haute sécurité."
            },
            netissime: {
                title: "Stage & Technicien - Netissime",
                loc: "Villeurbanne, France",
                desc1: "Réparation hardware et installation de systèmes d'exploitation.",
                desc2: "Gestion de réseau, déploiement et maintenance de l'infrastructure.",
                desc3: "Installation et configuration de serveurs pour clients professionnels.",
                desc4: "Gestion quotidienne du site web (WordPress, PrestaShop) et intégration de modules.",
                desc5: "Écriture de scripts PHP pour la gestion de bases de données."
            }
        },
        projects: {
            title: "Projets Personnels",
            proj1: {
                title: "Laboratoire Infrastructure IT",
                desc: "Conception et déploiement d'un environnement d'entreprise simulé, incluant Active Directory, DNS, DHCP, serveurs de fichiers et GPO sécurisées, pour pratiquer des scénarios réels d'administration système."
            },
            proj2: {
                title: "Automatisation PowerShell",
                desc: "Développement d'une suite de scripts pour automatiser les tâches administratives récurrentes (création d'utilisateurs, nettoyage de logs, rapports), réduisant le temps d'intervention manuelle."
            },
            proj3: {
                title: "Portfolio Personnel",
                desc: "Développement d'un site web portfolio responsive et trilingue pour présenter mes compétences et projets, démontrant une maîtrise des technologies web modernes."
            }
        },
        education: {
            title: "Formation & Certifications"
        },
        edu: {
            devops: { desc: "Formation avancée en méthodologies et outils DevOps." },
            network: {
                title: "Administrateur Réseaux",
                school: "Collège de Petah Tikva",
                desc: "Administration de réseaux informatiques durant le service militaire."
            },
            ccna: { desc: "Cours de gestion réseaux et technologies (Routing & Switching)." }
        },
        skills: {
            title: "Compétences Techniques",
            os: "Systèmes & OS",
            virt: "Virtualisation",
            scripting: "Scripting & Dév",
            devops: "DevOps & Cloud",
            sysnet: "Administration des systèmes et des réseaux",
            cyber: "Cybersécurité des services informatiques"
        },
        contact: {
            title: "Discutons",
            location: "Tel Aviv, Israël",
            availability: "Disponible pour des opportunités en Israël",
            name_ph: "Votre Nom",
            email_ph: "Votre Email",
            msg_ph: "Votre Message",
            submit: "Envoyer le message"
        }
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            experience: "Experience",
            projects: "Projects",
            skills: "Skills",
            contact: "Let's Talk"

        },
        hero: {
            subtitle: "Hello, I am",
            title: "Samuel",
            role: "System Administrator",
            bio: "<strong>Infrastructure • Windows • Microsoft 365 • Security</strong><br><br>With solid DevOps knowledge, I focus on stability, security, and availability of systems.",
            cta_projects: "View My Projects",
            cta_contact: "Let's Talk",
            cv: "Download CV",
            impact: "I ensure IT systems support business operations without disruption."
        },
        about: {
            title: "About Me",
            impact_stmt: "I focus on stability, security, and availability, ensuring IT systems support business operations without disruption.",
            bring_title: "What I bring:",
            bring_1: "Reliable system administration in production environments",
            bring_2: "Strong troubleshooting and incident resolution (L2/L3)",
            bring_3: "Clear communication with security, network, and support teams",
            p1: "I am an experienced System Administrator with a strong focus on enterprise IT infrastructure and production environments. I specialize in the administration, maintenance, and optimization of Windows Server-based infrastructures, including Active Directory, Group Policy, DNS, and core system services.",
            p2: "I work daily with endpoint and user management, virtualized environments, and Microsoft 365, ensuring system stability, security, and business continuity. I am recognized for my methodical approach, incident resolution skills, and my ability to collaborate effectively with security, network, and support teams.",
            p3: "My goal is to contribute as a reliable and hands-on System Administrator, strengthening IT infrastructures through best practices, automation, and continuous improvement.",
            focus_title: "Core System Administration Skills",
            focus_1: "Windows Server (Administration, maintenance, troubleshooting)",
            focus_2: "Active Directory, GPO, DNS",
            focus_3: "Microsoft 365 & Exchange Online",
            focus_4: "Virtualization & VDI environments",
            focus_5: "Backup & recovery strategies",
            focus_6: "Monitoring, incident management (L2/L3)",
            focus_7: "Automation & scripting (PowerShell, Bash)"
        },
        languages: {
            title: "Languages",
            list: "Hebrew, English, French (Full Proficiency)"
        },
        experience: {
            title: "Professional Experience"
        },
        expr: {
            onetech: {
                title: "System Administrator | Infrastructure & Security",
                loc: "Israel",
                date: "April 2025 - Present",
                desc1: "Administration and maintenance of Windows Server environments (Active Directory, DNS, GPO) for multi-site client infrastructures.",
                desc2: "Management of Microsoft 365 environments: users, licenses, security, Exchange Online, permissions, and best practices.",
                desc3: "Operation and configuration of Fortinet security solutions (FortiGate): firewall rules, VPN, network segmentation, and monitoring.",
                desc4: "Implementation and ongoing management of backup and disaster recovery strategies using Veeam, ensuring business continuity and data protection.",
                desc5: "Advanced technical support (L2/L3) and resolution of critical incidents on production systems.",
                desc6: "Participation in infrastructure and security projects, including performance optimization, system hardening, and service reliability improvements.",
                desc7: "Close collaboration with cybersecurity, network, and support teams in demanding professional environments."
            },
            ness: {
                title: "System Engineer - Ness Technologies",
                loc: "Ben Gurion Airport",
                desc1: "Installation, update, and management of workstations via SCCM.",
                desc2: "Tier 2/3 Helpdesk support, Windows troubleshooting.",
                desc3: "Writing automation scripts in <strong>PowerShell</strong> and <strong>Bash</strong>.",
                desc4: "Windows environment management: DNS, GPO, Active Directory.",
                desc5: "Collaboration with security teams to integrate cross-functional projects.",
                desc6: "Working with advanced virtualization tools (VMware Horizon/VDI)."
            },
            mamram: {
                title: "Network Technician - Mamram Unit",
                loc: "Israel Defense Forces",
                desc1: "User and group management via Active Directory.",
                desc2: "Installation and configuration of computer hardware and servers.",
                desc3: "Network infrastructure management (switches, routers) and security.",
                desc4: "Management of classified \"Top Secret\" systems, adhering to high-security standards."
            },
            netissime: {
                title: "Intern & Technician - Netissime",
                loc: "Villeurbanne, France",
                desc1: "Hardware repair and operating system installation.",
                desc2: "Network management, deployment, and infrastructure maintenance.",
                desc3: "Installation and configuration of servers for professional clients.",
                desc4: "Daily website management (WordPress, PrestaShop) and module integration.",
                desc5: "Writing PHP scripts for database management."
            }
        },
        projects: {
            title: "Personal Projects",
            proj1: {
                title: "IT Infrastructure Lab",
                desc: "Design and deployment of a simulated enterprise IT environment, including Active Directory, DNS, DHCP, file servers, and secured GPOs, to practice real-world system administration scenarios."
            },
            proj2: {
                title: "PowerShell Automation",
                desc: "Development of a script suite to automate recurring administrative tasks (user creation, log cleanup, reporting), significantly reducing manual intervention time."
            },
            proj3: {
                title: "Personal Portfolio",
                desc: "Development of a responsive and trilingual portfolio website to showcase skills and projects, demonstrating mastery of modern web technologies."
            }
        },
        education: {
            title: "Education & Certifications"
        },
        edu: {
            devops: { desc: "Advanced training in DevOps methodologies and tools." },
            network: {
                title: "Network Administrator",
                school: "Petah Tikva College",
                desc: "Computer network administration during military service."
            },
            ccna: { desc: "Network management and technologies course (Routing & Switching)." }
        },
        skills: {
            title: "Technical Skills",
            os: "Systems & OS",
            virt: "Virtualization",
            scripting: "Scripting & Dev",
            devops: "DevOps & Cloud",
            sysnet: "System & Network Administration",
            cyber: "IT Services Cybersecurity"
        },
        contact: {
            title: "Let's Talk",
            location: "Tel Aviv, Israel",
            availability: "Available for opportunities in Israel",
            name_ph: "Your Name",
            email_ph: "Your Email",
            msg_ph: "Your Message",
            submit: "Send Message"
        }
    },
    he: {
        nav: {
            home: "בית",
            about: "אודות",
            experience: "ניסיון",
            projects: "פרויקטים",
            skills: "כישורים",
            contact: "בוא נדבר"

        },
        hero: {
            subtitle: "שלום, אני",
            title: "שמואל",
            role: "מנהל מערכות",
            bio: "<strong>תשתיות • Windows • Microsoft 365 • אבטחה</strong><br><br>עם ידע ב-DevOps, אני מתמקד ביציבות, אבטחה וזמינות של מערכות.",
            cta_projects: "ראה את הפרויקטים שלי",
            cta_contact: "בוא נדבר",
            cv: "הורד קורות חיים",
            impact: "אני מבטיח שמערכות המידע תומכות בפעילות העסקית ללא הפרעות."
        },
        about: {
            title: "אודותיי",
            impact_stmt: "אני מתמקד ביציבות, אבטחה וזמינות, ומבטיח שמערכות המידע תומכות בפעילות העסקית ללא הפרעות.",
            bring_title: "מה אני מביא:",
            bring_1: "ניהול מערכות אמין בסביבות ייצור",
            bring_2: "פתרון תקלות חזק וניהול אירועים (L2/L3)",
            bring_3: "תקשורת ברורה עם צוותי אבטחה, רשת ותמיכה",
            p1: "אני מנהל מערכות מנוסה עם מיקוד חזק בתשתיות IT ארגוניות וסביבות ייצור. אני מתמחה בניהול, תחזוקה ואופטימיזציה של תשתיות מבוססות Windows Server, כולל Active Directory, Group Policy, DNS ושירותי מערכת ליבה.",
            p2: "אני עוסק ביום-יום בניהול משתמשים וקצות קצה, סביבות וירטואליזציה ו-Microsoft 365, תוך הבטחת יציבות המערכת, אבטחה והמשכיות עסקית. אני מוכר בזכות הגישה השיטתית שלי, מיומנות בפתרון תקלות ויכולת לשתף פעולה ביעילות עם צוותי אבטחה, תקשורת ותמיכה.",
            p3: "המטרה שלי היא לתרום כמנהל מערכות אמין ומעשי, ולחזק את תשתיות ה-IT באמצעות בסט-פרקטיס, אוטומציה ושיפור מתמיד.",
            focus_title: "תחומי התמחות וכישורי ליבה",
            focus_1: "Windows Server (ניהול, תחזוקה, פתרון תקלות)",
            focus_2: "Active Directory, GPO, DNS",
            focus_3: "Microsoft 365 & Exchange Online",
            focus_4: "וירטואליזציה וסביבות VDI",
            focus_5: "אסטרטגיות גיבוי ושחזור",
            focus_6: "ניטור וניהול אירועים (L2/L3)",
            focus_7: "אוטומציה וסקריפטים (PowerShell, Bash)"
        },
        languages: {
            title: "שפות",
            list: "עברית, אנגלית, צרפתית (שליטה מלאה)"
        },
        experience: {
            title: "ניסיון תעסוקתי"
        },
        expr: {
            onetech: {
                title: "מנהל מערכות | תשתיות ואבטחה",
                loc: "ישראל",
                date: "אפריל 2025 - היום",
                desc1: "ניהול ותחזוקה של סביבות Windows Server (Active Directory, DNS, GPO) עבור תשתיות לקוח מרובות אתרים.",
                desc2: "ניהול סביבות Microsoft 365: משתמשים, רישיונות, אבטחה, Exchange Online, הרשאות ושיטות עבודה מומלצות.",
                desc3: "תפעול והגדרה של פתרונות אבטחה של Fortinet (FortiGate): חוקי חומת אש, VPN, סגמנטציית רשת וניטור.",
                desc4: "הטמעה וניהול שוטף של אסטרטגיות גיבוי והתאוששות מאסון באמצעות Veeam.",
                desc5: "תמיכה טכנית מתקדמת (דרג 2/3) ופתרון תקלות קריטיות במערכות ייצור.",
                desc6: "השתתפות בפרויקטי תשתית ואבטחה, כולל אופטימיזציה של ביצועים, הקשחת מערכות ושיפור אמינות השירות.",
                desc7: "שיתוף פעולה הדוק עם צוותי סייבר, רשתות ותמיכה."
            },
            ness: {
                title: "איש סיסטם - Ness Technologies",
                loc: "שדה התעופה בן גוריון",
                desc1: "התקנה, עדכון ושדרוג תחנות קצה באמצעות SCCM.",
                desc2: "מענה כאסקלציה חיצונית ב-Helpdesk, פתרון תקלות Windows.",
                desc3: "כתיבת סקריפטים ב-<strong>PowerShell</strong> ו-<strong>Bash</strong>.",
                desc4: "עבודה שוטפת בסביבת Windows כמו Active Directory, DNS, GPO.",
                desc5: "הובלת פרויקטים והשתלבות בפרויקטים של הטמעה, תוך שיתוף פעולה עם צוותים משיקים.",
                desc6: "עבודה עם טופולוגיות רשת מתקדמות ומערכות וירטואליזציה (Horizon VMWARE/VDI)."
            },
            mamram: {
                title: "טכנאי רשתות - יחידת ממר\"ם",
                loc: "צבא הגנה לישראל",
                desc1: "ניהול משתמשים, מחשבים וקבוצות באמצעות Active Directory.",
                desc2: "התקנה והגדרה של מחשבים חדשים, כולל תחזוקה שוטפת ועדכונים.",
                desc3: "ניהול ותמיכה ברשתות ותשתיות תקשורת, כולל הקמה, חיבור ותחזוקה.",
                desc4: "ניהול מערכות סודיות ברמת מידור \"סודי ביותר\", תוך שמירה על נהלי אבטחה."
            },
            netissime: {
                title: "התמחות וטכנאי - Netissime",
                loc: "וילרבאן, צרפת",
                desc1: "תיקון מחשבים נייחים וניידים והתקנת מערכות הפעלה.",
                desc2: "ניהול רשתות, כולל פריסה, תיקון ותחזוקה של ציוד ותשתיות.",
                desc3: "התקנה והגדרה של שרתים עבור לקוחות עסקיים.",
                desc4: "ניהול יומי של אתר החברה ב-WordPress/PrestaShop.",
                desc5: "כתיבת סקריפטים ב-PHP לניהול בסיסי נתונים."
            }
        },
        projects: {
            title: "פרויקטים אישיים",
            proj1: {
                title: "מעבדת תשתיות IT",
                desc: "תכנון ופריסה של סביבת אנטרפרייז מדומית, כולל Active Directory, DNS, DHCP, שרתי קבצים ו-GPO מאובטחים, לתרגול תרחישי ניהול מערכת מהעולם האמיתי."
            },
            proj2: {
                title: "אוטומציה ב-PowerShell",
                desc: "פיתוח חבילת סקריפטים לאוטומציה של משימות ניהוליות חוזרות (יצירת משתמשים, ניקוי לוגים, דוחות), המפחיתה משמעותית את זמן ההתערבות הידנית."
            },
            proj3: {
                title: "פורטפוליו אישי",
                desc: "פיתוח אתר פורטפוליו רספונסיבי ותלת-לשוני להצגת מיומנויות ופרויקטים, המדגים שליטה בטכנולוגיות אינטרנט מודרניות."
            }
        },
        education: {
            title: "השכלה והסמכות"
        },
        edu: {
            devops: { desc: "קורס DevOps Expert וניהול רשתות מחשוב." },
            network: {
                title: "מנהל רשתות",
                school: "מכללה למנהל, פתח תקווה",
                desc: "ניהול והקמת רשתות במהלך השירות הצבאי."
            },
            ccna: { desc: "קורס ניהול וטכנאות רשתות (CCNA) ואבטחת רשתות וסייבר." }
        },
        skills: {
            title: "כישורים טכניים",
            os: "מערכות הפעלה",
            virt: "וירטואליזציה",
            scripting: "סקריפטים ופיתוח",
            devops: "DevOps וענן",
            sysnet: "ניהול מערכות ורשתות",
            cyber: "אבטחת מידע וסייבר"
        },
        contact: {
            title: "בוא נדבר",
            location: "תל אביב, ישראל",
            availability: "פנוי להזדמנויות בישראל",
            name_ph: "שמך",
            email_ph: "האימייל שלך",
            msg_ph: "ההודעה שלך",
            submit: "שלח הודעה"
        }
    }
};

// Functions to resolve nested keys strings like 'nav.home'
function getNestedTranslation(obj, path) {
    return path.split('.').reduce((prev, curr) => {
        return prev ? prev[curr] : null;
    }, obj);
}

function updateContent(lang) {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getNestedTranslation(translations[lang], key);
        if (translation) {
            element.innerHTML = translation;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const translation = getNestedTranslation(translations[lang], key);
        if (translation) {
            element.setAttribute('placeholder', translation);
        }
    });

    // Handle RTL
    if (lang === 'he') {
        document.documentElement.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
    }

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Save preference
    localStorage.setItem('language', lang);
}

// Ensure event listeners are attached
document.addEventListener('DOMContentLoaded', () => {
    // Language Switcher
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            updateContent(lang);
        });
    });

    // Initial load
    const savedLang = localStorage.getItem('language') || 'fr';
    updateContent(savedLang);

    // Initial Theme Load (existing logic)
    const storedTheme = localStorage.getItem('theme');
    const themeIcon = document.querySelector('.theme-toggle i');
    if (storedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const icon = themeToggle.querySelector('i');

            if (document.body.classList.contains('light-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                localStorage.setItem('theme', 'light');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // Mobile Menu Logic
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) mobileMenu.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});
