// Lightweight SVG scenery behind the fixed 10x10 playfield. The map itself
// remains HTML/CSS so it stays responsive and works without WebGL.
const scene = (palette: {
  sky: string;
  far: string;
  hill: string;
  ground: string;
  accent: string;
  feature: string;
  kind: "forest" | "castle" | "city" | "mountain" | "dungeon";
}) => `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="${palette.sky}"/><stop offset="1" stop-color="#f5f3d8"/>
    </linearGradient>
    <linearGradient id="land" x2=".15" y2="1">
      <stop stop-color="${palette.hill}"/><stop offset="1" stop-color="${palette.ground}"/>
    </linearGradient>
    <radialGradient id="sun">
      <stop stop-color="#fffde0"/><stop offset=".7" stop-color="#ffe99b"/><stop offset="1" stop-color="#ffe99b" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="stone" x2="1" y2="1">
      <stop stop-color="#fff6d7"/><stop offset=".55" stop-color="${palette.feature}"/><stop offset="1" stop-color="#8f9a9a"/>
    </linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="12"/></filter>
  </defs>
  <rect width="800" height="600" fill="url(#sky)"/>
  <circle cx="675" cy="104" r="105" fill="url(#sun)"/>
  <circle cx="675" cy="104" r="34" fill="#fff1a8"/>
  <g fill="#fffdf1" opacity=".75">
    <ellipse cx="150" cy="104" rx="68" ry="18"/><ellipse cx="166" cy="93" rx="32" ry="24"/><ellipse cx="196" cy="105" rx="38" ry="16"/>
    <ellipse cx="430" cy="76" rx="52" ry="15"/><ellipse cx="447" cy="67" rx="28" ry="20"/><ellipse cx="468" cy="79" rx="32" ry="14"/>
  </g>
  <path d="M0 322 120 205l95 86 126-151 120 135 120-119 115 105 104-68v250H0Z" fill="${palette.far}" opacity=".48"/>
  <path d="M0 378q140-62 280 0t270-4q120-47 250 0v226H0Z" fill="${palette.hill}"/>
  <path d="M0 442q160-72 315-2t285-1q105-45 200-4v165H0Z" fill="url(#land)"/>
  <ellipse cx="410" cy="500" rx="280" ry="70" fill="${palette.accent}" opacity=".14" filter="url(#soft)"/>
  <path d="M-20 546q132-50 253-20t240-13q147-49 347 5v100H-20Z" fill="${palette.ground}"/>
  <g opacity=".86">
    <path d="M75 435v-92l27-50 28 50v92Z" fill="#6c8c62"/><path d="M64 363q38-86 78 0-12-4-18 15-23-17-42 1-6-16-18-16Z" fill="#85ae70"/>
    <path d="M682 435v-78l23-45 24 45v78Z" fill="#6b8b63"/><path d="M671 373q34-72 68 0-11-3-17 13-18-15-36 1-5-12-15-14Z" fill="#92b97c"/>
    <ellipse cx="175" cy="485" rx="37" ry="15" fill="#91bc70"/><ellipse cx="622" cy="491" rx="44" ry="17" fill="#8ab66e"/>
  </g>
  <g fill="#fff6c4" opacity=".85">
    <circle cx="118" cy="292" r="3"/><circle cx="284" cy="374" r="2.5"/><circle cx="536" cy="304" r="3"/><circle cx="716" cy="389" r="2"/>
  </g>
  ${palette.kind === "forest" ? `<g>
    <ellipse cx="405" cy="490" rx="116" ry="25" fill="#365547" opacity=".18"/>
    <path d="M365 488q10-95 36-174 17-50 49-74 45 26 54 87 11 77 17 161Z" fill="#477d59"/>
    <path d="M450 239q-74 32-88 106 33-18 56-7-23 25-27 55 41-15 67 2-15 38-13 91h60q-6-72-18-151-8-63-37-96Z" fill="#79ad6b"/>
    <g fill="#c2df89"><circle cx="418" cy="308" r="9"/><circle cx="470" cy="347" r="7"/><circle cx="405" cy="396" r="6"/></g>
    </g>` : ""}
  ${palette.kind === "castle" ? `<g transform="translate(400 392)">
    <ellipse cy="57" rx="146" ry="24" fill="#365547" opacity=".19"/>
    <path d="M-115 0h230v95h-230Z" fill="url(#stone)"/>
    <path d="M-142 8h55v-134l28-44 29 44V8h60v-172l30-50 30 50V8h56v-134l27-44 28 44V8h23v87h-366Z" fill="url(#stone)"/>
    <path d="M-60 95V43q60-78 120 0v52Z" fill="${palette.accent}"/>
    <g fill="#7eb9cf"><path d="M-116-72h18v30h-18z"/><path d="M-26-123h18v31h-18z"/><path d="M98-72h18v30H98z"/></g>
    <path d="M-142 8h284" stroke="#fff8e3" stroke-width="8" opacity=".55"/>
    </g>` : ""}
  ${palette.kind === "city" ? `<g>
    <ellipse cx="400" cy="491" rx="190" ry="23" fill="#365547" opacity=".17"/>
    <g>
      <path d="M270 485V331h86v154Z" fill="#e6a477"/><path d="M263 331h100l-50-47Z" fill="#db805f"/>
      <path d="M365 485V279h92v206Z" fill="#98a8bd"/><path d="M357 280h108l-54-54Z" fill="#d49b79"/>
      <path d="M467 485V350h88v135Z" fill="#d7bd82"/><path d="M460 350h102l-51-48Z" fill="#d78262"/>
      <path d="M576 485V311h65v174Z" fill="#8cb8b4"/><path d="M571 311h75l-38-42Z" fill="#ebbb74"/>
    </g>
    <g fill="#fff2bd"><path d="M287 358h14v22h-14zM324 358h14v22h-14zM386 309h16v24h-16zM421 309h16v24h-16zM386 357h16v24h-16zM421 357h16v24h-16zM487 378h15v22h-15zM521 378h15v22h-15zM594 340h14v23h-14z"/></g>
    <path d="M238 485h425" stroke="#fff7d5" stroke-width="8" opacity=".5"/>
    </g>` : ""}
  ${palette.kind === "mountain" ? `<g>
    <ellipse cx="400" cy="500" rx="168" ry="24" fill="#365547" opacity=".16"/>
    <path d="m245 486 155-247 155 247Z" fill="url(#stone)"/>
    <path d="m344 328 56-89 57 91-55-22Z" fill="#fffef1"/>
    <path d="m270 486 130-154 155 154Z" fill="#92b6b5" opacity=".6"/>
    <path d="m343 455 38-83 24 47 20-31 44 67Z" fill="#b8e8e6" opacity=".9"/>
    <path d="m302 486 33-79 33 79Z" fill="#7b9fa0"/>
    <g fill="#f7ffff"><circle cx="335" cy="401" r="5"/><circle cx="476" cy="419" r="6"/><circle cx="447" cy="365" r="4"/></g>
    </g>` : ""}
  ${palette.kind === "dungeon" ? `<g>
    <ellipse cx="400" cy="491" rx="148" ry="22" fill="#365547" opacity=".19"/>
    <path d="M270 486V372q0-116 130-116t130 116v114Z" fill="url(#stone)"/>
    <path d="M315 486V380q0-80 85-80t85 80v106Z" fill="#738d8c"/>
    <path d="M350 486V389q0-50 50-50t50 50v97Z" fill="#445f65"/>
    <path d="M277 374q120-76 246 0" fill="none" stroke="#fff4cb" stroke-width="10" opacity=".55"/>
    <g fill="${palette.accent}"><circle cx="321" cy="424" r="7"/><circle cx="479" cy="425" r="7"/><circle cx="400" cy="385" r="8"/></g>
    </g>` : ""}
  <path d="M330 600q31-79 68-114t12-89q-13-39 21-71" fill="none" stroke="#fff4c5" stroke-width="17" opacity=".38"/>
  <path d="M330 600q31-79 68-114t12-89q-13-39 21-71" fill="none" stroke="#fffdf0" stroke-width="4" opacity=".62"/>
</svg>`;

