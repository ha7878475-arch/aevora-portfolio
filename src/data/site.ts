export const site = {
  brand: 'AEVORA',
  name: 'Hasan',
  role: 'AI Developer & Automation Engineer',
  tagline: 'Intelligence, Engineered to Work.',
  url: 'https://your-domain.com', // TODO: replace with the live site URL.
  email: 'ha7878475@gmail.com',
  profileImage: '/hasan-profile.jpg',
  availability: { show: true, text: 'Available for new projects' },
  showProjectDisclaimer: true,
  socials: {
    linkedin: 'https://www.linkedin.com/in/hasan-ali-4b40a8448',
    github: 'https://github.com/your-handle', // TODO: replace with Hasan's profile.
    x: '',
    instagram: ''
  },
  seo: {
    title: 'Hasan | AEVORA — AI Developer & Automation Engineer',
    description: "Explore Hasan's portfolio at AEVORA. Discover AI development, intelligent agents, workflow automation, API integrations, and innovative digital solutions."
  },
  about: {
    intro: "Hi, I'm Hasan — an AI Developer and Automation Engineer passionate about building intelligent digital experiences and systems.",
    paragraphOne: 'I work at the intersection of artificial intelligence, automation, and software development. I enjoy turning complex problems into simple, efficient, and scalable solutions.',
    paragraphTwo: 'From building AI-powered assistants to designing automated workflows and integrating different technologies, my focus is always on creating solutions that make a meaningful difference.',
    more: 'I like to keep systems clear, useful, and easy to trust. The goal is always a better experience for the people using them.', // TODO: replace with Hasan's preferred extra About text.
    pillars: [
      { title: 'How I approach problems', description: 'Understand first, simplify second, then automate what is worth automating.' },
      { title: 'Philosophy', description: 'Technology should disappear into the background and let people do their best work.' },
      { title: 'What I value', description: 'Clarity, reliability, and solutions people actually enjoy using.' }
    ]
  },
  contact: {
    successMessage: 'Thanks, Hasan will get back to you soon.',
    budgetOptions: ['Not sure yet', 'Under $500', '$500 – $2,000', '$2,000 – $5,000', '$5,000+']
  }
} as const;

export const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' }
];
