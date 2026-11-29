/**
 * Navigation links for the main website header.
 */
const navLinks = [
  {
    name: "Work",
    link: "/work",
  },
  {
    name: "Experience",
    link: "/experience",
  },
  {
    name: "Skills",
    link: "/skills",
  },
  {
    name: "Contact",
    link: "/contact",
  },
];

/**
 * Words and icons used in the Hero section's animated marquee.
 */
const words = [
  { text: "Ideas",       imgPath: "/images/ideas.svg" },
  { text: "Solutions",   imgPath: "/images/concepts.svg" },
  { text: "Products",    imgPath: "/images/designs.svg" },
  { text: "Interfaces",  imgPath: "/images/code.webp" },
  { text: "Experiences", imgPath: "/images/ideas.svg" },
  { text: "Systems",     imgPath: "/images/concepts.svg" },
  { text: "Animations",  imgPath: "/images/designs.svg" },
  { text: "Innovation",  imgPath: "/images/code.webp" },
];

/**
 * Statistics shown in the Hero/About section counters. Each one is backed by
 * the CV or the live sites: the client accounts are from Greenware Tech, and
 * the live sites are ean.aero, nbac.com.ng and eanjets.aero.
 */
const counterItems = [
  { value: 1, suffix: "+", label: "Years of Experience" },
  { value: 10, suffix: "+", label: "Client Accounts Supported" },
  { value: 3, suffix: "", label: "Live Production Sites" },
];

/** The downloadable CV, served from public/. */
const cvPath = "/Isaac-Edward-CV.pdf";

/**
 * Key abilities/skills displayed in the "Why Hire Me?" FeatureCards section.
 */
const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Scalable Architecture",
    desc: "Designing clean, maintainable codebases built to scale and adapt to complex business requirements.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Cross-Functional Collaboration",
    desc: "Bridging the gap between technical and non-technical teams with proactive, clear communication.",
  },
  {
    imgPath: "/images/time.png",
    title: "Performance Optimization",
    desc: "Delivering fully optimized, lightning-fast applications focused on seamless user experiences.",
  },
  {
    imgPath: "/images/puzzle_icon.webp",
    title: "Adaptive Problem Solving",
    desc: "Quickly mastering new technologies and navigating complex logic to deliver innovative solutions out of the box.",
  },
  {
    imgPath: "/images/user_interface_icon.webp",
    title: "User-Centric Engineering",
    desc: "Prioritizing accessibility, intuitiveness, and seamless end-to-end journeys in every feature built.",
  },
];

/**
 * Technologies and tools shown in the TechStack marquee section.
 */
const techStackIcons = [
  {
    name: "React",
    tag: "UI Library",
    desc: "Primary framework for building dynamic, component-driven web applications.",
    iconPath: "/images/icons/react-original.svg",
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    tag: "Full-Stack Framework",
    desc: "App Router, SSG, SSR & optimized API routes for production applications.",
    // simple-icons (single monochrome path) rather than devicon: devicon's nextjs-original.svg
    // is a black circle with a white "N", so the `isWhite` invert filter flattens it to a solid
    // white disc and the glyph vanishes. Matches how Three.js / Shadcn UI are handled below.
    iconPath: "/images/icons/nextdotjs.svg",
    color: "#FFFFFF",
    isWhite: true,
  },
  {
    name: "TypeScript",
    tag: "Static Typing",
    desc: "Type safety, clean contracts & self-documenting code bases.",
    iconPath: "/images/icons/typescript-original.svg",
    color: "#3178C6",
  },
  {
    name: "JavaScript",
    tag: "Core Language",
    desc: "Modern ES6+ syntax, asynchronous programming & DOM architecture.",
    iconPath: "/images/icons/javascript-original.svg",
    color: "#F7DF1E",
  },
  {
    name: "Tailwind CSS",
    tag: "Utility-First CSS",
    desc: "Rapid styling, design token systems & responsive design patterns.",
    iconPath: "/images/icons/tailwindcss-original.svg",
    color: "#06B6D4",
  },
  {
    name: "Supabase",
    tag: "Backend & DB",
    desc: "PostgreSQL, instant Auth, Realtime listeners & Storage bucket management.",
    iconPath: "/images/icons/supabase-original.svg",
    color: "#3ECF8E",
  },
  {
    name: "HTML5",
    tag: "Structure & SEO",
    desc: "Semantic elements, accessibility standards & metadata optimization.",
    iconPath: "/images/icons/html5-original.svg",
    color: "#E34F26",
  },
  {
    name: "CSS",
    tag: "Styling & Motion",
    desc: "Flexbox, Grid, keyframe animations & modern layout math.",
    iconPath: "/images/icons/css3-original.svg",
    color: "#1572B6",
  },
  {
    name: "Shadcn UI",
    tag: "Component System",
    desc: "Accessible, unstyled Radix primitives styled with Tailwind.",
    iconPath: "/images/icons/shadcnui.svg",
    color: "#FFFFFF",
    isWhite: true,
  },
  {
    name: "GSAP",
    tag: "Animation Engine",
    desc: "ScrollTrigger, timeline orchestrations & high-FPS micro-animations.",
    iconPath: "/images/icons/greensock.svg",
    color: "#88CE02",
  },
  {
    name: "Three.js",
    tag: "3D Web Graphics",
    desc: "WebGL rendering, 3D mesh scenes & interactive experiences.",
    iconPath: "/images/icons/threedotjs.svg",
    color: "#FFFFFF",
    isWhite: true,
  },
  {
    name: "Framer Motion",
    tag: "React Motion",
    desc: "Fluid UI transitions, gestures & interactive layout shifts.",
    iconPath: "/images/icons/framer.svg",
    color: "#F107A3",
  },
  {
    name: "WordPress",
    tag: "CMS Platform",
    desc: "Custom themes, headless CMS setups & content workflows.",
    iconPath: "/images/icons/wordpress-plain.svg",
    color: "#21759B",
  },
  {
    name: "Vite",
    tag: "Build Tooling",
    desc: "Lightning-fast HMR, optimized chunking & modern bundling.",
    iconPath: "/images/icons/vitejs-original.svg",
    color: "#646CFF",
  },
];

