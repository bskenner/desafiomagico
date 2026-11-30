export const clothingItems = [
  {
    id: "no_hat",
    name: "Sem Chapéu",
    description: "Nenhum acessório de cabeça. Mostra seu verdadeiro cabelo mágico.",
    price: 0,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Este SVG é vazio de propósito, não renderiza acessório -->
    </svg>`
  },
  {
    id: "wizard_hat",
    name: "Chapéu de Mago",
    description: "Um chapéu clássico de mago com uma estrela brilhante que ajuda a concentrar seu poder mágico.",
    price: 50,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Base do chapéu -->
      <path d="M50 5 L25 45 L75 45 Z" fill="#5D4037" />
      <!-- Sombra e volume -->
      <path d="M50 5 L38 25 L50 45 L62 25 Z" fill="#3E2723" opacity="0.3" />
      <!-- Borda do chapéu -->
      <path d="M20 45 L80 45 L75 50 L25 50 Z" fill="#5D4037" />
      <!-- Detalhes dourados na borda -->
      <path d="M25 45 L30 45 L30 50 L25 50 Z" fill="#FFC107" />
      <path d="M45 45 L50 45 L50 50 L45 50 Z" fill="#FFC107" />
      <path d="M65 45 L70 45 L70 50 L65 50 Z" fill="#FFC107" />
      <!-- Estrela brilhante -->
      <path d="M50 15 L53 22 L60 22 L55 28 L57 35 L50 31 L43 35 L45 28 L40 22 L47 22 Z" fill="#FFEB3B" />
      <!-- Brilho central da estrela -->
      <circle cx="50" cy="25" r="3" fill="#FFFFFF" />
      <!-- Tecido ondulado -->
      <path d="M30 38 Q40 42 50 38 Q60 42 70 38" stroke="#8D6E63" stroke-width="1.5" fill="none" />
    </svg>`
  },
  {
    id: "witch_hat",
    name: "Chapéu de Bruxa",
    description: "Um chapéu pontudo escuro com um cristal mágico que aumenta sua afinidade com feitiços elementais.",
    price: 75,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Base pontuda do chapéu -->
      <path d="M25 45 L75 45 L50 5 Z" fill="#263238" />
      <!-- Sombra para dar volume -->
      <path d="M50 5 L40 25 L50 45 L60 25 Z" fill="#000000" opacity="0.25" />
      <!-- Curvatura do chapéu -->
      <path d="M35 25 Q50 35 65 25" stroke="#455A64" stroke-width="1.5" fill="none" />
      <!-- Aba larga do chapéu -->
      <path d="M15 45 L85 45 L80 52 L20 52 Z" fill="#37474F" />
      <!-- Fita decorativa -->
      <path d="M25 45 L75 45" stroke="#6A1B9A" stroke-width="3" />
      <!-- Cristal mágico brilhante -->
      <circle cx="50" cy="25" r="4" fill="#9C27B0" />
      <circle cx="50" cy="25" r="2" fill="#E040FB" />
      <!-- Brilho do cristal -->
      <path d="M46 21 L54 29 M46 29 L54 21" stroke="#FFFFFF" stroke-width="0.8" />
      <!-- Efeito mágico ao redor do cristal -->
      <circle cx="50" cy="25" r="7" stroke="#BA68C8" stroke-width="0.5" fill="none" stroke-dasharray="2,2" />
      <!-- Detalhes da aba do chapéu -->
      <path d="M25 48 Q50 50 75 48" stroke="#546E7A" stroke-width="1" fill="none" />
    </svg>`
  },
  {
    id: "wizard_robe",
    name: "Túnica de Mago",
    description: "Uma túnica marrom tradicional com bolsos escondidos para guardar ingredientes mágicos.",
    price: 100,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Base da túnica -->
      <path d="M35 40 L30 75 L50 65 L70 75 L65 40 Z" fill="#5D4037" />
      
      <!-- Sombras para dar volume -->
      <path d="M40 50 L35 75 L50 65 L50 40 Z" fill="#4E342E" opacity="0.3" />
      <path d="M60 50 L65 75 L50 65 L50 40 Z" fill="#4E342E" opacity="0.3" />
      
      <!-- Gola da túnica -->
      <path d="M35 40 L50 45 L65 40" stroke="#8D6E63" stroke-width="3" fill="none" />
      
      <!-- Bolsos frontais -->
      <path d="M40 55 L45 55 L45 62 L40 62 Z" fill="#8D6E63" />
      <path d="M60 55 L55 55 L55 62 L60 62 Z" fill="#8D6E63" />
      
      <!-- Fecho central -->
      <path d="M50 45 L50 65" stroke="#8D6E63" stroke-width="1" />
      
      <!-- Botões decorativos -->
      <circle cx="50" cy="50" r="2" fill="#FFEB3B" />
      <circle cx="50" cy="55" r="2" fill="#FFEB3B" />
      <circle cx="50" cy="60" r="2" fill="#FFEB3B" />
      
      <!-- Padrão mágico discreto -->
      <path d="M37 48 L43 48" stroke="#8D6E63" stroke-width="0.8" />
      <path d="M57 48 L63 48" stroke="#8D6E63" stroke-width="0.8" />
      
      <!-- Dobras do tecido -->
      <path d="M35 70 Q43 65 50 70 Q57 65 65 70" stroke="#3E2723" stroke-width="0.8" fill="none" />
    </svg>`
  },
  {
    id: "magic_cape",
    name: "Capa Mágica",
    description: "Uma elegante capa azul com estrelas mágicas que brilham no escuro e permitem um leve planar.",
    price: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Base da capa -->
      <path d="M30 40 L32 75 L50 62 L68 75 L70 40 Z" fill="#1A237E" />
      
      <!-- Brilho e volume interior -->
      <path d="M35 45 L37 70 L50 60 L63 70 L65 45 Z" fill="#303F9F" opacity="0.7" />
      
      <!-- Gola da capa -->
      <path d="M30 40 C 40 35, 60 35, 70 40" stroke="#3949AB" stroke-width="3" fill="none" />
      
      <!-- Textura de dobras -->
      <path d="M35 55 Q 50 52 65 55" stroke="#7986CB" stroke-width="0.8" fill="none" />
      <path d="M35 65 Q 50 62 65 65" stroke="#7986CB" stroke-width="0.8" fill="none" />
      
      <!-- Constelação de estrelas -->
      <circle cx="40" cy="50" r="1.5" fill="#FFEB3B" />
      <circle cx="60" cy="50" r="1.5" fill="#FFEB3B" />
      <circle cx="45" cy="60" r="1" fill="#FFEB3B" />
      <circle cx="55" cy="60" r="1" fill="#FFEB3B" />
      <circle cx="50" cy="55" r="1.2" fill="#FFEB3B" />
      
      <!-- Brilhos nas estrelas -->
      <circle cx="40" cy="50" r="3" fill="#FFEB3B" opacity="0.2" />
      <circle cx="60" cy="50" r="3" fill="#FFEB3B" opacity="0.2" />
      
      <!-- Conexões de constelação -->
      <path d="M40 50 L45 60 L50 55 L55 60 L60 50" stroke="#FFEB3B" stroke-width="0.5" opacity="0.7" stroke-dasharray="1,1" />
      
      <!-- Fechos dourados -->
      <path d="M50 40 L50 45" stroke="#FFC107" stroke-width="1.5" />
      <circle cx="50" cy="45" r="1.5" fill="#FFC107" />
    </svg>`
  },
  {
    id: "magic_scarf",
    name: "Cachecol Mágico",
    description: "Um cachecol rosa vibrante que se ajusta conforme o clima e protege contra feitiços fracos.",
    price: 60,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Base do cachecol com efeito flutuante -->
      <path d="M30 50 C 35 47, 45 45, 50 48 C 55 51, 65 48, 70 50 C 75 52, 80 54, 85 53" 
        stroke="#E91E63" stroke-width="6" fill="none" />
        
      <!-- Dobras e textura do tecido -->
      <path d="M33 47 C 38 44, 48 42, 53 45 C 58 48, 68 45, 73 47" 
        stroke="#F06292" stroke-width="3" fill="none" opacity="0.6" />
        
      <!-- Padrão de ondas mágicas -->
      <path d="M35 53 C 40 52, 45 53, 50 52 C 55 51, 60 52, 65 53" 
        stroke="#F8BBD0" stroke-width="1" stroke-dasharray="2,2" fill="none" />
      
      <!-- Detalhes nas pontas -->
      <path d="M28 50 L32 50" stroke="#C2185B" stroke-width="6" />
      <path d="M84 53 L88 53" stroke="#C2185B" stroke-width="6" />
      
      <!-- Franjas da ponta -->
      <path d="M86 50 L88 55" stroke="#AD1457" stroke-width="1" />
      <path d="M88 50 L90 56" stroke="#AD1457" stroke-width="1" />
      <path d="M90 50 L92 54" stroke="#AD1457" stroke-width="1" />
      
      <!-- Gema mágica com brilho -->
      <circle cx="75" cy="53" r="3" fill="#FFC107" />
      <circle cx="75" cy="53" r="5" fill="#FFC107" opacity="0.3" />
      <circle cx="75" cy="53" r="1.5" fill="#FFFFFF" opacity="0.8" />
      
      <!-- Efeito mágico sutil -->
      <path d="M60 48 C 65 47, 70 48, 75 47 C 80 46, 85 47, 90 48" 
        stroke="#FFEB3B" stroke-width="0.5" stroke-dasharray="1,2" fill="none" opacity="0.6" />
    </svg>`
  },
  {
    id: "harry_glasses",
    name: "Óculos Redondos",
    description: "Óculos redondos que melhoram sua percepção mágica e capacidade de enxergar criaturas invisíveis.",
    price: 80,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Aros esquerdo e direito com brilho -->
      <circle cx="35" cy="45" r="12" fill="none" stroke="#333333" stroke-width="2.5" />
      <circle cx="65" cy="45" r="12" fill="none" stroke="#333333" stroke-width="2.5" />
      
      <!-- Lentes com efeito de transparência -->
      <circle cx="35" cy="45" r="10" fill="#B3E5FC" opacity="0.2" stroke="#000000" stroke-width="0.8" />
      <circle cx="65" cy="45" r="10" fill="#B3E5FC" opacity="0.2" stroke="#000000" stroke-width="0.8" />
      
      <!-- Ponte nasal melhorada -->
      <path d="M47 45 L53 45" stroke="#000000" stroke-width="2.5" />
      
      <!-- Hastes dos óculos -->
      <path d="M23 45 L17 42" stroke="#000000" stroke-width="2" />
      <path d="M77 45 L83 42" stroke="#000000" stroke-width="2" />
      
      <!-- Refração mágica nas lentes -->
      <path d="M30 40 L40 50" stroke="#29B6F6" stroke-width="0.5" opacity="0.6" />
      <path d="M40 40 L30 50" stroke="#29B6F6" stroke-width="0.5" opacity="0.6" />
      <path d="M60 40 L70 50" stroke="#29B6F6" stroke-width="0.5" opacity="0.6" />
      <path d="M70 40 L60 50" stroke="#29B6F6" stroke-width="0.5" opacity="0.6" />
      
      <!-- Brilho especial -->
      <circle cx="32" cy="42" r="2" fill="white" opacity="0.8" />
      <circle cx="62" cy="42" r="2" fill="white" opacity="0.8" />
      
      <!-- Efeito mágico sutil -->
      <circle cx="35" cy="45" r="14" stroke="#9C27B0" stroke-width="0.5" opacity="0.3" fill="none" stroke-dasharray="2,3" />
      <circle cx="65" cy="45" r="14" stroke="#9C27B0" stroke-width="0.5" opacity="0.3" fill="none" stroke-dasharray="2,3" />
    </svg>`
  },
  {
    id: "royal_crown",
    name: "Coroa de Cristal",
    description: "Uma coroa majestosa feita de cristais mágicos que aumenta seu poder e prestígio entre os magos.",
    price: 250,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Base externa da coroa -->
      <path d="M25 45 L35 25 L50 15 L65 25 L75 45 L70 50 L30 50 Z" fill="#5C6BC0" />
      
      <!-- Base interna da coroa -->
      <path d="M30 45 L38 28 L50 20 L62 28 L70 45 L65 48 L35 48 Z" fill="#7986CB" />
      
      <!-- Detalhes ornamentados na borda -->
      <path d="M30 50 L30 53 L35 56 L40 53 L45 56 L50 53 L55 56 L60 53 L65 56 L70 53 L70 50" 
        fill="#3949AB" />
      
      <!-- Cristal central principal -->
      <circle cx="50" cy="25" r="6" fill="#9575CD" />
      <circle cx="50" cy="25" r="4" fill="#E040FB" />
      <circle cx="48" cy="23" r="1.5" fill="white" opacity="0.8" />
      
      <!-- Raios de luz do cristal central -->
      <path d="M50 19 L50 15" stroke="#E040FB" stroke-width="1" />
      <path d="M50 31 L50 35" stroke="#E040FB" stroke-width="1" />
      <path d="M44 25 L40 25" stroke="#E040FB" stroke-width="1" />
      <path d="M56 25 L60 25" stroke="#E040FB" stroke-width="1" />
      <path d="M45 20 L42 17" stroke="#E040FB" stroke-width="1" />
      <path d="M55 20 L58 17" stroke="#E040FB" stroke-width="1" />
      <path d="M45 30 L42 33" stroke="#E040FB" stroke-width="1" />
      <path d="M55 30 L58 33" stroke="#E040FB" stroke-width="1" />
      
      <!-- Cristais laterais -->
      <circle cx="38" cy="33" r="4" fill="#9575CD" />
      <circle cx="38" cy="33" r="3" fill="#64B5F6" />
      <circle cx="37" cy="32" r="1" fill="white" opacity="0.7" />
      
      <circle cx="62" cy="33" r="4" fill="#9575CD" />
      <circle cx="62" cy="33" r="3" fill="#64B5F6" />
      <circle cx="61" cy="32" r="1" fill="white" opacity="0.7" />
      
      <!-- Cristais menores -->
      <circle cx="28" cy="48" r="2" fill="#E1BEE7" />
      <circle cx="72" cy="48" r="2" fill="#E1BEE7" />
      
      <!-- Efeito mágico ao redor -->
      <circle cx="50" cy="32" r="20" stroke="#B39DDB" stroke-width="0.5" fill="none" opacity="0.5" stroke-dasharray="2,3" />
    </svg>`
  },
  {
    id: "elemental_cloak",
    name: "Manto Elemental",
    description: "Um manto raro que muda de cor conforme o elemento do feitiço lançado, amplificando seu poder.",
    price: 300,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <!-- Base do manto com gradiente -->
      <defs>
        <linearGradient id="elementalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#6A1B9A"/>
          <stop offset="50%" style="stop-color:#7B1FA2"/>
          <stop offset="100%" style="stop-color:#9C27B0"/>
        </linearGradient>
      </defs>
      
      <!-- Forma principal do manto -->
      <path d="M30 40 L25 75 L50 65 L75 75 L70 40 Z" fill="url(#elementalGradient)" />
      
      <!-- Textura e padrões brilhantes -->
      <path d="M35 45 L32 70 L50 62 L68 70 L65 45 Z" stroke="#B39DDB" stroke-width="0.5" fill="none" />
      <path d="M40 50 L38 65 L50 60 L62 65 L60 50 Z" stroke="#B39DDB" stroke-width="0.5" fill="none" />
      
      <!-- Gola do manto -->
      <path d="M30 40 C 40 35, 60 35, 70 40" stroke="#4A148C" stroke-width="3" fill="none" />
      
      <!-- Padrões mágicos elemental: Fogo -->
      <circle cx="35" cy="55" r="5" fill="#FF5722" opacity="0.7" />
      <circle cx="35" cy="55" r="3" fill="#FF9800" />
      <path d="M32 52 L31 49 M35 51 L35 47 M38 52 L39 49" stroke="#FFEB3B" stroke-width="0.8" />
      
      <!-- Padrões mágicos elemental: Terra -->
      <circle cx="50" cy="45" r="5" fill="#4CAF50" opacity="0.7" />
      <circle cx="50" cy="45" r="3" fill="#8BC34A" />
      <path d="M47 45 L44 45 M50 42 L50 39 M53 45 L56 45" stroke="#CDDC39" stroke-width="0.8" />
      
      <!-- Padrões mágicos elemental: Água -->
      <circle cx="65" cy="55" r="5" fill="#0288D1" opacity="0.7" />
      <circle cx="65" cy="55" r="3" fill="#03A9F4" />
      <path d="M62 52 L61 49 M65 51 L65 47 M68 52 L69 49" stroke="#81D4FA" stroke-width="0.8" />
      
      <!-- Círculos decorativos -->
      <circle cx="35" cy="65" r="2" fill="#FFE0B2" opacity="0.5" />
      <circle cx="50" cy="70" r="2" fill="#C8E6C9" opacity="0.5" />
      <circle cx="65" cy="65" r="2" fill="#B3E5FC" opacity="0.5" />
      
      <!-- Efeitos sutis de brilho -->
      <path d="M30 55 Q 50 50 70 55" stroke="#E1BEE7" stroke-width="0.8" fill="none" opacity="0.6" />
      <path d="M30 65 Q 50 62 70 65" stroke="#CE93D8" stroke-width="0.8" fill="none" opacity="0.6" />
    </svg>`
  }
];
