import LazyImage from './components/LazyImage';
import EmptyState from './components/EmptyState';
import NextSteps from './components/NextSteps';
import { photo } from './photos';
import { myPhoto } from './gallery';

const timelineData = [
  {
    year: '👶 Childhood',
    description: 'I was born in Himmatnagar, Gujarat on 24th September 2003, and raised in Mumbai. I grew up with strong family values and humble beginnings.',
    image: photo('childhood'),
    ratio: 'aspect-[4/3]',
    position: 'center',
  },
  {
    year: '🎓 Education',
    description: 'Completed my Diploma and Bachelor’s degree in Information Technology (BE/IT) in 2025 from Mumbai, developing strong skills in both development and teamwork.',
    image: myPhoto(2, 'monil'),
    ratio: 'aspect-[4/5]',
    position: 'center 30%',
  },
  {
    year: '💼 Career & Goals',
    description: 'Currently working as Market Data Analytics [ICRA Analytics], gaining hands-on experience while continuing to learn and grow professionally.',
    image: myPhoto(3, 'goals'),
    ratio: 'aspect-[4/5]',
    position: 'center 30%',
  },
  {
    year: '🌱 Hobbies & Passion',
    description: 'I enjoy cricket, badminton, mythology, sci-fi, and exploring new technologies and startups. Driving is — just love being on the road.',
    image: myPhoto(4, 'passion'),
    ratio: 'aspect-[4/5]',
    position: 'center 30%',
  },
  {
    year: '👤 Who Am I Beyond the Bio-Data?',
    description: 'Just someone who believes in Karma, stays open-minded, and enjoys exploring life’s endless possibilities with a humble heart.',
    image: myPhoto(5, 'b'),
    ratio: 'aspect-[4/5]',
    position: 'center 30%',
  },
  {
    year: '🧭 More Details',
    description: '',
    image: photo('other'),
    ratio: 'aspect-[4/3]',
    position: 'center',
  }
];

const About = () => {
  if (timelineData.length === 0) {
    return (
      <section className="page-shell">
        <EmptyState title="Nothing here yet" message="Details will be added soon." />
      </section>
    );
  }

  const chapters = timelineData.slice(0, -1);
  const details = timelineData[timelineData.length - 1];

  return (
    <section className="page-shell">
      <div id="personal-details" className="mx-auto grid max-w-5xl overflow-hidden rounded-lg border border-haldi bg-white md:grid-cols-[2fr_3fr]">
        <LazyImage {...details.image} priority alt={details.year} position={details.position} sizes="(min-width: 768px) 400px, 100vw" className="aspect-[4/3] w-full md:aspect-auto md:h-full" />
        <div>
          <h2 className="bg-wine px-5 py-4 text-2xl text-paper sm:text-3xl">{details.year}</h2>
          <div className="px-5 py-2 text-lg leading-relaxed [&>p]:border-b [&>p]:border-blush [&>p]:py-3 [&>p:last-child]:border-0 [&_strong]:text-wine">
            <p>🏡 <strong>Native Place:</strong> Nananpur, Gujarat</p>
            <p>📍 <strong>Currently Residing:</strong> Mumbai, Maharashtra</p>
            <p>📏 <strong>Height:</strong> 5'7"</p>
            <p>⚖️ <strong>Zodiac Sign (Rashi):</strong> सिंह राशि (leo zodiac sign)</p>
            <p>🧬 <strong>Gotra:</strong> Kherju</p>
            <p>🕉️ <strong>Religion:</strong>Jain 42 DH-Digamber </p>
            <p>🗣️ <strong>Mother Tongue:</strong> Gujarati</p>
            <p>🌿 <strong>Belief:</strong> Embracing simplicity, spirituality, and strong family values.</p>
          </div>
        </div>
      </div>

      <h2 className="mt-20 mb-12 text-center text-4xl text-wine">My Journey 🚀</h2>

      <div className="mx-auto grid max-w-4xl gap-x-12 gap-y-14 sm:grid-cols-2">
        {chapters.map((item) => (
          <article key={item.year}>
            <LazyImage {...item.image} alt={item.year} position={item.position} sizes="(min-width: 640px) 420px, 90vw" className={`frame w-full rounded-md ${item.ratio}`} />
            <h3 className="mt-6 text-2xl text-wine">{item.year}</h3>
            {item.description ? <p className="mt-2 leading-relaxed">{item.description}</p> : null}
          </article>
        ))}
      </div>

      <NextSteps links={[{ to: '/family', label: 'Family Details' }, { to: '/#contact', label: 'Contact Details' }]} />
    </section>
  );
};

export default About;
