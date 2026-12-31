const Bar = ({ className }) => <div className={`skeleton rounded ${className}`} />;

// Placeholder shaped like the page that is about to appear.
export function PageSkeleton({ pathname }) {
  const isHome = pathname === '/';
  return (
    <div role="status" aria-label="Loading" className="page-shell">
      {isHome ? (
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 pt-6">
          <Bar className="arch aspect-[3/4] w-44" />
          <Bar className="h-8 w-full" />
          <Bar className="h-24 w-full" />
          <Bar className="h-12 w-2/3" />
        </div>
      ) : (
        <div className="mx-auto max-w-5xl">
          <Bar className="mx-auto mb-12 h-9 w-48" />
          {[0, 1].map((i) => (
            <div key={i} className="mb-12 grid gap-6 md:grid-cols-2">
              <Bar className="aspect-[4/3] w-full" />
              <div className="space-y-3">
                <Bar className="h-6 w-1/2" />
                <Bar className="h-4 w-full" />
                <Bar className="h-4 w-5/6" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