/**
 * Work experience entries displayed in the Experience section.
 */
const expCards = [
  {
    review: "Edward consistently delivers high-quality features and brings a proactive approach to frontend development.",
    imgPath: "/images/logos/ean-aviation.webp",
    logoPath: "/images/logos/ean-aviation.webp",
    company: "EAN Aviation",
    title: "Full Stack Developer",
    date: "Nov 2025 – Present",
    responsibilities: [
      "Developed ean.aero, EAN Aviation's Next.js and TypeScript website, with service pages, an FBO pricing calculator, a blog and an admin dashboard for enquiries and pricing.",
      "Developed nbac.com.ng, the platform for the Nigerian Business Aviation Conference, with delegate registration, Paystack and Stripe payments, and a role-based admin CMS.",
      "Wrote AGENTS.md and agent skill files so AI-assisted development with Antigravity, Cursor and Claude stays consistent across both codebases.",
    ],
  },
  {
    review: "During his 7 months at Greenware Tech, Edward was an eager learner and a valuable addition to the development team.",
    imgPath: "/images/logos/greenware.webp",
    logoPath: "/images/logos/greenware.webp",
    company: "Greenware Tech",
    title: "Junior Web Developer",
    date: "Apr 2023 – Nov 2023",
    responsibilities: [
      "Developed and maintained websites with clean, maintainable code using HTML, CSS, JavaScript and WordPress.",
      "Helped onboard and train new interns and junior developers.",
      "Supported 10+ client accounts by troubleshooting issues, shipping updates and keeping their sites performing well.",
      "Took part in UI/UX design reviews, working with designers to improve user experience and accessibility.",
    ],
  }
];


const github = {
  name: "GitHub",
  imgPath: "/images/icons/github.svg",
  url: "https://github.com/Edwardisaac4",
};
const linkedin = {
  name: "LinkedIn",
  imgPath: "/images/icons/linkedin.svg",
  url: "https://www.linkedin.com/in/edward-isaac-5b7544310/",
};
const email = {
  name: "Email",
  imgPath: "/images/icons/email.svg",
  url: "mailto:eddiethedev4@gmail.com",
};
const x = {
  name: "X",
  imgPath: "/images/icons/x.svg",
  url: "https://x.com/isaacdrumz4",
};
const instagram = {
  name: "Instagram",
  imgPath: "/images/icons/instagram.svg",
  url: "https://www.instagram.com/isaacdrumz4",
};

/**
 * Main social links, most important first: shown in the Footer and the home
 * Contact section. Only http(s) links open in a new tab.
 */
const socialImgs = [github, linkedin, email, x];

/**
 * The Contact page's "Elsewhere on the internet" row. Email and WhatsApp have
 * their own cards on that page (see contactDetails), so they aren't repeated.
 */
const contactPageSocials = [github, linkedin, x, instagram];

