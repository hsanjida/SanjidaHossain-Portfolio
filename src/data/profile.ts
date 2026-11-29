export const profile = {
  name: 'Sanjida Hossain',
  title: 'Full Stack Developer',
  location: 'North Badda, Dhaka',
  timeZone: 'Asia/Dhaka',
  email: 'hsanjida085@gmail.com',
  phone: '01880369094',
  availability: 'Seeking an internship or entry-level software role',
  tagline:
    'I build web applications for accessibility and community initiatives, from React and Next.js interfaces to APIs and databases. I also work with Arduino.',
  summary:
    'Full Stack Developer working across web interfaces, APIs, and databases, with project experience in accessibility and embedded systems. Seeking an internship or entry-level software role.',
  about: [
    'I study Computer Science & Engineering at United International University in Dhaka, where my current CGPA is 3.64.',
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
    { id: 'work', label: 'Work', icon: 'layers' },
    { id: 'skills', label: 'Skills', icon: 'star' },
    { id: 'faq', label: 'FAQ', icon: 'help' },
    { id: 'contact', label: 'Contact', icon: 'mail' },
  ],
  cvPath: '/Sanjida-Hossain-CV.pdf',
} as const;