export const locationBackgrounds: Record<string, string> = {
  forest: scene({
    sky: "#92d8e7", far: "#8bb7a3", hill: "#a9d38c", ground: "#75ad69",
    accent: "#a5d285", feature: "#d9bd78", kind: "forest",
  }),
  castle: scene({
    sky: "#9dc9e6", far: "#a1b9c8", hill: "#b9d4a0", ground: "#8ab67c",
    accent: "#d6c78d", feature: "#b2a597", kind: "castle",
  }),
  city: scene({
    sky: "#a9d8e4", far: "#b6c6c4", hill: "#c5d29a", ground: "#a6bf7a",
    accent: "#e4b77b", feature: "#e29a71", kind: "city",
  }),
  mountain: scene({
    sky: "#9bd5e9", far: "#b7ced7", hill: "#bed8bd", ground: "#91bb91",
    accent: "#b5e7e6", feature: "#b8d9df", kind: "mountain",
  }),
  dungeon: scene({
    sky: "#9eb9be", far: "#a5b8ad", hill: "#b2c9a7", ground: "#819b82",
    accent: "#9dd3d0", feature: "#b4b2a0", kind: "dungeon",
  }),
};

export const getLocationBackground = (locationId: string): string => {
  return locationBackgrounds[locationId] || locationBackgrounds.forest;
};
