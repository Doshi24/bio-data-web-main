import EmptyState from './components/EmptyState';

function NotFound() {
  return (
    <section className="page-shell flex min-h-[80vh] items-center">
      <EmptyState icon="🔍" title="Page not found" message="This link does not lead to any page. Please go back to Home." />
    </section>
  );
}

export default NotFound;
