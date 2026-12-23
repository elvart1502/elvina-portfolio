/* ==========================================================================
   SITE DATA: the one place to edit links, resumes and projects.

   Links
   - Any link left as "" is hidden everywhere it appears (buttons, footer, contact).
   - Add a LinkedIn URL or email here and it appears automatically.

   Resumes
   - Put each PDF in the /files folder and set its "file" path, for example
     "files/Elvina-Arthur-Consulting-Resume.pdf". Leave "file" as "" to hide the
     open and download buttons for that resume.

   Projects
   - Cards appear in the order listed. Projects with featured: 1, 2 or 3 appear on
     the homepage, in that order.
   - "caseStudy" is the page under /projects. Leave it "" for projects without one.
   - Every entry in "links" is optional. Empty strings are hidden.
   - "tags" may use: Consulting, Analytics, Cybersecurity, Applied AI, Product, Web.
   ========================================================================== */
window.SITE = {
  name: "Elvina Arthur",

  links: {
    linkedin: "https://www.linkedin.com/in/elvina-arthur/",
    github: "https://github.com/elvart1502",
    email: "edarthur@smu.edu"                  // e.g. "you@example.com"
  },

  resumes: [
    {
      key: "consulting",
      label: "Consulting Resume",
      focus: "Problem framing, business analysis and AI strategy work for consulting and AI product roles.",
      file: ""                                 // e.g. "files/Elvina-Arthur-Consulting-Resume.pdf"
    },
    {
      key: "analytics",
      label: "Analytics Resume",
      focus: "Statistical modeling, data visualization and measured results from analytics projects.",
      file: ""
    },
    {
      key: "cybersecurity",
      label: "Cybersecurity Resume",
      focus: "Identity and access security, login systems and IT support experience in healthcare.",
      file: "files/Elvina-Arthur-Cybersecurity-Resume.pdf"
    }
  ],

  projects: [
    {
      slug: "cfpb-complaint-intelligence",
      title: "Auto Loan Complaint Intelligence",
      kind: "Personal project",
      status: "Public CFPB data · $0 · Prototype runs in the browser",
      tags: ["Consulting", "Analytics", "Applied AI"],
      featured: 1,
      role: "Individual. I defined the problem, the rules and the test. AI assistance wrote the code and produced the AI labels.",
      summary: "Can AI sort consumer complaints into themes a compliance team can rely on? Tested on 150 complaints I labeled blind.",
      problem: "Compliance teams read complaints one at a time to find which problems are growing.",
      caseStudy: "projects/cfpb-complaint-intelligence.html",
      image: "assets/img/cfpb-triage-prototype.png",
      links: {
        repo: "https://github.com/elvart1502/cfpb-complaint-intelligence",
        report: "https://github.com/elvart1502/cfpb-complaint-intelligence/blob/main/docs/case_study.md",
        prototype: "https://github.com/elvart1502/cfpb-complaint-intelligence/tree/main/prototype",
        demo: "",
        slides: ""
      }
    },
    {
      slug: "identity-access-auditor",
      title: "Identity Lifecycle and Access Review Auditor",
      kind: "Personal project",
      status: "Synthetic data · Python standard library · $0",
      tags: ["Cybersecurity", "Analytics"],
      featured: 2,
      role: "Individual. I set the scope, the five rules and the test design. AI assistance wrote much of the code.",
      summary: "A Python audit that flags risky access and gives each finding a recommended fix.",
      problem: "Former employees keep active accounts, and some people can both create a vendor and approve payments to it.",
      caseStudy: "projects/identity-access-auditor.html",
      image: "",
      links: {
        repo: "https://github.com/elvart1502/identity-access-auditor",
        report: "https://github.com/elvart1502/identity-access-auditor/blob/main/outputs/case_study.md",
        prototype: "",
        demo: "",
        slides: ""
      }
    },
    {
      slug: "keycloak-login-lab",
      title: "Keycloak OIDC Login Lab",
      kind: "Lab project",
      status: "Local Keycloak 26.0.7 · Tests run on every push",
      tags: ["Cybersecurity"],
      featured: 3,
      role: "Individual. I chose which failures to reproduce and wrote the runbook from the observed responses.",
      summary: "An OpenID Connect login lab with 11 automated tests and a troubleshooting runbook.",
      problem: "Login failures often show vague errors. The lab reproduces common ones and documents the cause and fix.",
      caseStudy: "projects/keycloak-login-lab.html",
      image: "",
      links: {
        repo: "https://github.com/elvart1502/keycloak-login-lab",
        report: "https://github.com/elvart1502/keycloak-login-lab/blob/main/outputs/runbook.md",
        prototype: "",
        demo: "",
        slides: ""
      }
    },
    {
      slug: "koverge",
      title: "Koverge",
      kind: "Design concept",
      status: "Concept with sample data · Static prototype",
      tags: ["Consulting", "Product"],
      featured: 0,
      role: "Individual. I made the product, pricing and design decisions.",
      summary: "A car repair financing and coverage concept for drivers who get a repair bill they can't cover at once.",
      problem: "A major repair can cost $1,000 or more, and repair loans often depend on a credit check that shuts out the people who need them most.",
      caseStudy: "",
      image: "",
      links: {
        repo: "https://github.com/elvart1502/koverge",
        report: "",
        prototype: "",
        demo: "https://claude.ai/artifact/XvCgr6kpocSgHNXygZkUYY",
        slides: ""
      }
    },
    {
      slug: "wanderly-lab5",
      title: "Wanderly: Destination Finder",
      kind: "Course project",
      status: "Course Lab 5 · Static site",
      tags: ["Web"],
      featured: 0,
      role: "Individual course lab. I wrote the page structure, styling, content and quiz logic.",
      summary: "A static travel site with destination cards, suggested itineraries and a quiz that matches a visitor to a starting point.",
      problem: "People who know they want to travel, but not where, need a quick way to compare options.",
      caseStudy: "",
      image: "",
      links: {
        repo: "https://github.com/elvart1502/wanderly-lab5",
        report: "",
        prototype: "",
        demo: "",
        slides: ""
      }
    }
  ]
};
