import { Link } from 'react-router-dom';

// "Where do I go next?" links at the bottom of a page.
function NextSteps({ links }) {
  return (
    <nav aria-label="Next pages" className="mx-auto mt-16 flex max-w-xl flex-col gap-3 sm:flex-row">
      {links.map(({ to, label }) => (
        <Link key={to} to={to} className="flex-1 rounded-md border border-wine px-5 py-3 text-center font-semibold text-wine hover:bg-blush">
          {label} →
        </Link>
      ))}
    </nav>
  );
}

export default NextSteps;
