/**
 * Single source of truth for personal details.
 *
 * Only details supplied by Ayush are published. GitHub is still pending and is
 * rendered as a clearly-marked "being finalised" state rather than linked to a
 * guessed handle.
 *
 * To finish the public profile:
 *   1. Fill `contact.github` when the account is confirmed.
 *   2. Replace `siteUrl` with the real Cloudflare Pages URL.
 */
export const profile = {
  name: "Ayush Mahale",
  firstName: "Ayush",
  lastName: "Mahale",
  title: "Business Analyst | Product Development | Data Analytics",
  roles: ["Business Analyst", "Product Thinker", "Technology Enthusiast"],
  tagline:
    "Bridging business requirements and technology to create meaningful solutions.",
  intro:
    "I am an aspiring Business Analyst with a strong interest in bridging business requirements and technology. Through independent product development, I have gained practical exposure to requirements analysis, workflow design, software development lifecycles and product problem-solving. I am currently expanding my capabilities in SQL, Power BI and business intelligence.",
  objective:
    "Seeking a Business Analyst or related technology position in Dubai, UAE, where I can turn business problems into clear requirements and working solutions.",
  location: "India",
  availability: "Open to Dubai opportunities",
  target: "Dubai, UAE",
  siteUrl: "https://ayush-portfolio-ba.pages.dev",
  cvPath: "/Ayush-Mahale-CV.pdf",
  cvFileName: "Ayush-Mahale-CV.pdf",

  // Verified, visitor-facing contact details. GitHub remains blank until supplied.
  contact: {
    email: "ayushmahale121@gmail.com",
    phone: "+91 9545764343",
    linkedin: "https://www.linkedin.com/in/ayushmahale2003",
    github: "",
  },

  currently: {
    building: "AMVett — recruitment management software",
    focus: "Business analysis & product development",
    learning: "SQL, Power BI & business intelligence",
    basedIn: "India",
    targeting: "Dubai, UAE",
  },
};

export const hasContactDetails = Boolean(
  profile.contact.email ||
    profile.contact.phone ||
    profile.contact.linkedin ||
    profile.contact.github,
);
