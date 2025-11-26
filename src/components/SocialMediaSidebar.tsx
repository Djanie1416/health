import React from 'react';

// Small accessible, responsive sidebar for social links.
// - Hidden on small screens (md and below) so it doesn't block content.
// - Links open in new tabs with rel="noopener noreferrer" for safety.
// - Provides screen-reader text and visible focus styles.

const ICONS = {
  facebook: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M22 12C22 6.48 17.52 2 12 2S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.12 22 16.99 22 12z" fill="#1877F2"/>
    </svg>
  ),
  twitter: (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M22 5.92c-.63.28-1.3.48-2 .56.72-.44 1.27-1.13 1.53-1.96-.68.4-1.44.69-2.24.85C18.35 4.5 17.35 4 16.25 4c-1.7 0-3.07 1.42-2.8 3.06C10.1 7 6.8 5.39 4.67 2.61c-.93 1.61-.46 3.72 1.12 4.77-.56-.02-1.1-.17-1.56-.43-.04 1.85 1.29 3.58 3.21 3.97-.46.12-.94.13-1.45.05.42 1.32 1.63 2.29 3.07 2.32C7.3 15.7 5.14 16.34 3 16.11c2.19 1.4 4.78 2.11 7.54 2.11 9.05 0 14-7.5 13.7-14.19.94-.7 1.75-1.57 2.39-2.56-.86.36-1.78.59-2.74.7z" fill="#1DA1F2"/>
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7z" fill="#E1306C"/>
      <path d="M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" fill="#E1306C"/>
    </svg>
  ),
  youtube: (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M23.5 6.2s-.2-1.6-.8-2.3c-.8-1-1.6-1-2-1.1C17.6 2.4 12 2.4 12 2.4h-.1s-5.7 0-8.7.4c-.4 0-1.4.1-2.2 1.1C.2 4.6 0 6.2 0 6.2S-.1 8-.1 9.9v.2c0 1.9.1 3.8.1 3.8s.1 1.6.8 2.3c.8 1 1.8 1 2.3 1.1 1.7.2 7.2.4 7.2.4s5.6 0 8.6-.4c.4 0 1.4-.1 2.2-1.1.6-.7.8-2.3.8-2.3s.1-1.9.1-3.8v-.2c0-1.9-.1-3.7-.1-3.7z" fill="#FF0000"/>
      <path d="M10 15.5l5.6-3.5L10 8.6v6.9z" fill="#fff"/>
    </svg>
  )
}

const SocialMediaSidebar: React.FC = () => {
  return (
    <nav
      role="navigation"
      aria-label="Follow DNHEALTH on social media"
      className="hidden md:block fixed right-0 top-1/2 transform -translate-y-1/2 bg-white shadow-2xl rounded-l-lg p-4 z-40"
      style={{ minWidth: 170 }}
    >
      <h3 className="text-lg font-semibold mb-3" style={{ color: '#0f172a' }}>Follow us</h3>

      <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0 }}>
        <li>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 focus:outline-none"
            style={{ color: '#0f172a', textDecoration: 'none' }}
          >
            {ICONS.facebook}
            <span style={{ fontSize: 14, fontWeight: 600 }}>Facebook</span>
          </a>
        </li>

        <li>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 focus:outline-none"
            style={{ color: '#0f172a', textDecoration: 'none' }}
          >
            {ICONS.twitter}
            <span style={{ fontSize: 14, fontWeight: 600 }}>Twitter</span>
          </a>
        </li>

        <li>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 focus:outline-none"
            style={{ color: '#0f172a', textDecoration: 'none' }}
          >
            {ICONS.instagram}
            <span style={{ fontSize: 14, fontWeight: 600 }}>Instagram</span>
          </a>
        </li>

        <li>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 focus:outline-none"
            style={{ color: '#0f172a', textDecoration: 'none' }}
          >
            {ICONS.youtube}
            <span style={{ fontSize: 14, fontWeight: 600 }}>YouTube</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default SocialMediaSidebar;
