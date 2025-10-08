
import React from 'react';

const socialLinks = [
  {
    name: 'Website',
    href: '#',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9M3 12h18" />
      </svg>
    )
  },
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" strokeWidth={2}></rect>
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" strokeWidth={2.5}></path>
      </svg>
    )
  },
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    )
  },
  {
    name: 'YouTube',
    href: '#',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21.5,12a9.5,9.5 0 1,1 -19,0a9.5,9.5 0 1,1 19,0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.5,15.5l7-3.5l-7-3.5Z"/>
        </svg>
    )
  },
  {
    name: 'Download',
    href: '#',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    )
  },
];

const SocialLinks: React.FC = () => {
  return (
    <footer className="w-full max-w-7xl mx-auto flex justify-center items-center py-4">
      <div className="flex items-center space-x-3 sm:space-x-4">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            aria-label={link.name}
            className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gray-800/60 text-white rounded-full transition-all duration-300 hover:bg-cyan-500/80 hover:scale-110 hover:shadow-lg"
          >
            {link.icon}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default SocialLinks;
