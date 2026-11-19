const translations = {
  fr: {
    brand: { name: "Samuel Bentouza" },
    ui: { skip: "Aller au contenu", mainNav: "Navigation principale", home: "Accueil", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu", languageChoice: "Choix de la langue", chooseLanguage: "Choisir la langue", changeTheme: "Changer le thème", lightTheme: "Activer le thème clair", darkTheme: "Activer le thème sombre", filterProjects: "Filtrer les projets", keyPoints: "Points clés" },
    seo: { title: "Samuel Bentouza | Administrateur Système", description: "Portfolio de Samuel Bentouza, administrateur système spécialisé en infrastructure Windows, Microsoft 365, automatisation et cybersécurité.", socialDescription: "Infrastructure Windows, Microsoft 365, cybersécurité, automatisation et projets web." },
    nav: { home: "Accueil", about: "À propos", experience: "Expérience", skills: "Compétences", projects: "Projets", contact: "Contact" },
    hero: { subtitle: "Bonjour, je suis", sticker: "En production", benchTitle: "En ce moment sur l'établi", bench1: "Inventaire privé de mes dépôts, domaines et déploiements.", bench2: "Gestionnaire de téléchargements auto-hébergé qui reprend après une coupure.", bench3: "Pilotage local d'agents de développement, avec validations de sécurité.", title: "Administrateur Système", role: "Infrastructure • Windows • Microsoft 365 • Sécurité", bio: "J'administre, sécurise et améliore des environnements informatiques de production, avec une approche orientée stabilité, disponibilité et automatisation.", skytraceLive: "Voir SkyTrace en direct", projects: "Voir mes projets", cv: "Télécharger mon CV", cvPdf: "CV en PDF", cvWord: "CV en Word", contact: "Me contacter", point1: "Support et administration N2/N3", point2: "Environnements multi-sites", point3: "Automatisation PowerShell et Bash" },
    about: { kicker: "Profil", title: "À propos", lead: "Administrateur système expérimenté, spécialisé dans les infrastructures Windows, Microsoft 365 et les environnements de production.", p1: "Je travaille sur l'administration de Windows Server, Active Directory, GPO, DNS, la virtualisation, la sauvegarde, la supervision et la résolution d'incidents.", p2: "Mon objectif est de rendre les systèmes plus fiables, plus sûrs et plus simples à exploiter grâce aux bonnes pratiques et à l'automatisation.", valueTitle: "Ce que j'apporte", value1: "Stabilité et sécurité des services", value2: "Diagnostic méthodique et résolution d'incidents", value3: "Automatisation des tâches récurrentes", value4: "Collaboration avec les équipes réseau, sécurité et support" },
    stats: { label: "Chiffres clés", years: "Années d'expérience", workstations: "Postes remplacés", users: "Utilisateurs d'un site déployé" },
    experience: { kicker: "Parcours", title: "Expérience professionnelle", one: { title: "Administrateur Système | Infrastructure & Sécurité", company: "ONE Technologies · pour Alon Blue Square · Israël", date: "Avril 2025 — Présent", p1: "Administration de Windows Server, Active Directory, DNS et GPO pour des infrastructures clients multi-sites.", p2: "Gestion Microsoft 365, Exchange Online, utilisateurs, permissions et sécurité.", p3: "Support N2/N3, sauvegarde, virtualisation, supervision et participation aux projets d'infrastructure." }, ness: { title: "Ingénieur Système", company: "Ness Technologies · pour l’Israel Airports Authority (aéroport Ben Gourion)", p1: "Gestion et migration de postes Windows via SCCM dans un environnement à grande échelle.", p2: "Support N2/N3, Active Directory, DNS, GPO et VMware Horizon/VDI.", p3: "Création de scripts PowerShell et Bash pour automatiser les opérations." }, mamram: { title: "Technicien Réseau & Gestionnaire Réseau", company: "Unité MAMRAM · Armée de Défense d'Israël", p1: "Administration des utilisateurs, postes, serveurs et équipements réseau.", p2: "Maintenance d'environnements sensibles selon des procédures de sécurité strictes." } },
    skills: { kicker: "Expertise", title: "Compétences techniques", systems: "Systèmes", cloud: "Cloud & Microsoft 365", security: "Sécurité", virtualization: "Virtualisation & sauvegarde", automation: "Automatisation", devops: "DevOps & Web" },
    projects: { shkhenim: { desc: "Plateforme de quartier reliant habitants et prestataires locaux, avec annonces, messagerie privée et notifications." }, yombeyomo: { desc: "Site de consultation de contenus d'étude quotidienne, notamment Hayom Yom, en cours d'amélioration." }, kicker: "Réalisations", title: "Projets & applications", personalTitle: "Projets personnels", intro: "Une sélection de projets fonctionnels mêlant cybersécurité, administration système et développement web.", filters: { all: "Tous", security: "Cybersécurité", web: "Applications web", system: "Système" }, security: { category: "Cybersécurité", alt: "Aperçu de l'audit de sécurité de domaine dans IT Security Assistant", desc: "Suite d'outils pour analyser des URL, e-mails, domaines, adresses IP, certificats SSL, en-têtes HTTP, hash, mots de passe et QR codes." }, webapp: "Application web", source: "Code source", live: "Voir le site", system: "Administration système", lyrics: { desc: "Application multilingue pour enregistrer, rechercher, classer et consulter des paroles, avec favoris, prise en charge RTL et mode karaoké." }, rapido: { desc: "Accélérateur de téléchargements Windows open source : connexions multiples, reprise, planification et extension Chrome.", site: "Site Rapido" }, skytrace: { desc: "Suivi des vols en temps réel au-dessus d'Israël et de la région, sur données ADS-B ouvertes. Carte interactive, recherche par vol, indicatif ou aéroport, filtres.", heading: "SkyTrace - démo interactive", open: "Ouvrir la démo en direct", illustration: "Illustration", value: "Ce projet montre ma capacité à relier des données externes à une interface interactive, multilingue et utilisable sur mobile.", guide: "Cherchez TLV, ajustez l'altitude, ouvrez la fiche d'un avion.", adsb: "Données ADS-B en direct", map: "Carte interactive", languages: "FR / EN / HE avec RTL", mobile: "Affichage mobile", filters: "Filtres" }, kids: { category: "Jeux pour enfants", desc: "Plateforme de jeux éducatifs et ludiques pour enfants, conçue pour une utilisation simple sur ordinateur, tablette et mobile." }, price: { category: "Comparaison internationale", alt: "Aperçu illustré de l’application Price Comparator", desc: "Comparateur international de prix de mode permettant de choisir une marque et plusieurs pays, puis d'accéder rapidement aux boutiques locales correspondantes." }, market: { category: "Actualité & marchés", alt: "Aperçu illustré de l’application Market and News", desc: "Application combinant des flux RSS publics et des indicateurs de marché, avec des synthèses d'actualité et des analyses consacrées à Israël, à l'international et aux marchés financiers." }, portfolio: { title: "Portfolio personnel", desc: "Portfolio responsive et trilingue présentant mon parcours, mes compétences et mes projets techniques." }, rapido: { category: "Outil Windows", download: "Suivre le développement", alt: "Aperçu de Rapido, gestionnaire de téléchargement", desc: "Gestionnaire de téléchargement auto-hébergé : téléchargement multi-connexions avec reprise après coupure ou redémarrage, capture des vidéos, planificateur et extension Chrome qui intercepte les téléchargements." }, agentdashboard: { desc: "Tableau de bord local pour suivre et piloter des agents de développement, avec isolation des exécutions et validations de sécurité en cours." }, servicepulse: { desc: "Projet en développement : inventaire privé des dépôts, domaines et déploiements, avec accès administrateur unique." }, powershell: { title: "Automatisation PowerShell", desc: "Scripts d'automatisation pour la gestion des utilisateurs, les rapports, la maintenance et les opérations Microsoft 365." }, lab: { title: "Laboratoire Infrastructure IT", desc: "Environnement d'entreprise simulé avec Active Directory, DNS, DHCP, serveurs de fichiers, GPO et scénarios de sécurisation." } },
    contact: { kicker: "Contact", title: "Contact", copy: "Disponible pour des opportunités en administration système, infrastructure, sécurité et automatisation.", name: "Nom", email: "E-mail", message: "Message", submit: "Envoyer le message", note: "Je réponds généralement sous 48 heures.", sending: "Envoi en cours…", success: "Message envoyé avec succès, merci !", error: "Une erreur est survenue. Écrivez-moi directement à shmouel6@gmail.com." },
    footer: { rights: "Tous droits réservés.", top: "Retour en haut" }
  },
  en: {
    brand: { name: "Samuel Bentouza" },
    ui: { skip: "Skip to content", mainNav: "Main navigation", home: "Home", openMenu: "Open menu", closeMenu: "Close menu", languageChoice: "Language selection", chooseLanguage: "Choose language", changeTheme: "Change theme", lightTheme: "Switch to light theme", darkTheme: "Switch to dark theme", filterProjects: "Filter projects", keyPoints: "Key points" },
    seo: { title: "Samuel Bentouza | System Administrator", description: "Samuel Bentouza’s portfolio — System Administrator specializing in Windows infrastructure, Microsoft 365, automation and cybersecurity.", socialDescription: "Windows infrastructure, Microsoft 365, cybersecurity, automation and web projects." },
    nav: { home: "Home", about: "About", experience: "Experience", skills: "Skills", projects: "Projects", contact: "Contact" },
    hero: { subtitle: "Hello, I'm", sticker: "In production", benchTitle: "On the bench right now", bench1: "Private inventory of my repos, domains and deployments.", bench2: "Self-hosted download manager that resumes after a cut.", bench3: "Local control of coding agents, with security checks.", title: "System Administrator", role: "Infrastructure • Windows • Microsoft 365 • Security", bio: "I administer, secure and improve production IT environments with a focus on stability, availability and automation.", skytraceLive: "See SkyTrace live", projects: "View my projects", cv: "Download my resume", cvPdf: "CV in PDF", cvWord: "CV in Word", contact: "Contact me", point1: "L2/L3 support and administration", point2: "Multi-site environments", point3: "PowerShell and Bash automation" },
    stats: { label: "Key figures", years: "Years of experience", workstations: "Workstations replaced", users: "Users on a deployed site" },
    about: { kicker: "Profile", title: "About", lead: "Experienced System Administrator specializing in Windows infrastructure, Microsoft 365 and production environments.", p1: "I work with Windows Server, Active Directory, Group Policy, DNS, virtualization, backup, monitoring and incident resolution.", p2: "My goal is to make systems more reliable, secure and easier to operate through best practices and automation.", valueTitle: "What I bring", value1: "Service stability and security", value2: "Methodical troubleshooting and incident resolution", value3: "Automation of recurring tasks", value4: "Collaboration with network, security and support teams" },
    experience: { kicker: "Career", title: "Professional experience", one: { title: "System Administrator | Infrastructure & Security", company: "ONE Technologies · for Alon Blue Square · Israel", date: "April 2025 — Present", p1: "Administration of Windows Server, Active Directory, DNS and GPO for multi-site client infrastructures.", p2: "Microsoft 365, Exchange Online, user, permission and security management.", p3: "L2/L3 support, backup, virtualization, monitoring and infrastructure projects." }, ness: { title: "System Engineer", company: "Ness Technologies · for the Israel Airports Authority (Ben Gurion Airport)", p1: "Management and migration of Windows endpoints with SCCM in a large-scale environment.", p2: "L2/L3 support, Active Directory, DNS, GPO and VMware Horizon/VDI.", p3: "PowerShell and Bash scripts to automate operations." }, mamram: { title: "Network Technician & Network Administrator", company: "MAMRAM Unit · Israel Defense Forces", p1: "Administration of users, endpoints, servers and network equipment.", p2: "Maintenance of sensitive environments under strict security procedures." } },
    skills: { kicker: "Expertise", title: "Technical skills", systems: "Systems", cloud: "Cloud & Microsoft 365", security: "Security", virtualization: "Virtualization & backup", automation: "Automation", devops: "DevOps & Web" },
    projects: { shkhenim: { desc: "Neighborhood platform connecting residents and local service providers, with listings, private messaging and notifications." }, yombeyomo: { desc: "Website for daily study content, including Hayom Yom, currently being improved." }, kicker: "Work", title: "Projects & applications", personalTitle: "Side projects", intro: "A selection of working projects combining cybersecurity, system administration and web development.", filters: { all: "All", security: "Cybersecurity", web: "Web apps", system: "Systems" }, security: { category: "Cybersecurity", alt: "Preview of the domain security audit in IT Security Assistant", desc: "A toolkit for analyzing URLs, emails, domains, IP addresses, SSL certificates, HTTP headers, hashes, passwords and QR codes." }, webapp: "Web application", source: "Source code", live: "View website", system: "System administration", lyrics: { desc: "A multilingual app to save, search, organize and read lyrics, with favorites, RTL support and karaoke mode." }, rapido: { desc: "Open-source Windows download accelerator with multi-connection transfers, resume, scheduling and a Chrome extension.", site: "Rapido website" }, skytrace: { desc: "Real-time flight tracking over Israel and the surrounding region using open ADS-B data. Interactive map, search by flight, callsign or airport, and filters.", heading: "SkyTrace - interactive demo", open: "Open the live demo", illustration: "Illustration", value: "This project demonstrates my ability to connect external data to an interactive, multilingual, mobile-friendly interface.", guide: "Search for TLV, adjust the altitude, and open an aircraft's details.", adsb: "Live ADS-B data", map: "Interactive map", languages: "FR / EN / HE with RTL", mobile: "Mobile display", filters: "Filters" }, kids: { category: "KIDS", desc: "An educational and entertaining game platform for children, designed for easy use on desktop, tablet and mobile." }, price: { category: "International comparison", alt: "Illustrated preview of the Price Comparator application", desc: "An international fashion price-comparison app for choosing a brand and several countries, then quickly opening the corresponding local stores." }, market: { category: "News & markets", alt: "Illustrated preview of the Market and News application", desc: "An app combining public RSS feeds and market indicators to provide news summaries and analysis for Israel, international affairs and financial markets." }, portfolio: { title: "Personal portfolio", desc: "A responsive trilingual portfolio presenting my experience, skills and technical projects." }, rapido: { category: "Windows tool", download: "Follow development", alt: "Preview of Rapido, a download manager", desc: "A self-hosted download manager: multi-connection downloads that resume after network drops or reboots, video capture, a scheduler and a Chrome extension that takes over browser downloads." }, agentdashboard: { desc: "Local dashboard to monitor and manage development agents, with isolated executions and security validation in progress." }, servicepulse: { desc: "Work in progress: private inventory of repositories, domains and deployments, with single-admin access." }, powershell: { title: "PowerShell automation", desc: "Automation scripts for user management, reporting, maintenance and Microsoft 365 operations." }, lab: { title: "IT Infrastructure Lab", desc: "A simulated enterprise environment with Active Directory, DNS, DHCP, file servers, GPO and security scenarios." } },
    contact: { kicker: "Contact", title: "Contact", copy: "Available for opportunities in system administration, infrastructure, security and automation.", name: "Name", email: "Email", message: "Message", submit: "Send message", note: "I usually reply within 48 hours.", sending: "Sending…", success: "Message sent successfully, thank you!", error: "Something went wrong. Please email me directly at shmouel6@gmail.com." },
    footer: { rights: "All rights reserved.", top: "Back to top" }
  },
  he: {
    brand: { name: "שמואל בנטוזה" },
    ui: { skip: "דלג לתוכן", mainNav: "ניווט ראשי", home: "דף הבית", openMenu: "פתיחת התפריט", closeMenu: "סגירת התפריט", languageChoice: "בחירת שפה", chooseLanguage: "בחירת שפה", changeTheme: "החלפת ערכת נושא", lightTheme: "מעבר לערכת נושא בהירה", darkTheme: "מעבר לערכת נושא כהה", filterProjects: "סינון פרויקטים", keyPoints: "נקודות מרכזיות" },
    seo: { title: "שמואל בנטוזה | מנהל מערכות", description: "תיק העבודות של שמואל בנטוזה, מנהל מערכות המתמחה בתשתיות Windows, ‏Microsoft 365, אוטומציה ואבטחת סייבר.", socialDescription: "תשתיות Windows, ‏Microsoft 365, אבטחת סייבר, אוטומציה ופרויקטי Web." },
    nav: { home: "בית", about: "אודות", experience: "ניסיון", skills: "כישורים", projects: "פרויקטים", contact: "יצירת קשר" },
    stats: { label: "נתונים מרכזיים", years: "שנות ניסיון", workstations: "עמדות שהוחלפו", users: "משתמשים באתר שהוקם" },
    hero: { subtitle: "שלום, אני", sticker: "בייצור", benchTitle: "כרגע על שולחן העבודה", bench1: "מלאי פרטי של המאגרים, הדומיינים והפריסות שלי.", bench2: "מנהל הורדות באירוח עצמי שממשיך אחרי ניתוק.", bench3: "ניהול מקומי של סוכני פיתוח, עם בדיקות אבטחה.", title: "מנהל מערכות", role: "תשתיות • Windows • Microsoft 365 • אבטחה", bio: "אני מנהל, מאבטח ומשפר סביבות IT ייצור, עם דגש על יציבות, זמינות ואוטומציה.", skytraceLive: "צפייה חיה ב-SkyTrace", projects: "לצפייה בפרויקטים", cv: "הורדת קורות חיים", cvPdf: "קורות חיים ב-PDF", cvWord: "קורות חיים ב-Word", contact: "יצירת קשר", point1: "תמיכה וניהול L2/L3", point2: "סביבות מרובות אתרים", point3: "אוטומציה עם PowerShell ו-Bash" },
    about: { kicker: "פרופיל", title: "אודות", lead: "מנהל מערכות מנוסה המתמחה בתשתיות Windows, Microsoft 365 וסביבות ייצור.", p1: "אני עובד עם Windows Server, Active Directory, GPO, DNS, וירטואליזציה, גיבוי, ניטור ופתרון תקלות.", p2: "המטרה שלי היא להפוך מערכות לאמינות, מאובטחות ופשוטות יותר לתפעול באמצעות שיטות עבודה מומלצות ואוטומציה.", valueTitle: "מה אני מביא", value1: "יציבות ואבטחת שירותים", value2: "אבחון שיטתי ופתרון תקלות", value3: "אוטומציה של משימות חוזרות", value4: "שיתוף פעולה עם צוותי רשת, אבטחה ותמיכה" },
    experience: { kicker: "קריירה", title: "ניסיון מקצועי", one: { title: "מנהל מערכות | תשתיות ואבטחה", company: "ONE Technologies · עבור Alon Blue Square · ישראל", date: "אפריל 2025 — היום", p1: "ניהול Windows Server, Active Directory, DNS ו-GPO עבור תשתיות לקוח מרובות אתרים.", p2: "ניהול Microsoft 365, Exchange Online, משתמשים, הרשאות ואבטחה.", p3: "תמיכת L2/L3, גיבוי, וירטואליזציה, ניטור ופרויקטי תשתית." }, ness: { title: "מהנדס מערכות", company: "Ness Technologies · עבור רשות שדות התעופה בישראל (נמל התעופה בן גוריון)", p1: "ניהול והגירה של תחנות Windows באמצעות SCCM בסביבה רחבת היקף.", p2: "תמיכת L2/L3, Active Directory, DNS, GPO ו-VMware Horizon/VDI.", p3: "כתיבת סקריפטים ב-PowerShell וב-Bash לאוטומציה." }, mamram: { title: "טכנאי רשת ומנהל רשת", company: "יחידת ממר״ם · צה״ל", p1: "ניהול משתמשים, תחנות, שרתים וציוד רשת.", p2: "תחזוקת סביבות רגישות בהתאם לנהלי אבטחה מחמירים." } },
    skills: { kicker: "מומחיות", title: "כישורים טכניים", systems: "מערכות", cloud: "ענן ו-Microsoft 365", security: "אבטחה", virtualization: "וירטואליזציה וגיבוי", automation: "אוטומציה", devops: "DevOps ופיתוח Web" },
    projects: { shkhenim: { desc: "פלטפורמה שכונתית המחברת בין תושבים לנותני שירות מקומיים, עם מודעות, הודעות פרטיות והתראות." }, yombeyomo: { desc: "אתר לתכני לימוד יומיים, כולל היום יום, הנמצא בתהליך שיפור." }, kicker: "פרויקטים", title: "פרויקטים ואפליקציות", personalTitle: "פרויקטים אישיים", intro: "מבחר פרויקטים פעילים המשלבים סייבר, ניהול מערכות ופיתוח Web.", filters: { all: "הכול", security: "סייבר", web: "אפליקציות Web", system: "מערכות" }, security: { category: "סייבר", alt: "תצוגה מקדימה של ביקורת אבטחת הדומיין ב-IT Security Assistant", desc: "ערכת כלים לניתוח כתובות URL, דוא״ל, דומיינים, כתובות IP, תעודות SSL, כותרות HTTP, Hash, סיסמאות וקודי QR." }, webapp: "אפליקציית Web", source: "קוד מקור", live: "לצפייה באתר", system: "ניהול מערכות", lyrics: { desc: "אפליקציה רב-לשונית לשמירה, חיפוש, מיון וצפייה במילות שירים, עם מועדפים, תמיכת RTL ומצב קריוקי." }, rapido: { desc: "מאיץ הורדות בקוד פתוח ל-Windows, עם חיבורים מקבילים, חידוש הורדה, תזמון ותוסף Chrome.", site: "אתר Rapido" }, skytrace: { desc: "מעקב בזמן אמת אחר טיסות מעל ישראל והאזור באמצעות נתוני ADS-B פתוחים. מפה אינטראקטיבית, חיפוש לפי טיסה, אות קריאה או שדה תעופה, ומסננים.", heading: "SkyTrace - הדגמה אינטראקטיבית", open: "פתיחת ההדגמה החיה", illustration: "איור", value: "הפרויקט מדגים את היכולת שלי לחבר נתונים חיצוניים לממשק אינטראקטיבי, רב-לשוני ונוח לשימוש בנייד.", guide: "חפשו TLV, התאימו את הגובה ופתחו את פרטי המטוס.", adsb: "נתוני ADS-B בזמן אמת", map: "מפה אינטראקטיבית", languages: "FR / EN / HE עם תמיכה ב-RTL", mobile: "תצוגה בנייד", filters: "מסננים" }, kids: { category: "ילדים", desc: "פלטפורמת משחקים חינוכיים ומהנים לילדים, המותאמת לשימוש פשוט במחשב, בטאבלט ובנייד." }, price: { category: "השוואה בינלאומית", alt: "תצוגה מקדימה של אפליקציית Price Comparator", desc: "אפליקציה להשוואת מחירי אופנה בין מדינות, המאפשרת לבחור מותג ומספר מדינות ולפתוח במהירות את החנויות המקומיות המתאימות." }, market: { category: "חדשות ושווקים", alt: "תצוגה מקדימה של אפליקציית Market and News", desc: "אפליקציה המשלבת עדכונים מפידי RSS ציבוריים ומדדי שוק, עם סיכומי חדשות וניתוחים על ישראל, העולם והשווקים הפיננסיים." }, portfolio: { title: "תיק עבודות אישי", desc: "תיק עבודות רספונסיבי ותלת-לשוני המציג את הניסיון, הכישורים והפרויקטים שלי." }, rapido: { category: "כלי ל-Windows", download: "מעקב אחר הפיתוח", alt: "תצוגה מקדימה של Rapido, מנהל הורדות", desc: "מנהל הורדות באירוח עצמי: הורדה בחיבורים מקבילים עם המשך אחרי ניתוק או הפעלה מחדש, הורדת סרטונים, מתזמן ותוסף Chrome שמנתב אליו את ההורדות מהדפדפן." }, agentdashboard: { desc: "לוח בקרה מקומי לניהול ומעקב אחר סוכני פיתוח, עם בידוד הרצות ובדיקות אבטחה בתהליך." }, servicepulse: { desc: "פרויקט בפיתוח: מלאי פרטי של מאגרים, דומיינים ופריסות, עם גישה למנהל יחיד." }, powershell: { title: "אוטומציה ב-PowerShell", desc: "סקריפטים לניהול משתמשים, דוחות, תחזוקה ופעולות Microsoft 365." }, lab: { title: "מעבדת תשתיות IT", desc: "סביבת ארגון מדומה עם Active Directory, DNS, DHCP, שרתי קבצים, GPO ותרחישי אבטחה." } },
    contact: { kicker: "יצירת קשר", title: "צור קשר", copy: "זמין להזדמנויות בניהול מערכות, תשתיות, אבטחה ואוטומציה.", name: "שם", email: "דוא״ל", message: "הודעה", submit: "שליחת הודעה", note: "אני משיב בדרך כלל תוך 48 שעות.", sending: "שולח…", success: "ההודעה נשלחה בהצלחה, תודה!", error: "אירעה שגיאה. אפשר לכתוב לי ישירות לכתובת shmouel6@gmail.com." },
    footer: { rights: "כל הזכויות שמורות.", top: "חזרה למעלה" }
  }
};

const getTranslation = (lang, key) => key.split('.').reduce((value, part) => value?.[part], translations[lang]);

function setLanguage(lang) {
  if (!translations[lang]) return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  localStorage.setItem('portfolio-language', lang);
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const value = getTranslation(lang, element.dataset.i18n);
    if (typeof value === 'string') element.textContent = value;
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    const value = getTranslation(lang, element.dataset.i18nAriaLabel);
    if (typeof value === 'string') element.setAttribute('aria-label', value);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(element => {
    const value = getTranslation(lang, element.dataset.i18nAlt);
    if (typeof value === 'string') element.setAttribute('alt', value);
  });
  const seo = translations[lang].seo;
  if (seo) {
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', seo.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', seo.socialDescription);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', seo.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', seo.socialDescription);
  }
  document.querySelectorAll('.lang-btn').forEach(button => button.classList.toggle('active', button.dataset.lang === lang));
}

