import biodata from '../monil_bio_data.pdf';
import { useInstantFeedback } from '../useOptimistic';

// Both labels share one grid cell, so the button never changes size.
function DownloadLink({ className, children, onClick }) {
  const [state, run] = useInstantFeedback();
  const done = state === 'done';

  return (
    <a
      href={biodata}
      download="monil_bio_data.pdf"
      onClick={() => run(() => onClick?.())}
      className={className}
    >
      <span className="grid items-center justify-items-center">
        <span className={`col-start-1 row-start-1 flex items-center gap-1 ${done ? 'invisible' : ''}`}>{children}</span>
        <span className={`col-start-1 row-start-1 ${done ? '' : 'invisible'}`} aria-live="polite">
          {done ? '✓ Started' : '✓'}
        </span>
      </span>
    </a>
  );
}

export default DownloadLink;
