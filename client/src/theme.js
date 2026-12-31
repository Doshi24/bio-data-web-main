// Colours the website to match the photo at the top of the home page.
// Lightness is fixed, so text stays readable whatever the photo's colour is.
export function applyTheme(colour) {
  if (!colour) return;
  const { hue } = colour;
  const sat = Math.min(Math.max(colour.sat, 30), 70);
  const style = document.documentElement.style;

  style.setProperty('--color-wine', `hsl(${hue} ${sat}% 21%)`);
  style.setProperty('--color-wine-dark', `hsl(${hue} ${sat}% 12%)`);
  style.setProperty('--color-paper', `hsl(${hue} ${sat}% 97%)`);
  style.setProperty('--color-blush', `hsl(${hue} ${sat}% 91%)`);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', `hsl(${hue} ${sat}% 14%)`);
}