const menuButton = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
function closeMobileMenu() {
  navMenu?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  const lang = document.documentElement.lang;
  menuButton?.setAttribute('aria-label', getTranslation(lang, 'ui.openMenu'));
}
menuButton?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  const lang = document.documentElement.lang;
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', getTranslation(lang, isOpen ? 'ui.closeMenu' : 'ui.openMenu'));
});
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMobileMenu));
document.querySelectorAll('.lang-btn').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));

const langToggle = document.getElementById('lang-toggle');
const langMenu = document.getElementById('lang-menu');
function closeLangMenu() {
  langMenu?.classList.remove('open');
  langToggle?.setAttribute('aria-expanded', 'false');
}
langToggle?.addEventListener('click', event => {
  event.stopPropagation();
  const isOpen = langMenu.classList.toggle('open');
  langToggle.setAttribute('aria-expanded', String(isOpen));
});
langMenu?.querySelectorAll('.lang-btn').forEach(button => button.addEventListener('click', closeLangMenu));
document.addEventListener('click', event => {
  if (langMenu?.classList.contains('open') && !langMenu.contains(event.target) && event.target !== langToggle) closeLangMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLangMenu();
    closeMobileMenu();
  }
});

const themeButton = document.getElementById('theme-toggle');
const themeIcon = themeButton?.querySelector('i');
function applyTheme(theme) {
  const light = theme === 'light';
  const lang = document.documentElement.lang;
  document.body.classList.toggle('light-mode', light);
  if (themeIcon) themeIcon.className = light ? 'fas fa-sun' : 'fas fa-moon';
  themeButton?.setAttribute('aria-label', getTranslation(lang, light ? 'ui.darkTheme' : 'ui.lightTheme'));
  themeButton?.setAttribute('aria-pressed', String(light));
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
  const personalGrid = document.getElementById('personal-projects-grid');
  const personalTitle = document.getElementById('personal-projects-title');
  if (personalGrid && personalTitle) {
    const hasVisiblePersonalProject = [...personalGrid.querySelectorAll('.project-card')].some(card => !card.classList.contains('hidden'));
    personalTitle.hidden = !hasVisiblePersonalProject;
  }
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));