/**
 * Projects displayed in the ShowCase (Work Space) section (the first two are
 * featured on the home page) and on the Work page.
 * `link` can be a GitHub repo or a live site; the button label adapts to it.
 * Image media can add a `srcSet` of smaller copies so phones and 1x screens
 * don't download the full-size screenshot.
 * Video media should have a `poster`: a still shown while the video loads, and
 * all that shows for visitors who have asked for reduced motion. Run
 * `npm run make:posters` to (re)generate the files from the videos.
 * `tags` drive the filters on the Work page; each one should be listed in
 * `projectFilters` below or it won't get a filter button.
 */
const projects = [
  {
    id: 0,
    title: 'EAN Aviation',
    desc: "The live website for EAN Aviation, Nigeria's first fully integrated FBO at Murtala Muhammed International Airport, Lagos. It showcases private jet and helicopter charter, aircraft maintenance, the VIP terminal and 24/7 ground handling, with service, pricing and insights pages and a charter inquiry flow.",
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Vercel', 'TypeScript', 'Supabase'],
    media: { type: 'image', src: '/images/ean-aero.webp', srcSet: '/images/ean-aero-800.webp 800w, /images/ean-aero.webp 1440w' },
    tags: ['React'],
    link: 'https://ean.aero'
  },
  {
    id: 1,
    title: 'NBAC Conference',
    desc: "The official website for the Nigerian Business Aviation Conference, West Africa's premier business aviation event. It covers the conference programme, market landscape, steering committee and sponsors, with a photo gallery and delegate registration.",
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Vercel', 'TypeScript', 'Supabase'],
    media: { type: 'image', src: '/images/nbac.webp', srcSet: '/images/nbac-800.webp 800w, /images/nbac.webp 1440w' },
    tags: ['React'],
    link: 'https://www.nbac.com.ng'
  },
  {
    id: 2,
    title: 'Movie Landing Page',
    desc: 'A responsive website that allows users to browse and search for movies and anime. It features a modern UI with a dark theme and smooth animations. The website is built with Vanilla JS, HTML, CSS and uses the IMDB API to fetch movie and anime data.',
    tech: ['HTML', 'CSS', 'Vanilla JS', 'IMDB API'],
    media: { type: 'video', src: '/images/project3-opt.mp4', poster: '/images/posters/movie-landing-page.webp' },
    tags: ['Vanilla JS'],
    link: 'https://github.com/Edwardisaac4/movie-Landing-Page'
  },
  {
    id: 3,
    title: 'Ean Jets Booking',
    desc: 'A high-end private jet charter booking experience focusing on premium design, fast response times, and ease of use.',
    tech: ['React', 'Tailwind CSS', 'Typescript'],
    media: { type: 'image', src: '/images/ean-jets.webp' },
    tags: ['React'],
    link: 'https://eanjets.aero'
  },
  {
    id: 4,
    title: 'Luxe Estates',
    desc: 'A modern, high-end real estate application featuring seamless property browsing, interactive layouts, smooth animations with Framer Motion, and a polished user interface built for high-end clients.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Radix UI', 'Typescript'],
    media: { type: 'video', src: '/project videos/Luxe-opt.mp4', poster: '/images/posters/luxe-estates.webp' },
    tags: ['React'],
    link: 'https://github.com/Edwardisaac4/Luxe-Estates'
  },
  {
    id: 5,
    title: 'EAN Aviation Temp',
    desc: 'A professional aviation dashboard template built for private jet services, charter flights, and fleet management, focusing on clean information architecture and high performance.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Radix UI'],
    media: { type: 'video', src: '/project videos/EAN-opt.mp4', poster: '/images/posters/ean-aviation-temp.webp' },
    tags: ['React'],
    link: 'https://github.com/Edwardisaac4/EAN-Aviation-Temp'
  },
  {
    id: 6,
    title: 'Resume Analyser',
    desc: 'An AI-powered resume analyzer that allows users to upload PDF resumes, parse the content, and evaluate candidates qualifications against job descriptions using modern frontend parsing and state management.',
    tech: ['React Router v7', 'Vite', 'Tailwind CSS', 'PDF.js', 'Zustand'],
    media: { type: 'video', src: '/project videos/SyntaxHire-opt.mp4', poster: '/images/posters/resume-analyser.webp' },
    tags: ['React', 'AI'],
    link: 'https://github.com/Edwardisaac4/Resume-Analyzer'
  },
  {
    id: 7,
    title: 'New Portfolio',
    desc: 'A premium, highly interactive developer portfolio utilizing Three.js 3D elements, GSAP scroll-triggered animations, and a modern glassmorphism aesthetic to deliver a stunning visual experience.',
    tech: ['React', 'Vite', 'Three.js', 'React Three Fiber', 'GSAP', 'Tailwind CSS'],
    media: { type: 'video', src: '/project videos/Portfolio-opt.mp4', poster: '/images/posters/new-portfolio.webp' },
    tags: ['React', 'Three.js'],
    link: 'https://github.com/Edwardisaac4/New-Portfolio'
  },
  {
    id: 8,
    title: 'New Gaming',
    desc: 'A visually stunning gaming landing page clone of Zentry featuring complex immersive scroll animations, dynamic video components, custom hover effects, and a highly interactive design.',
    tech: ['React', 'Vite', 'GSAP', 'Tailwind CSS', 'Framer Motion'],
    media: { type: 'video', src: '/project videos/new-gaming-opt.mp4', poster: '/images/posters/new-gaming.webp' },
    tags: ['React'],
    link: 'https://github.com/Edwardisaac4/new-gaming'
  },
  {
    id: 9,
    title: 'Zentry Clone',
    desc: 'A High End Landing Page with Smooth Animations and Responsive Design.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    media: { type: 'video', src: '/project videos/zentry-clone-opt.mp4', poster: '/images/posters/zentry-clone.webp' },
    tags: ['Vanilla JS'],
    link: 'https://github.com/Edwardisaac4/Zentry-Clone'
  }
];

