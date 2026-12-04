import { useEffect } from 'react';
import { profile } from '../data/profile';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ScrollProgress } from './ScrollProgress';

const pdfPreviewSize = { width: 1200, height: 677 };

const certificates = [
  {
    title: 'UIU CSE Project Show',
    detail: '2nd Runner-Up, Advanced Object-Oriented Programming Lab · Spring 2024',
    file: 'Project Show.jpeg',
    image: { width: 1600, height: 1079 },
  },
  {
    title: 'IDP Education Roadshow',
    detail: 'Volunteer Certificate of Appreciation · July 2025',
    file: 'IDP Education expo.jpeg',
    image: { width: 1132, height: 1600 },
  },
  { title: 'LinkedIn 101', detail: 'March 24, 2026', file: 'certificate-linkedin-101.pdf', image: pdfPreviewSize },
  { title: 'Corporate Presentation Skills', detail: 'March 19, 2026', file: 'certificate-corporate-presentation-skills.pdf', image: pdfPreviewSize },
  { title: 'Sharpen Your Interview Skills', detail: 'March 19, 2026', file: 'certificate-sharpen-your-interview-skills.pdf', image: pdfPreviewSize },
  { title: 'Art of Communication', detail: 'March 18, 2026', file: 'certificate-art-of-communication.pdf', image: pdfPreviewSize },
  { title: 'Smart CV', detail: 'March 16, 2026', file: 'certificate-smart-cv.pdf', image: pdfPreviewSize },
];

export function Certifications() {
  useEffect(() => {
    document.title = `Certifications | ${profile.name}`;
  }, []);

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-brand px-4 py-2 font-semibold text-white focus:translate-y-0">Skip to content</a>
      <ScrollProgress />
      <Navbar page="certifications" />
      <main id="main" className="bg-paper pb-20 pt-28 sm:pt-36">
        <div id="top" className="container-x scroll-mt-28">
          <h1 className="h2">Certifications</h1>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {certificates.map(({ title, detail, file, image }) => {
              const isPdf = file.endsWith('.pdf');
              const imageFile = isPdf ? file.replace(/\.pdf$/, '.webp') : file;
              const href = `/images/certifications/${encodeURIComponent(file)}`;
              return (
                <li key={file} className="card flex flex-col overflow-hidden">
                  <img
                    {...image}
                    src={`/images/certifications/${encodeURIComponent(imageFile)}`}
                    alt={`${title} certificate`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full border-b border-line bg-surface2 object-contain p-3"
                  />
                  <div className="flex flex-1 flex-col items-start p-5 sm:p-7">
                    <h2 className="font-serif text-3xl leading-tight text-ink">{title}</h2>
                    <p className="mb-5 mt-2 text-muted">{detail}</p>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost mt-auto"
                      aria-label={`View ${title} certificate (opens in a new tab)`}
                    >
                      {isPdf ? 'View certificate (PDF)' : 'View certificate'}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
