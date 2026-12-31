import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import LazyImage from './LazyImage';

const SPEED = 70; // pixels per second
const REST = 2500; // pause after a touch or click, in milliseconds

// A strip of film that rolls by itself and can also be swiped, dragged or stepped.
function FilmReel({ images }) {
  const track = useRef(null);
  const hold = useRef({ hover: false, touch: false, until: 0 });
  const drag = useRef(null);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Repeat short lists so the strip is always wider than the screen, then double it for a seamless loop.
  const base = images.length ? Array.from({ length: Math.ceil(10 / images.length) }, () => images).flat() : [];
  const frames = [...base, ...base];
  const count = base.length;

  // Width of one full round of photos.
  const loop = () => {
    const items = track.current.children;
    return items[count].offsetLeft - items[0].offsetLeft;
  };

  useEffect(() => {
    const el = track.current;
    if (!el || !playing) return undefined;
    let frame;
    let last = performance.now();
    let position = el.scrollLeft;

    const step = (now) => {
      const seconds = Math.min(now - last, 100) / 1000;
      last = now;
      const { hover, touch, until } = hold.current;
      if (hover || touch || now < until) {
        position = el.scrollLeft;
      } else {
        const width = el.children[count].offsetLeft - el.children[0].offsetLeft;
        position = (position + SPEED * seconds) % width;
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing, count]);

  if (!images.length) return null;

  const rest = () => {
    hold.current.until = performance.now() + REST;
  };

  const move = (direction) => {
    rest();
    const el = track.current;
    const amount = el.children[1].offsetLeft - el.children[0].offsetLeft;
    if (direction < 0 && el.scrollLeft < amount) el.scrollLeft += loop();
    if (direction > 0 && el.scrollLeft >= loop()) el.scrollLeft -= loop();
    el.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  // Mouse dragging (touch screens already swipe natively).
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft };
    hold.current.touch = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const width = loop();
    const next = drag.current.left - (e.clientX - drag.current.x);
    track.current.scrollLeft = ((next % width) + width) % width;
  };
  const release = () => {
    drag.current = null;
    hold.current.touch = false;
    rest();
  };

  const button = 'flex h-11 w-11 items-center justify-center rounded-full border border-wine text-wine hover:bg-blush';

  return (
    <section aria-label="My photos" className="pt-12">
      <h2 className="mb-6 text-center text-3xl text-wine sm:text-4xl">My Photos 🎞️</h2>

      <div className="bg-[#14100f] py-1">
        <div className="sprockets" aria-hidden="true" />
        <ul
          ref={track}
          tabIndex={0}
          aria-label="Photo film reel"
          className="relative flex cursor-grab select-none gap-3 overflow-x-auto py-2 [scrollbar-width:none] active:cursor-grabbing"
          onMouseEnter={() => { hold.current.hover = true; }}
          onMouseLeave={() => { hold.current.hover = false; }}
          onTouchStart={() => { hold.current.touch = true; }}
          onTouchEnd={release}
          onTouchCancel={release}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(e) => e.pointerType === 'mouse' && release()}
          onPointerCancel={(e) => e.pointerType === 'mouse' && release()}
          onWheel={rest}
          onKeyDown={rest}
          onDragStart={(e) => e.preventDefault()}
        >
          {frames.map((image, i) => (
            <li key={`${i}-${image.id}`} aria-hidden={i >= images.length} className="w-44 shrink-0 sm:w-56">
              <LazyImage {...image} alt={`Photo ${(i % images.length) + 1}`} position="center 35%" sizes="240px" className="aspect-[3/4] w-full rounded-sm" />
            </li>
          ))}
        </ul>
        <div className="sprockets" aria-hidden="true" />
      </div>

      <div className="mt-4 flex justify-center gap-3">
        <button type="button" className={button} onClick={() => move(-1)} aria-label="Previous photo">
          <ChevronLeft />
        </button>
        <button type="button" className={button} onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause the reel' : 'Play the reel'}>
          {playing ? <Pause /> : <Play />}
        </button>
        <button type="button" className={button} onClick={() => move(1)} aria-label="Next photo">
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

export default FilmReel;
