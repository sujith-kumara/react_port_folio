// Updated portfolio data with separated education entries - Sep 22, 2024
export const portfolioData = {
  projectName: "sujith-portfolio",
  framework: "react",
  language: "javascript",
  styling: {
    library: "tailwindcss",
    components: ["shadcn-ui", "framer-motion"]
  },
  pages: [
    {
      route: "/",
      name: "Home",
      sections: [
        {
          type: "hero",
          title: "Sujith Kumar A",
          subtitle: "Assistant Professor | AI & Remote Sensing Researcher",
          actions: [
            { label: "View CV", href: "/resume.pdf", variant: "primary" },
            { label: "Contact Me", href: "#contact", variant: "secondary" }
          ]
        },
        {
          type: "about",
          title: "About Me",
          content: "I am an Assistant Professor and M.Tech Research Scholar at NIT Puducherry with expertise in Remote Sensing, Computer Vision, Deep Learning, and Generative AI. Passionate about research, teaching, and building AI-driven solutions."
        }
      ]
    },
    {
      route: "/education",
      name: "Education",
      sections: [
        {
          type: "timeline",
          items: [
            {
              title: "M.Tech in Computer Science and Engineering",
              subtitle: "NIT Puducherry",
              date: "2023 – 2025",
              description: "CGPA: 9.83 | Research in Remote Sensing, Deep Learning, and AI"
            },
            {
              title: "B.Tech in Computer Science and Engineering",
              subtitle: "College of Engineering Adoor",
              date: "2019 – 2023",
              description: "CGPA: 9.03"
            },
            {
              title: "Higher Secondary (Plus Two)",
              subtitle: "G.H.S.S Vechuchira Colony",
              date: "2017 – 2019",
              description: "Percentage: 93.91%"
            },
            {
              title: "High School (10th Standard)",
              subtitle: "G.H.S.S Vechuchira Colony",
              date: "2015 – 2017",
              description: "Percentage: 98%"
            }
          ]
        }
      ]
    },
    {
      route: "/skills",
      name: "Skills",
      sections: [
        {
          type: "grid",
          categories: [
            {
              title: "Technical",
              items: ["Remote Sensing", "Computer Vision", "Deep Learning", "Generative AI", "Cybersecurity"]
            },
            {
              title: "Programming",
              items: ["Python", "C", "HTML", "Bootstrap"]
            },
            {
              title: "Frameworks/Tools",
              items: ["Flask", "MySQL", "TensorFlow", "PyTorch"]
            },
            {
              title: "Soft Skills",
              items: ["Leadership", "Communication", "Teamwork", "Problem Solving"]
            }
          ]
        }
      ]
    },
    {
      route: "/research",
      name: "Research & Publications",
      sections: [
        {
          type: "cards",
          title: "Highlighted Research",
          items: [
            {
              title: "Point-KAN: Reliable 3D Point Cloud Completion",
              subtitle: "IEEE IoT Journal",
              description: "Proposed a trustworthy AI framework for 6G-IoT applications."
            },
            {
              title: "Unsupervised Remote Sensing Change Detection",
              subtitle: "IConSCEPT 2024",
              description: "Best Paper Award – introduced a two-stage change detection method."
            },
            {
              title: "RS-SCD-BiT",
              subtitle: "RCAAI 2024",
              description: "Bi-temporal transformer for land use change. Best Paper Award."
            }
          ]
        }
      ]
    },
    {
      route: "/experience",
      name: "Work Experience",
      sections: [
        {
          type: "timeline",
          items: [
            {
              title: "Assistant Professor",
              subtitle: "REVA University",
              date: "2025 – Present",
              description: "Teaching and mentoring undergraduates in CS; research in AI & Remote Sensing."
            },
            {
              title: "Web Reporter",
              subtitle: "IEEE Kerala Section",
              date: "2022",
              description: "Managed content updates and contributed to events."
            },
            {
              title: "Marketing Intern",
              subtitle: "Revertech IT Solutions",
              date: "2021",
              description: "Handled digital marketing strategies and built web interfaces."
            },
            {
              title: "Web Development Intern",
              subtitle: "Industrus Tech",
              date: "2020",
              description: "Developed front-end web apps and improved UI/UX."
            }
          ]
        }
      ]
    },
    {
      route: "/awards",
      name: "Awards",
      sections: [
        {
          type: "list",
          items: [
            "IEEE Richard E. Merwin Scholarship (Spring 2023)",
            "Best Paper Award at IConSCEPT 2024 & RCAAI 2024",
            "Best Volunteer Special Mention – IEEE Kerala Section",
            "Best Overall Performer – College of Engineering Adoor (2023)",
            "National Means Cum Merit Scholarship (2016)"
          ]
        }
      ]
    },
    {
      route: "/leadership",
      name: "Leadership",
      sections: [
        {
          type: "cards",
          items: [
            {
              title: "Interim Chairman",
              subtitle: "IEEE Computer Society Chapter, NIT Puducherry",
              description: "Led initiatives for forming IEEE chapters."
            },
            {
              title: "Founding Chairman",
              subtitle: "IEEE GRSS Chapter, NIT Puducherry",
              description: "Established and led first GRSS Chapter."
            },
            {
              title: "Volunteer",
              subtitle: "IEEE SSIT Global Team",
              description: "Global Outreach Ambassador, Asia Pacific Section."
            }
          ]
        }
      ]
    },
    {
      route: "/contact",
      name: "Contact",
      sections: [
        {
          type: "form",
          fields: [
            { name: "name", type: "text", placeholder: "Your Name" },
            { name: "email", type: "email", placeholder: "Your Email" },
            { name: "message", type: "textarea", placeholder: "Your Message" }
          ],
          submitLabel: "Send Message"
        },
        {
          type: "links",
          items: [
            { label: "Email", href: "mailto:sujithkumara1729@gmail.com" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/sujithkumara/" },
            { label: "College Profile", href: "https://www.reva.edu.in/school-member/sujith-kumar-a" },
            { label: "GitHub", href: "https://github.com/sujith-kumara" },
            { label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=NOGcVksAAAAJ" },
            { label: "ORCID", href: "https://orcid.org/0009-0009-6776-3428" },
            { label: "Facebook", href: "https://www.facebook.com/sujith.sunu.10" },
            { label: "Instagram", href: "https://www.instagram.com/sujith_kumar_1729?igsh=MmxsdDk1cm52OGE5" },
            { label: "X", href: "https://x.com/sujith_kumar_a?t=Y7TRSmOojWJQiu3ZLMJrUA&s=08" }
          ]
        }
      ]
    }
  ],
  deployment: {
    platforms: ["vercel", "netlify"],
    customDomain: "sujithkumar.me"
  }
};
