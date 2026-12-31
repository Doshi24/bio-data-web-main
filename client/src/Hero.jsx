import { Link } from 'react-router-dom';
import { Instagram, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import Toran from './components/Toran';
import LazyImage from './components/LazyImage';
import CopyButton from './components/CopyButton';
import DownloadLink from './components/DownloadLink';
import FilmReel from './components/FilmReel';
import { photo } from './photos';
import { heroImage, myPhoto, reelImages } from './gallery';
import { preload } from './pages';

const typingTexts = ["Welcome — I’m Monil Hitesh Doshi 👋💼 Let’s connect!"];

const doors = [
  { to: '/about#personal-details', label: 'Personal Details', image: myPhoto(0, 'monil'), position: 'center 25%' },
  { to: '/family', label: 'Family Details', image: photo('faamily2'), position: 'center', wide: true },
  { to: '/#contact', label: 'Contact Details', image: myPhoto(1, 'passion'), position: 'center 35%' },
];

function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-wine text-paper pt-16">
        {/* The same photo, blurred, gives the background its mood */}
        <img src={heroImage.src} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full scale-125 object-cover opacity-20 blur-2xl" />
        <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />
        <Toran />
        <div className="mx-auto grid max-w-6xl items-center gap-5 px-5 pt-3 md:pt-6 pb-14 md:grid-cols-[2fr_3fr] md:gap-14 md:pb-20">
          <LazyImage
            {...heroImage}
            priority
            sizes="(min-width: 768px) 380px, 260px"
            alt="Monil Doshi"
            position="center 35%"
            className="arch frame mx-auto aspect-[3/4] w-44 sm:w-64 md:w-full md:max-w-sm"
          />
          <div className="text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-snug">{typingTexts[0]}</h1>
            <p className="mx-auto mt-3 max-w-prose text-base leading-relaxed sm:text-lg text-blush md:mx-0">
              — someone who believes in genuine connections, quiet strength, and consistent growth. Life has taught me the value of patience, hard work, and staying grounded.{' '}
              I cherish deep bonds, meaningful conversations, and the small joys of everyday moments.
            </p>
            <p className="mx-auto mt-3 max-w-prose text-lg font-semibold text-haldi md:mx-0">
              Go through this site to know more about me and my family.
            </p>
            <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
              <DownloadLink className="w-full whitespace-nowrap rounded-md bg-haldi px-6 py-3 text-center text-lg font-bold text-wine-dark hover:brightness-105 sm:w-auto">
                📥 Download My BioData
              </DownloadLink>
              <Link to="/about" onPointerEnter={() => preload('/about')} className="rounded-md border border-haldi px-6 py-3 text-lg font-semibold hover:bg-wine-dark">
                👀 Discover More About Me →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FilmReel images={reelImages} />

      <nav aria-label="Explore my bio data" className="mx-auto grid max-w-5xl grid-cols-[1fr_2fr_1fr] items-end gap-3 px-5 py-14 sm:gap-8">
        {doors.map((door) => (
          <Link key={door.to} to={door.to} onPointerEnter={() => preload(door.to)} onTouchStart={() => preload(door.to)} className="group text-center">
            <LazyImage
              {...door.image}
              alt=""
              position={door.position}
              sizes="(min-width: 768px) 300px, 30vw"
              className={`frame w-full ${door.wide ? 'aspect-[3/2] rounded-md' : 'arch aspect-[3/4]'}`}
            />
            <span className="mt-4 block font-display text-base leading-snug text-wine group-hover:underline sm:text-2xl">{door.label}</span>
          </Link>
        ))}
      </nav>

      <section id="contact" className="bg-blush px-5 pt-12 pb-16 sm:px-8">
        <div className="mx-auto max-w-2xl rounded-lg border border-haldi bg-paper p-5 sm:p-8">
          <h2 className="mb-8 text-center text-3xl sm:text-4xl text-wine">
            📞 Contact Details
          </h2>

          <div className="divide-y divide-haldi/40 text-base sm:text-lg [&>*]:py-2">
            <div className="flex items-center gap-2">
              <Phone className="text-wine w-5 h-5 shrink-0" />
              <a href="tel:+919221045426" className="min-w-0 break-all py-2">+91-9221045426</a>
              <CopyButton value="+919221045426" label="phone number" />
            </div>
            <div className="flex items-center gap-2">
              <Mail className="text-wine w-5 h-5 shrink-0" />
              <a href="mailto:Doshimonil91@gmail.com" className="min-w-0 break-all py-2">Doshimonil91@gmail.com</a>
              <CopyButton value="Doshimonil91@gmail.com" label="email address" />
            </div>
            <p className="flex items-center gap-2">
              <MapPin className="text-wine w-5 h-5 shrink-0" />
              Borivali (W) Mumbai 92 , Maharashtra
            </p>
          </div>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="https://wa.me/919221045426?text=Hi%20Monil,%0AI%20would%20like%20to%20connect%20with%20you!" target="_blank" rel="noopener noreferrer" title="WhatsApp" className="flex items-center justify-center gap-2 rounded-md bg-leaf px-5 py-3 font-semibold text-white">
              <MessageCircle className="w-6 h-6" />
              Connect on WhatsApp
            </a>
            <a href="https://instagram.com/doshiii_mmmonil" target="_blank" rel="noopener noreferrer" title="Instagram" className="flex items-center justify-center gap-2 rounded-md bg-wine px-5 py-3 font-semibold text-white">
              <Instagram className="w-6 h-6" />
              Connect on Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
