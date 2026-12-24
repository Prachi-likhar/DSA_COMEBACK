export default function WateringGardenerSvg({ className = 'w-32 h-32' }) {
  return (
    <svg viewBox="0 0 132 124" fill="none" className={className} aria-hidden="true">
      {/* Subtle grounded shadow */}
      <ellipse cx="66" cy="110" rx="46" ry="6.5" fill="#1D150E" opacity="0.16" />

      {/* Vibrant potted sapling being watered */}
      <g>
        <path d="M98 106V83" stroke="#1E472D" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M98 91C90 90 84 84 86 77C92 77 98 83 98 91Z" fill="#2D6A42" />
        <path d="M98 87C106 86 112 80 110 73C104 73 98 79 98 87Z" fill="#52A366" />
        <circle cx="98" cy="79" r="3.2" fill="#E9B872" />
        <circle cx="98" cy="79" r="1.4" fill="#B84A24" />
        <path d="M88 99H108L105 110H91L88 99Z" fill="#C45B33" />
        <rect x="86" y="95.5" width="24" height="4.5" rx="2" fill="#9D3D1C" />
        <rect x="89.5" y="102" width="17" height="1.5" rx="0.75" fill="#E59871" opacity="0.55" />
      </g>

      {/* Shimmering angled water arc from brass spout */}
      <g>
        <path
          d="M84 61C91 63 95 69 98 77"
          stroke="#5FA3CC"
          strokeWidth="1.5"
          strokeDasharray="3 4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="85" cy="63" r="2.2" fill="#4F92BA" className="animate-bounce" style={{ animationDuration: '1.05s' }} />
        <circle cx="91" cy="69" r="2.1" fill="#77B8DE" className="animate-bounce" style={{ animationDuration: '1.25s', animationDelay: '0.18s' }} />
        <circle cx="96" cy="75" r="2" fill="#4F92BA" className="animate-bounce" style={{ animationDuration: '1.15s', animationDelay: '0.32s' }} />
        <circle cx="90" cy="80" r="1.6" fill="#89C6E8" className="animate-bounce" style={{ animationDuration: '1.35s', animationDelay: '0.08s' }} />
        <circle cx="101" cy="71" r="1.6" fill="#77B8DE" className="animate-bounce" style={{ animationDuration: '1.2s', animationDelay: '0.42s' }} />
      </g>

      {/* Dashing Gardener Character */}
      <g>
        <path d="M35 103C35 100 41 99 46 101L48 108C42 109 36 108 35 105V103Z" fill="#3B2518" />
        <path d="M51 101C56 99 62 100 63 103V105C62 108 56 109 50 108L51 101Z" fill="#3B2518" />
        <rect x="36" y="84" width="10.5" height="19" rx="3" fill="#232B33" />
        <rect x="50.5" y="84" width="10.5" height="19" rx="3" fill="#232B33" />
        {/* Crisp cream linen shirt */}
        <path d="M31 54C33 46 40 43 49 43C58 43 65 46 67 54L64 85H34L31 54Z" fill="#F9F4EA" />
        {/* Tailored deep forest-green waistcoat */}
        <path d="M31 54L41 48L49 61L57 48L67 54L64 86H52L49 70L46 86H34L31 54Z" fill="#1E472D" />
        <circle cx="49" cy="65" r="1.3" fill="#E9B872" />
        <circle cx="49" cy="71" r="1.3" fill="#E9B872" />
        <circle cx="49" cy="77" r="1.3" fill="#E9B872" />
        {/* Burnt-copper ascot tie */}
        <path d="M43 45L49 52L55 45" stroke="#B84A24" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M49 52L46 58H52L49 52Z" fill="#D47448" />
        {/* Brass lapel leaf pin */}
        <path d="M37 58C40 55.5 42 54.5 41.2 52.4C38.8 53 37 55.2 37 58Z" fill="#E9B872" />

        {/* Confident left arm on hip */}
        <path d="M33 56L24 68L31 76" stroke="#1E472D" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="76.5" r="3.4" fill="#F2C9A5" />

        {/* Right arm extending vintage brass watering can */}
        <path d="M62 56L72 60" stroke="#F9F4EA" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="72.5" cy="60.5" r="3.5" fill="#F2C9A5" />

        <g transform="translate(61 48) rotate(24)">
          <path d="M0 4C-6.5 1.5 -6.5 14 2.5 13" stroke="#C88A1E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <rect x="2" y="2" width="15" height="13.5" rx="3" fill="#B84A24" />
          <rect x="2" y="2" width="15" height="3.2" rx="1.5" fill="#D49B2A" />
          <path d="M17 7.5L26 1L27.5 3.6L17 11.5Z" fill="#C88A1E" />
          <ellipse cx="27" cy="2" rx="1.7" ry="3" fill="#8C6112" />
        </g>

        {/* Sculpted neck & head */}
        <rect x="44.5" y="40" width="9" height="7" rx="2.5" fill="#E6B994" />
        <circle cx="49" cy="31" r="12.5" fill="#F2C9A5" />
        {/* Sharp swept espresso hair */}
        <path d="M37 28C37 23 41 21 44 21C41 24 39 27 38.5 31C37.5 30.5 37 29.5 37 28Z" fill="#2A1F17" />
        <path d="M61 28C61 23 57 21 54 21C57 24 59 27 59.5 31C60.5 30.5 61 29.5 61 28Z" fill="#2A1F17" />
        {/* Stylish round brass glasses */}
        <circle cx="44" cy="31" r="3.9" stroke="#C88A1E" strokeWidth="1.4" fill="#FFFDF9" fillOpacity="0.22" />
        <circle cx="54" cy="31" r="3.9" stroke="#C88A1E" strokeWidth="1.4" fill="#FFFDF9" fillOpacity="0.22" />
        <path d="M48 31H50" stroke="#C88A1E" strokeWidth="1.4" />
        <circle cx="44.2" cy="31.2" r="1.5" fill="#231A12" />
        <circle cx="54.2" cy="31.2" r="1.5" fill="#231A12" />
        <circle cx="44.7" cy="30.6" r="0.45" fill="#FFFFFF" />
        <circle cx="54.7" cy="30.6" r="0.45" fill="#FFFFFF" />
        {/* Confident brows & smile */}
        <path d="M41 26.2L46.5 25.5" stroke="#2A1F17" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M51.5 25.5L57 26.2" stroke="#2A1F17" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M44.5 37.6C47.5 40 51.5 39.6 54 37" stroke="#9D3D1C" strokeWidth="1.8" strokeLinecap="round" />

        {/* Stylish angled wide-brim botanical fedora */}
        <g transform="rotate(-6 49 20)">
          <ellipse cx="49" cy="21" rx="25" ry="5.2" fill="#2A2118" />
          <ellipse cx="49" cy="20" rx="23" ry="4" fill="#3B2F24" />
          <path d="M33 19.5C34 10 40 6 49 6C58 6 64 10 65 19.5H33Z" fill="#2A2118" />
          <rect x="33" y="15.2" width="32" height="3.8" rx="1" fill="#C88A1E" />
          <path d="M59 15.2C64 10 66 5 64 2.5C60 4.5 57.5 9.5 59 15.2Z" fill="#52A366" />
        </g>
      </g>
    </svg>
  );
}
