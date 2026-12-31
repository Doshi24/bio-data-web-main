// Door garland (toran): mango leaves and marigolds, hung under the header.
function Toran() {
  return (
    <svg className="block h-10 w-full" aria-hidden="true">
      <defs>
        <pattern id="toran" width="44" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 5 H44" stroke="#f2b632" strokeWidth="2" />
          <path d="M11 6 C20 16 18 28 11 39 C4 28 2 16 11 6 Z" fill="#2f7d5b" />
          <path d="M11 9 V34" stroke="#1f5c45" strokeWidth="1" />
          <circle cx="33" cy="10" r="8" fill="#f2b632" />
          <circle cx="33" cy="10" r="4" fill="#e8871e" />
          <circle cx="33" cy="22" r="4" fill="#f2b632" />
        </pattern>
      </defs>
      <rect width="100%" height="40" fill="url(#toran)" />
    </svg>
  );
}

export default Toran;