const contactForm = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');
contactForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const lang = document.documentElement.lang;
  if (submitButton.disabled) return;
  submitButton.disabled = true;
  submitButton.setAttribute('aria-disabled', 'true');
  if (formNote) {
    formNote.removeAttribute('data-i18n');
    formNote.textContent = getTranslation(lang, 'contact.sending');
  }
  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('submit failed');
    contactForm.reset();
    if (formNote) {
      formNote.removeAttribute('data-i18n');
      formNote.textContent = getTranslation(lang, 'contact.success');
    }
  } catch {
    if (formNote) {
      formNote.removeAttribute('data-i18n');
      formNote.textContent = getTranslation(lang, 'contact.error');
    }
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute('aria-disabled');
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

const savedLanguage = localStorage.getItem('portfolio-language') || 'fr';
const savedTheme = localStorage.getItem('portfolio-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
setLanguage(savedLanguage);
applyTheme(savedTheme);

// Menu déroulant de téléchargement du CV (PDF / Word)
(function () {
  const toggle = document.getElementById('cv-toggle');
  const menu = document.getElementById('cv-menu');
  if (!toggle || !menu) return;
  const setOpen = (open) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', (e) => { e.stopPropagation(); setOpen(menu.hidden); });
  document.addEventListener('click', (e) => { if (!menu.contains(e.target) && e.target !== toggle) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
})();

// ---- Animations d'entrée (désactivées si mouvement réduit) ----
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.classList.add('anim-ready');

  // Cascade : délai croissant par carte dans un même groupe
  const counts = new Map();
  document.querySelectorAll('.anim-card').forEach(card => {
    const i = counts.get(card.parentElement) || 0;
    counts.set(card.parentElement, i + 1);
    card.style.setProperty('--d', `${i * 90}ms`);
  });

  // Cartes qui deviennent visibles via le filtre des projets
  const mo = new MutationObserver(muts => muts.forEach(m => {
    const card = m.target;
    if (!card.classList.contains('hidden') && !card.classList.contains('is-in')) card.classList.add('is-in');
  }));
  document.querySelectorAll('.anim-card').forEach(card => mo.observe(card, { attributes: true, attributeFilter: ['class'] }));

  // Compteurs : départ à zéro, puis décompte
  const counters = document.querySelectorAll('.stat strong');
  counters.forEach(el => { el.textContent = '0' + (el.dataset.suffix || ''); });
  const countUp = el => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const lang = root.lang === 'he' ? 'he-IL' : (root.lang || 'fr');
    const start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString(lang) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('is-in');
    if (el.classList.contains('stats-row')) counters.forEach(countUp);
    io.unobserve(el);
  }), { threshold: 0.2 });

  document.querySelectorAll('.anim-card, .anim-timeline, .timeline-item, .stats-row').forEach(el => io.observe(el));

  // Terminal : les lignes apparaissent une à une
  document.querySelectorAll('.terminal-body p').forEach((p, i) => {
    setTimeout(() => p.classList.add('line-in'), 400 + i * 450);
  });

  // Rôle du hero : effet de frappe au chargement
  const role = document.querySelector('.hero-role');
  if (role) {
    const full = role.textContent;
    role.textContent = '';
    role.classList.add('typing');
    let i = 0;
    const timer = setInterval(() => {
      i++;
      role.textContent = full.slice(0, i);
      if (i >= full.length) { clearInterval(timer); role.classList.remove('typing'); }
    }, 38);
  }
})();

