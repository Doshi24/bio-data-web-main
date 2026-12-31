import { Link } from 'react-router-dom';

function EmptyState({ icon = '🗂️', title, message }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-lg border border-haldi bg-white p-8 text-center">
      <span className="text-5xl" aria-hidden="true">{icon}</span>
      <h2 className="mt-4 text-2xl text-wine">{title}</h2>
      <p className="mt-2 text-ink">{message}</p>
      <Link to="/" className="mt-6 rounded-md bg-wine px-6 py-3 font-semibold text-white hover:bg-wine-dark">
        Go to Home
      </Link>
    </div>
  );
}

export default EmptyState;