/**
 * Filter buttons on the Work page, in display order. "All" shows every project;
 * the rest match against each project's `tags`.
 */
const projectFilters = ["All", "React", "Three.js", "Vanilla JS", "AI"];

/**
 * Categorized skills displayed on the dedicated Skills page.
 */
const skillCategories = [
  {
    title: "Languages & Technologies",
    emoji: "💻",
    color: "#52aeff",
    skills: [
      "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React",
      "Next.js", "Tailwind CSS", "Supabase", "Three.js", "GSAP",
      "Framer Motion", "Shadcn UI", "Vite",
    ],
  },
  {
    title: "CMS & Tools",
    emoji: "🛠️",
    color: "#a855f7",
    skills: [
      "WordPress", "Git", "GitHub", "Chrome DevTools", "VS Code",
      "Antigravity", "Cursor", "Claude", "Gemini",
    ],
  },
  {
    title: "Web Design",
    emoji: "🎨",
    color: "#06b6d4",
    skills: ["Responsive Design", "Cross-Browser Compatibility", "Mobile-First Design"],
  },
  {
    title: "Collaboration & Soft Skills",
    emoji: "🤝",
    color: "#22c55e",
    skills: ["Client Engagement", "Agile Teamwork", "Communication"],
  },
  {
    title: "Other Skills",
    emoji: "⚡",
    color: "#f59e0b",
    skills: ["Debugging", "UI/UX Best Practices", "Basic SEO Understanding"],
  },
];

/**
 * Links for the mobile menu and the footer: Home plus the main nav pages.
 * These are routes rather than #anchors so they work from every page.
 */
const menuLinks = [{ name: "Home", link: "/" }, ...navLinks];

/**
 * Direct contact channels listed on the dedicated Contact page.
 * `icon` keys map to the inline SVG set in ContactPage.
 */
const contactDetails = [
  {
    icon: "mail",
    label: "Email",
    value: "eddiethedev4@gmail.com",
    href: "mailto:eddiethedev4@gmail.com",
    hint: "Best for detailed briefs and attachments",
  },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    value: "+234 708 737 4423",
    href: "https://wa.me/2347087374423",
    hint: "Quick questions and voice notes",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "Isaac Edward",
    href: "https://www.linkedin.com/in/edward-isaac-5b7544310/",
    hint: "Let's connect professionally",
  },
];

/**
 * The three steps shown on the Contact page so visitors know what to expect
 * after sending a message.
 */
const contactSteps = [
  {
    step: "01",
    title: "You reach out",
    desc: "Send a message with as much or as little detail as you have. Even a rough idea is enough to start.",
  },
  {
    step: "02",
    title: "I reply within 24h",
    desc: "You get a real response with initial thoughts, clarifying questions, and a sense of scope and timeline.",
  },
  {
    step: "03",
    title: "We plan the build",
    desc: "A short call to align on goals, deliverables, and milestones — then the work begins.",
  },
];

export {
  words,
  abilities,
  counterItems,
  cvPath,
  expCards,
  socialImgs,
  contactPageSocials,
  techStackIcons,
  skillCategories,
  navLinks,
  projects,
  projectFilters,
  menuLinks,
  contactDetails,
  contactSteps,
};