// ---- Effets visuels (désactivés si mouvement réduit) ----
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (fine) {
    // Curseur personnalisé
    document.body.classList.add('fx-cursor');
    const dot = document.querySelector('.fx-cursor-dot');
    const halo = document.querySelector('.fx-cursor-halo');
    let mx = -100, my = -100, hx = -100, hy = -100;
    window.addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    const follow = () => {
      hx += (mx - hx) * 0.18; hy += (my - hy) * 0.18;
      halo.style.left = hx + 'px'; halo.style.top = hy + 'px';
      requestAnimationFrame(follow);
    };
    follow();
    const target = 'a, button, .btn, .project-card, .skill-card';
    document.addEventListener('pointerover', e => { if (e.target.closest(target)) halo.classList.add('is-hover'); });
    document.addEventListener('pointerout', e => { if (e.target.closest(target)) halo.classList.remove('is-hover'); });

    // Boutons magnétiques
    document.querySelectorAll('.hero-actions .btn-primary, .nav-cta').forEach(el => {
      el.classList.add('fx-magnetic');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // Particules du hero
  const canvas = document.querySelector('.fx-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, pts = [], visible = true;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(70, Math.floor(w * h / 16000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
        c: Math.random() < 0.5 ? '255,181,71' : '255,107,74'
      }));
    };
    resize();
    window.addEventListener('resize', resize);
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(hero);
    hero.addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    const draw = () => {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d2 = Math.max(dx * dx + dy * dy, 100);
          if (d2 < 12000) { p.vx += dx / d2 * 30; p.vy += dy / d2 * 30; }
          p.vx *= 0.98; p.vy *= 0.98;
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
          ctx.beginPath();
          ctx.fillStyle = `rgba(${p.c}, 0.75)`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    };
    draw();
  }
})();
