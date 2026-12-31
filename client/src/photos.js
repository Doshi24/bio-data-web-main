// Resized WebP copies of the photos in ./assets (the originals are left untouched).
// To change a photo, replace the matching files in ./assets/optimized.
const files = import.meta.glob('./assets/optimized/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function photo(name) {
  const url = (w) => files[`./assets/optimized/${name}-${w}.webp`];
  return {
    src: url(960),
    srcSet: `${url(480)} 480w, ${url(960)} 960w, ${url(1440)} 1440w`,
  };
}
