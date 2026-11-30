export const animalAvatars = [
  {
    id: "cat",
    name: "Gato",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="40" fill="#F0E1D0" />
      <!-- Orelhas melhoradas -->
      <path d="M25 25 L35 45 L45 38" fill="#F0E1D0" stroke="#333" stroke-width="1.5" />
      <path d="M75 25 L65 45 L55 38" fill="#F0E1D0" stroke="#333" stroke-width="1.5" />
      <path d="M35 30 L35 38" stroke="#FFD0D0" stroke-width="3" />
      <path d="M65 30 L65 38" stroke="#FFD0D0" stroke-width="3" />
      <!-- Olhos melhorados -->
      <circle cx="35" cy="45" r="6" fill="white" stroke="#333" stroke-width="0.5" />
      <circle cx="65" cy="45" r="6" fill="white" stroke="#333" stroke-width="0.5" />
      <circle cx="35" cy="45" r="3.5" fill="#333" />
      <circle cx="65" cy="45" r="3.5" fill="#333" />
      <circle cx="33" cy="43" r="1.5" fill="white" />
      <circle cx="63" cy="43" r="1.5" fill="white" />
      <!-- Focinho e bigodes -->
      <ellipse cx="50" cy="60" rx="5" ry="3" fill="#FFC0CB" />
      <path d="M50 55 L50 63" stroke="#333" stroke-width="1" />
      <path d="M30 57 L45 55" stroke="#333" stroke-width="0.8" />
      <path d="M30 60 L45 58" stroke="#333" stroke-width="0.8" />
      <path d="M30 63 L45 61" stroke="#333" stroke-width="0.8" />
      <path d="M70 57 L55 55" stroke="#333" stroke-width="0.8" />
      <path d="M70 60 L55 58" stroke="#333" stroke-width="0.8" />
      <path d="M70 63 L55 61" stroke="#333" stroke-width="0.8" />
      <!-- Boca -->
      <path d="M46 65 Q50 68 54 65" stroke="#333" stroke-width="1.5" fill="none" />
    </svg>`
  },
  {
    id: "owl",
    name: "Coruja",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Corpo principal -->
      <circle cx="50" cy="50" r="40" fill="#8A6642" />
      <!-- Penas do corpo -->
      <path d="M30 50 Q50 70 70 50" fill="#73553A" />
      <!-- Orelhas -->
      <path d="M25 20 L35 35 L40 20" fill="#8A6642" stroke="#333" stroke-width="1" />
      <path d="M75 20 L65 35 L60 20" fill="#8A6642" stroke="#333" stroke-width="1" />
      <!-- Olhos grandes -->
      <circle cx="35" cy="40" r="12" fill="#FFFFFF" stroke="#333" stroke-width="1" />
      <circle cx="65" cy="40" r="12" fill="#FFFFFF" stroke="#333" stroke-width="1" />
      <!-- Pupilas -->
      <circle cx="35" cy="40" r="6" fill="#333" />
      <circle cx="65" cy="40" r="6" fill="#333" />
      <!-- Reflexo nos olhos -->
      <circle cx="32" cy="37" r="2.5" fill="#FFFFFF" />
      <circle cx="62" cy="37" r="2.5" fill="#FFFFFF" />
      <!-- Bico -->
      <path d="M45 55 L50 65 L55 55" fill="#F8CF26" stroke="#E8AB07" stroke-width="1" />
      <!-- Face -->
      <path d="M40 52 Q50 48 60 52" fill="none" stroke="#73553A" stroke-width="1.5" />
      <!-- Padrão de penas entre os olhos -->
      <path d="M40 35 Q50 25 60 35" fill="none" stroke="#FFFFFF" stroke-width="2" />
      <path d="M42 31 Q50 21 58 31" fill="none" stroke="#FFFFFF" stroke-width="1.5" />
    </svg>`
  },
  {
    id: "fox",
    name: "Raposa",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Corpo principal -->
      <circle cx="50" cy="50" r="40" fill="#FF7D45" />
      <!-- Orelhas maiores e mais detalhadas -->
      <path d="M20 15 L35 45 L45 30" fill="#FF7D45" stroke="#333" stroke-width="1" />
      <path d="M80 15 L65 45 L55 30" fill="#FF7D45" stroke="#333" stroke-width="1" />
      <path d="M25 20 L33 38" fill="#FF7D45" stroke="#FFF" stroke-width="3" />
      <path d="M75 20 L67 38" fill="#FF7D45" stroke="#FFF" stroke-width="3" />
      <!-- Olhos com detalhes -->
      <circle cx="35" cy="45" r="6" fill="white" stroke="#333" stroke-width="0.5" />
      <circle cx="65" cy="45" r="6" fill="white" stroke="#333" stroke-width="0.5" />
      <circle cx="35" cy="45" r="3.5" fill="#333" />
      <circle cx="65" cy="45" r="3.5" fill="#333" />
      <circle cx="33" cy="43" r="1.5" fill="white" />
      <circle cx="63" cy="43" r="1.5" fill="white" />
      <!-- Focinho -->
      <path d="M45 55 L50 62 L55 55" fill="#333" stroke="#333" stroke-width="0.5" />
      <ellipse cx="50" cy="55" rx="7" ry="4" fill="#FFFFFF" />
      <ellipse cx="50" cy="57" rx="5" ry="2" fill="#FFD3C5" />
      <!-- Faixas brancas faciais -->
      <path d="M32 48 L40 60" stroke="#FFFFFF" stroke-width="3" />
      <path d="M68 48 L60 60" stroke="#FFFFFF" stroke-width="3" />
      <!-- Nariz -->
      <ellipse cx="50" cy="58" rx="2" ry="1.5" fill="#333" />
      <!-- Boca -->
      <path d="M48 62 L50 64 L52 62" stroke="#333" stroke-width="1" fill="none" />
    </svg>`
  },
  {
    id: "bear",
    name: "Urso",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Corpo principal -->
      <circle cx="50" cy="50" r="40" fill="#8B572A" />
      <!-- Orelhas -->
      <circle cx="30" cy="25" r="10" fill="#8B572A" stroke="#333" stroke-width="1.5" />
      <circle cx="70" cy="25" r="10" fill="#8B572A" stroke="#333" stroke-width="1.5" />
      <circle cx="30" cy="25" r="5" fill="#5D3A1C" />
      <circle cx="70" cy="25" r="5" fill="#5D3A1C" />
      <!-- Olhos com detalhes -->
      <circle cx="35" cy="45" r="6" fill="white" stroke="#333" stroke-width="0.5" />
      <circle cx="65" cy="45" r="6" fill="white" stroke="#333" stroke-width="0.5" />
      <circle cx="35" cy="45" r="3.5" fill="#333" />
      <circle cx="65" cy="45" r="3.5" fill="#333" />
      <circle cx="33" cy="43" r="1.5" fill="white" />
      <circle cx="63" cy="43" r="1.5" fill="white" />
      <!-- Focinho -->
      <ellipse cx="50" cy="57" rx="9" ry="7" fill="#D9BBA0" stroke="#333" stroke-width="0.5" />
      <ellipse cx="50" cy="60" rx="4.5" ry="3" fill="#A78064" />
      <!-- Nariz -->
      <ellipse cx="50" cy="57" rx="4" ry="2.5" fill="#333" />
      <!-- Boca -->
      <path d="M45 64 Q50 67 55 64" stroke="#333" stroke-width="1.5" fill="none" />
      <!-- Manchas no pelo -->
      <circle cx="40" cy="70" r="5" fill="#A57247" opacity="0.5" />
      <circle cx="60" cy="70" r="5" fill="#A57247" opacity="0.5" />
    </svg>`
  },
  {
    id: "frog",
    name: "Sapo",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Corpo principal -->
      <circle cx="50" cy="50" r="40" fill="#4CAF50" />
      <!-- Detalhes no corpo -->
      <circle cx="40" cy="60" r="6" fill="#388E3C" opacity="0.7" />
      <circle cx="60" cy="60" r="6" fill="#388E3C" opacity="0.7" />
      <circle cx="35" cy="70" r="5" fill="#388E3C" opacity="0.7" />
      <circle cx="65" cy="70" r="5" fill="#388E3C" opacity="0.7" />
      <!-- Olhos grandes -->
      <ellipse cx="35" cy="30" r="12" ry="10" fill="#FFEB3B" stroke="#333" stroke-width="1" />
      <ellipse cx="65" cy="30" r="12" ry="10" fill="#FFEB3B" stroke="#333" stroke-width="1" />
      <!-- Pupilas -->
      <ellipse cx="35" cy="30" r="5" ry="7" fill="#333" />
      <ellipse cx="65" cy="30" r="5" ry="7" fill="#333" />
      <!-- Reflexo nos olhos -->
      <ellipse cx="33" cy="28" r="2" ry="3" fill="#FFFFFF" />
      <ellipse cx="63" cy="28" r="2" ry="3" fill="#FFFFFF" />
      <!-- Boca -->
      <path d="M35 60 Q50 67 65 60" stroke="#333" stroke-width="2" fill="none" />
      <!-- Nariz -->
      <circle cx="45" cy="50" r="2" fill="#388E3C" />
      <circle cx="55" cy="50" r="2" fill="#388E3C" />
      <!-- Manchas na pele -->
      <ellipse cx="30" cy="45" rx="4" ry="3" fill="#8BC34A" />
      <ellipse cx="70" cy="45" rx="4" ry="3" fill="#8BC34A" />
      <ellipse cx="50" cy="80" rx="6" ry="4" fill="#8BC34A" />
    </svg>`
  },
  {
    id: "rabbit",
    name: "Coelho",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Corpo principal -->
      <circle cx="50" cy="50" r="40" fill="#F8F8F8" />
      <!-- Pelo -->
      <circle cx="35" cy="55" r="8" fill="#F0F0F0" />
      <circle cx="65" cy="55" r="8" fill="#F0F0F0" />
      <circle cx="42" cy="75" r="8" fill="#F0F0F0" />
      <circle cx="58" cy="75" r="8" fill="#F0F0F0" />
      <!-- Orelhas grandes -->
      <path d="M25 5 L40 45" stroke="#F8F8F8" stroke-width="10" />
      <path d="M75 5 L60 45" stroke="#F8F8F8" stroke-width="10" />
      <path d="M25 5 L40 45" stroke="#333" stroke-width="1" />
      <path d="M75 5 L60 45" stroke="#333" stroke-width="1" />
      <!-- Interior das orelhas -->
      <path d="M28 10 L38 40" stroke="#FFCDD2" stroke-width="6" />
      <path d="M72 10 L62 40" stroke="#FFCDD2" stroke-width="6" />
      <!-- Olhos com detalhes -->
      <circle cx="35" cy="45" r="6" fill="white" stroke="#333" stroke-width="0.5" />
      <circle cx="65" cy="45" r="6" fill="white" stroke="#333" stroke-width="0.5" />
      <circle cx="35" cy="45" r="3.5" fill="#333" />
      <circle cx="65" cy="45" r="3.5" fill="#333" />
      <circle cx="33" cy="43" r="1.5" fill="white" />
      <circle cx="63" cy="43" r="1.5" fill="white" />
      <!-- Nariz -->
      <ellipse cx="50" cy="55" rx="3" ry="2" fill="#FF6B6B" />
      <!-- Bigodes -->
      <path d="M30 55 L45 53" stroke="#333" stroke-width="0.8" />
      <path d="M30 57 L45 55" stroke="#333" stroke-width="0.8" />
      <path d="M70 55 L55 53" stroke="#333" stroke-width="0.8" />
      <path d="M70 57 L55 55" stroke="#333" stroke-width="0.8" />
      <!-- Boca -->
      <path d="M47 60 Q50 58 53 60" stroke="#333" stroke-width="1" fill="none" />
      <!-- Bochechas -->
      <circle cx="37" cy="55" r="3" fill="#FFD8D8" opacity="0.6" />
      <circle cx="63" cy="55" r="3" fill="#FFD8D8" opacity="0.6" />
    </svg>`
  }
];
