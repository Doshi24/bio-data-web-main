import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';
import { HomeIcon, UserIcon, UsersIcon, PhoneIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import DownloadLink from './components/DownloadLink';
import { preload } from './pages';

const links = [
  { to: '/', label: 'Home', Icon: HomeIcon },
  { to: '/about', label: 'About', Icon: UserIcon },
  { to: '/family', label: 'Family', Icon: UsersIcon },
  { to: '/#contact', label: 'Contact', Icon: PhoneIcon },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const close = () => setIsOpen(false);

  const current = pathname === '/' && hash === '#contact' ? '/#contact' : pathname.toLowerCase();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const linkProps = (to) => ({
    to,
    onClick: close,
    onPointerEnter: () => preload(to),
    onTouchStart: () => preload(to),
    'aria-current': current === to ? 'page' : undefined,
  });

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-wine-dark text-paper border-b border-haldi z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setIsOpen(true)} aria-label="Open menu" aria-expanded={isOpen} className="md:hidden h-11 w-11 text-2xl">
              ☰
            </button>
            <Link to="/" className="text-2xl font-bold">
              <span className="font-display font-normal text-haldi">Bio-Data</span>
            </Link>
          </div>

          <div className="hidden md:flex gap-1 lg:gap-3 font-medium items-center">
            {links.map(({ to, label, Icon: icon }) => {
            const TabIcon = icon;
            return (
              <Link key={to} {...linkProps(to)} className="flex items-center gap-1 border-b-2 border-transparent px-3 py-2 hover:text-haldi aria-[current=page]:border-haldi aria-[current=page]:text-haldi">
                <TabIcon className="h-5 w-5" /> {label}
              </Link>
            );
          })}
            <DownloadLink className="ml-2 rounded-md bg-haldi px-4 py-2 font-bold text-wine-dark">
              <ArrowDownTrayIcon className="h-5 w-5" /> Download
            </DownloadLink>
          </div>
        </div>
      </nav>

      {/* Bottom tab bar: every section is one tap away on phones */}
      <nav aria-label="Sections" className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 border-t-2 border-haldi bg-white pb-[env(safe-area-inset-bottom)] text-xs font-semibold text-ink/70">
        {links.map(({ to, label, Icon: icon }) => {
            const TabIcon = icon;
            return (
          <Link key={to} {...linkProps(to)} className="flex h-16 flex-col items-center justify-center gap-1 aria-[current=page]:bg-blush aria-[current=page]:text-wine">
            <TabIcon className="h-6 w-6" /> {label}
          </Link>
        );
          })}
        <DownloadLink className="flex h-16 items-center justify-center">
          <span className="flex flex-col items-center gap-1">
            <ArrowDownTrayIcon className="h-6 w-6" /> Download
          </span>
        </DownloadLink>
      </nav>

      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-50 backdrop-blur-sm bg-black/10 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />

      <div
        inert={!isOpen}
        className={`fixed top-0 left-0 h-full w-72 max-w-[85vw] overflow-y-auto bg-white z-50 shadow-lg transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="bg-wine-dark text-paper h-16 flex items-center justify-end px-4">
          <button type="button" onClick={close} aria-label="Close menu" className="h-11 w-11 text-2xl font-bold">✖</button>
        </div>

        <div className="py-4 px-4 flex flex-col gap-1 text-ink text-base font-semibold">
          {links.map(({ to, label, Icon: icon }) => {
            const TabIcon = icon;
            return (
            <Link key={to} {...linkProps(to)} className="flex min-h-11 items-center gap-2 rounded-lg px-2 aria-[current=page]:bg-blush aria-[current=page]:text-wine">
              <TabIcon className="h-5 w-5" /> {label}
            </Link>
          );
          })}
          <DownloadLink className="flex min-h-11 items-center rounded-lg px-2">
            <ArrowDownTrayIcon className="h-5 w-5" /> Download Bio Data
          </DownloadLink>
          <a href="https://wa.me/919221045426?text=Hi%20Monil,%0AI%20would%20like%20to%20connect%20with%20you!" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 px-2 text-leaf">
            <MessageCircle className="w-6 h-6" /> Connect on WhatsApp
          </a>
          <a href="https://instagram.com/doshiii_mmmonil" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 px-2 text-wine">
            <Instagram className="w-6 h-6" /> Connect on Instagram
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
