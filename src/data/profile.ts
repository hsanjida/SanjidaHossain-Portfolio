export const profile = {
  name: 'Sanjida Hossain',
  title: 'Full Stack Developer',
  location: 'North Badda, Dhaka',
  timeZone: 'Asia/Dhaka',
  email: 'hsanjida085@gmail.com',
  phone: '01880369094',
  availability: 'Seeking an internship or entry-level software role',
  tagline:
    'I’m a final-semester Computer Science and Engineering student at United International University. I build full-stack apps with Next.js, TypeScript, and Node.js, from platforms that help nonprofits manage volunteers to AI tools that improve digital accessibility for people with color vision deficiency.',
  summary:
    'Full Stack Developer working across web interfaces, APIs, and databases, with project experience in accessibility and embedded systems. Seeking an internship or entry-level software role.',
  about: [
    'I am a final-semester Computer Science & Engineering student at United International University in Dhaka, with a CGPA of 3.64.',
    'On the faculty-supervised DVAL team, I developed DeepCVD, the frontend dashboard for a real-time color vision accessibility tool.',
    'My projects also include platforms for coordinating volunteers and finding local community drives. I am seeking an internship or entry-level software role.',
  ],
  // Put a photo at public/images/profile.webp and set this path to use it instead of the monogram.
  photo: '/images/profile.webp' as string | null,
  photoAlt: 'Portrait of Sanjida Hossain',
  initials: 'SH',
  links: {
    github: 'https://github.com/hsanjida',
    linkedin: 'https://www.linkedin.com/in/sanjida-pushpo',
  },
  nav: [
    { id: 'top', label: 'Home', icon: 'home' },
    { id: 'experience', label: 'Experience', icon: 'briefcase' },
    { id: 'education', label: 'Education', icon: 'layers' },
    { id: 'work', label: 'Work', icon: 'layers' },
    { id: 'certifications', label: 'Certifications', icon: 'star', href: '/certifications' },
    { id: 'skills', label: 'Skills', icon: 'star' },
    { id: 'faq', label: 'FAQ', icon: 'help' },
    { id: 'contact', label: 'Contact', icon: 'mail' },
  ],
  cvPath: '/Sanjida-Hossain-CV.pdf',
} as const;
