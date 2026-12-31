import { useState } from 'react';

// The wrapper owns the size (aspect ratio), so nothing moves when the photo arrives.
function LazyImage({ src, srcSet, sizes, alt, className = '', position = 'center', priority = false }) {
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  const retry = () => {
    setStatus('loading');
    setAttempt((n) => n + 1);
  };

  return (
    <div className={`relative overflow-hidden bg-blush ${className}`}>
      {status === 'loading' && <div className="skeleton absolute inset-0" aria-hidden="true" />}

      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-2 text-center text-sm text-wine">
          <span className="text-2xl" aria-hidden="true">🖼️</span>
          <span>Photo could not load</span>
          <button type="button" onClick={retry} className="rounded-full bg-white px-4 py-2 font-semibold text-wine shadow">
            Try again
          </button>
        </div>
      ) : (
        <img
          key={attempt}
          sizes={sizes}
          srcSet={srcSet}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          style={{ objectPosition: position }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

export default LazyImage;
