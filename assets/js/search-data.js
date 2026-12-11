// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "desk-ai-vs-zero-trust-the-twin-pillars-of-cybersecurity-defense-in-2025",
          title: 'AI vs. Zero Trust: The Twin Pillars of Cybersecurity Defense in 2025',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/blog/ai-vs-zero-trust-2025.html";
            },},{id: "desk-awards",
          title: 'awards',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/awards.html";
            },},{id: "desk-blog",
          title: 'blog',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/blog.html";
            },},{id: "desk-certificate-wicys-grc-intensive",
          title: 'certificate — WiCyS GRC Intensive',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/certificates/wicys-grc/";
            },},{id: "desk-root",
          title: 'root',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/home.html";
            },},{id: "desk-someone-cloned-my-father-39-s-instagram-then-they-did-it-again",
          title: 'Someone Cloned My Father&amp;#39;s Instagram. Then They Did It Again.',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/blog/instagram-clone-article.html";
            },},{id: "desk-windows-server-amp-active-directory-home-lab",
          title: 'Windows Server &amp;amp; Active Directory Home Lab',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/projects/azure-homelab/";
            },},{id: "desk-threat-detection-with-amazon-guardduty",
          title: 'Threat Detection with Amazon GuardDuty',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/projects/guardduty/";
            },},{id: "desk-capstone-cyber-operations-response-plan",
          title: 'Capstone – Cyber Operations Response Plan',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/projects/incident-response/";
            },},{id: "desk-vulnerability-assessment-amp-penetration-testing-vapt",
          title: 'Vulnerability Assessment &amp;amp; Penetration Testing (VAPT)',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/projects/vapt/";
            },},{id: "desk-nypd-99th-precinct-security-governance",
          title: 'NYPD 99th Precinct – Security Governance',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/projects/wicys-grc/";
            },},{id: "desk-projects",
          title: 'projects',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/projects.html";
            },},{id: "desk-resume",
          title: 'resume',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/resume.html";
            },},{id: "desk-whoami",
          title: 'whoami',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/whoami.html";
            },},{id: "desk-why-smart-security-aware-people-still-fall-for-phishing",
          title: 'Why Smart, Security-Aware People Still Fall for Phishing?',
          description: "",
          section: "Desk",handler: () => {
              window.location.href = "/blog/why-smart-people-fall-for-phishing.html";
            },},{id: "news-paper-ai-vs-zero-trust-the-twin-pillars-of-cybersecurity-defense-in-2025-link",
          title: 'Paper “AI vs. Zero Trust: The Twin Pillars of Cybersecurity Defense in 2025...',
          description: "",
          section: "News",},{id: "news-worked-at-capgemini-technology-services-bengaluru-india-as-a-associate-consultant",
          title: 'Worked at Capgemini Technology Services, Bengaluru, India as a Associate Consultant.',
          description: "",
          section: "News",},{id: "news-graduated-from-model-engineering-college-thrikkakara-india-cusat-b-tech-in-cse",
          title: 'Graduated from Model Engineering College, Thrikkakara, India (CUSAT), B-Tech in CSE',
          description: "",
          section: "News",},{id: "news-graduated-from-york-university-toronto-canada-post-gradute-in-cybersecurity-operations",
          title: 'Graduated from York University, Toronto, Canada, Post -Gradute in Cybersecurity Operations',
          description: "",
          section: "News",},{id: "news-worked-at-kryptos-technologies-chennai-india-as-a-security-operations-center-soc-analyst",
          title: 'Worked at Kryptos Technologies, Chennai, India as a Security Operations Center(SOC) Analyst',
          description: "",
          section: "News",},{id: "news-spamgpt-the-new-face-of-phishing-as-a-service-spamgpt-the-new-face-of-phishing-as-a-service",
          title: '“SpamGPT:The New Face of Phishing-as-a-Service “. [SpamGPT: The New Face of Phishing-as-a-Service]',
          description: "",
          section: "News",},{id: "news-working-as-part-time-teaching-assistant-at-york-university-toronto-canada-for-cybersecurity-operations-course",
          title: 'Working as Part-time Teaching Assistant at York University, Toronto, Canada for Cybersecurity Operations...',
          description: "",
          section: "News",},{id: "news-someone-cloned-my-father-39-s-instagram-then-they-did-it-again",
          title: 'Someone Cloned My Father&amp;#39;s Instagram. Then They Did It Again.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/instagram-clone-article/";
            },},{id: "news-tryhackme-active-directory-basics-link",
          title: 'TryHackme Active Directory Basics “. 🎉✨ [link]',
          description: "",
          section: "News",},{id: "news-thm-active-directory-hardening-thm-active-directory-hardening",
          title: 'THM: Active Directory Hardening “. [THM: Active Directory Hardening]',
          description: "",
          section: "News",},{id: "news-tryhackme-burp-suite-basics-web-fundamentals-path-tryhackme-burp-suite-basics-web-fundamentals-path",
          title: '“TryHackMe Burp Suite Basics(Web Fundamentals Path) “. [TryHackMe Burp Suite Basics(Web Fundamentals Path)]...',
          description: "",
          section: "News",},{id: "news-tryhackme-burp-suite-reapter-walkthrough-tryhackme-burp-suite-reapter-walkthrough",
          title: '“**TryHackme Burp Suite Reapter Walkthrough ** “ [TryHackme Burp Suite Reapter Walkthrough]',
          description: "",
          section: "News",},{id: "news-why-smart-security-aware-people-still-fall-for-phishing",
          title: 'Why Smart, Security-Aware People Still Fall for Phishing?',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/why-smart-people-fall-for-phishing/";
            },},{id: "projects-cybersecurity-incident-response-plan",
          title: 'Cybersecurity Incident Response Plan',
          description: "Comprehensive incident response framework for Big Leaf Enterprise",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-vulnerability-assessment-amp-penetration-testing-vapt",
          title: 'Vulnerability Assessment &amp;amp; Penetration Testing (VAPT)',
          description: "Comprehensive security assessments of web applications and internal networks",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-ai-powered-security-alert-automation",
          title: 'AI-Powered Security Alert Automation',
          description: "Automating Microsoft Defender alerts using artificial intelligence",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-windows-server-amp-active-directory-lab",
          title: 'Windows Server &amp;amp; Active Directory Lab',
          description: "Enterprise infrastructure deployment on Azure Cloud",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
