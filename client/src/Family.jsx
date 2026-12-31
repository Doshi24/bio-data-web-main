import LazyImage from './components/LazyImage';
import EmptyState from './components/EmptyState';
import NextSteps from './components/NextSteps';
import { photo } from './photos';

const familyData = [
  {
    year: '👨‍👩‍👧‍👦 My Family Roots',
    description: [
  "We are happy to welcome a new member into our small and loving family, and equally ready to blend with yours with mutual respect and joy.",
  "We come from a small, connected and nurturing family.",
  "Our home is built on strong values, love, and understanding.",
  "We believe in growing together with shared dreams, hope, and ambition."
]
,
    image: photo('faamily2'),
    ratio: 'aspect-[3/2]',
    position: 'center',
  },
  {
    year: '👴 Grandparents',
    description: [
    'Shree Champaklal Somchand Doshi (Mahavir Jayanti/1936 - 20-4-2023)',
    'Native place : Nananpur, Gujarat.',
    'Shrimati Sushila Champaklal Doshi (Lily baa) (12-10-1941 - 27-3-2006)',
    'Native place : Dalani Muvadi, Gujarat.',
    
    ],
    image: photo('dada'),
    ratio: 'aspect-[4/3]',
    position: 'center',
  },
  {
    year: '👨‍👩 Parents',
    description: [
    'Shree  Hitesh Champaklal  Doshi',
    'Native place : Nananpur, Gujarat.',
    'Runs a business in [ Automobile Industry ]',
    'Shrimati Sheetal Hitesh Doshi',
    'Native place : Salal, Gujarat.',
    'Home Manager',
    'completed BA form Gujarat'
    ],
    image: photo('parent'),
    ratio: 'aspect-[2/3]',
    position: 'center',
  },
  {
    year: '👧 Siblings',
    description: [
    'Zarna Hitesh Doshi',
    'Compliance officer',
    'Head–Accounts & Administration',
    'Cost Management Accountant-CMA (Inter cleared)'
            
    ],
    image: photo('zarna'),
    ratio: 'aspect-[3/4]',
    position: 'center 70%',
  },
  {
    year: '🧘‍♀️ Belief & Culture',
    description: [
        'Respect, simplicity, and togetherness define our culture.'
    ],
    image: photo('cul'),
    ratio: 'aspect-[5/4]',
    position: 'center',
  }
];
const boldNames = [
'Shree Champaklal Somchand Doshi ',
'Shrimati Sushila Champaklal Doshi',
'Shree  Hitesh Champaklal  Doshi',
'Shrimati Sheetal Hitesh Doshi',
'Zarna Hitesh Doshi'
];

function Lines({ points }) {
  return (
    <ul className="space-y-1 leading-relaxed">
      {points.map((point) => {
        const bold = boldNames.find((name) => point.includes(name));
        return (
          <li key={point} className={bold ? 'text-xl text-wine' : ''}>
            {bold ? <strong>{point}</strong> : point}
          </li>
        );
      })}
    </ul>
  );
}

// One generation of the family tree. `split` puts two people side by side.
function Generation({ person, split }) {
  const groups = split ? [person.description.slice(0, split), person.description.slice(split)] : [person.description];

  return (
    <>
      <div aria-hidden="true" className="mx-auto h-14 w-0.5 bg-haldi" />
      <article className="mx-auto max-w-3xl text-center">
        <LazyImage
          {...person.image}
          alt={person.year}
          position={person.position}
          sizes="(min-width: 768px) 440px, 90vw"
          className={`frame mx-auto w-full rounded-md ${person.ratio} ${person.ratio === 'aspect-[3/4]' ? 'arch max-w-64' : person.ratio === 'aspect-[2/3]' ? 'max-w-80' : 'max-w-md'}`}
        />
        <h3 className="mt-6 mb-4 text-3xl">{person.year}</h3>
        <div className={`grid gap-3 ${groups.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {groups.map((points) => (
            <div key={points[0]} className="rounded-lg border border-haldi bg-white p-5">
              <Lines points={points} />
            </div>
          ))}
        </div>
      </article>
    </>
  );
}

const Family = () => {
  if (familyData.length === 0) {
    return (
      <section className="page-shell">
        <EmptyState title="Nothing here yet" message="Details will be added soon." />
      </section>
    );
  }

  const [roots, grandparents, parents, siblings, culture] = familyData;

  return (
    <section className="page-shell">
      <h2 className="mb-10 text-center text-4xl text-wine">My Family ❤️</h2>

      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
        <LazyImage {...roots.image} priority alt={roots.year} position={roots.position} sizes="(min-width: 768px) 480px, 90vw" className={`frame w-full rounded-md ${roots.ratio}`} />
        <div>
          <h3 className="mb-4 text-3xl text-wine">{roots.year}</h3>
          <Lines points={roots.description} />
        </div>
      </div>

      <Generation person={grandparents} split={2} />
      <Generation person={parents} split={3} />
      <Generation person={siblings} />

      <article className="mx-auto mt-20 grid max-w-5xl items-center gap-6 rounded-lg bg-leaf p-5 text-paper sm:p-8 md:grid-cols-2">
        <LazyImage {...culture.image} alt={culture.year} position={culture.position} sizes="(min-width: 768px) 460px, 90vw" className={`w-full rounded-md ${culture.ratio}`} />
        <div>
          <h3 className="mb-3 text-3xl text-haldi">{culture.year}</h3>
          {culture.description.map((line) => (
            <p key={line} className="text-xl leading-relaxed">{line}</p>
          ))}
        </div>
      </article>

      <NextSteps links={[{ to: '/about', label: 'Personal Details' }, { to: '/#contact', label: 'Contact Details' }]} />
    </section>
  );
};

export default Family;
