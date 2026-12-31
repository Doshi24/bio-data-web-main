// Chooses which photos to show. A new choice is made each time the page is refreshed.
import photos from 'virtual:photos';
import { photo } from './photos';

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Never the same top photo twice in a row.
function pickHero() {
  if (!photos.hero.length) return null;
  let last = null;
  try {
    last = localStorage.getItem('last-hero');
  } catch {
    // storage can be blocked; a repeat is then possible
  }
  const others = photos.hero.filter((p) => p.id !== last);
  const [chosen] = shuffle(others.length ? others : photos.hero);
  try {
    localStorage.setItem('last-hero', chosen.id);
  } catch {
    // ignore
  }
  return chosen;
}

const toImage = (p) => ({ src: p.large, srcSet: `${p.small} 480w, ${p.large} 1200w`, id: p.id });

const hero = pickHero();
const mine = shuffle(photos.me.filter((p) => p.id !== hero?.id));

export const heroImage = hero ? toImage(hero) : photo('image');
export const heroColour = hero;

// A photo of you for a given place on the site; `fallback` is used if the folder is empty.
export function myPhoto(slot, fallback) {
  return mine.length ? toImage(mine[slot % mine.length]) : photo(fallback);
}

// Everything for the film reel, without repeats.
export const reelImages = shuffle([...new Map([...photos.me, ...photos.hero, ...photos.reel].map((p) => [p.id, p])).values()]).map(toImage);
