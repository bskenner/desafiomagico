// SVG effect icons for each spell
export const spellEffectSvgs: Record<string, string> = {
  light: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="30" fill="#FFEB3B" opacity="0.7">
      <animate attributeName="r" values="30;40;30" dur="2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.7;0.9;0.7" dur="2s" repeatCount="indefinite" />
    </circle>
    <g>
      <path d="M50 0 L50 20 M50 80 L50 100 M0 50 L20 50 M80 50 L100 50" stroke="#FFEB3B" stroke-width="3">
        <animate attributeName="stroke-width" values="3;5;3" dur="1s" repeatCount="indefinite" />
      </path>
      <path d="M20 20 L30 30 M70 30 L80 20 M20 80 L30 70 M70 70 L80 80" stroke="#FFEB3B" stroke-width="3">
        <animate attributeName="stroke-width" values="3;5;3" dur="1.5s" repeatCount="indefinite" />
      </path>
    </g>
  </svg>`,
  
  water: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <!-- Gradientes para água -->
    <defs>
      <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#64B5F6" />
        <stop offset="50%" stop-color="#2196F3" />
        <stop offset="100%" stop-color="#0D47A1" />
      </linearGradient>
      
      <radialGradient id="waterDropGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="0%" stop-color="#E1F5FE" />
        <stop offset="70%" stop-color="#4FC3F7" />
        <stop offset="100%" stop-color="#0288D1" />
      </radialGradient>
      
      <filter id="waterBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
      </filter>
    </defs>
    
    <!-- Fundo de água circular -->
    <circle cx="50" cy="50" r="40" fill="url(#waterGradient)" opacity="0.3" filter="url(#waterBlur)">
      <animate attributeName="r" values="40;42;40;38;40" dur="3s" repeatCount="indefinite" />
    </circle>
    
    <!-- Forma principal da água -->
    <path d="M25,60 C30,40 50,30 75,60 C60,85 40,85 25,60 Z" fill="url(#waterGradient)" opacity="0.7">
      <animate attributeName="d" values="M25,60 C30,40 50,30 75,60 C60,85 40,85 25,60 Z;
                                        M30,60 C35,35 55,35 70,60 C55,80 45,80 30,60 Z;
                                        M25,60 C30,40 50,30 75,60 C60,85 40,85 25,60 Z" 
              dur="3s" repeatCount="indefinite" />
    </path>
    
    <!-- Gotas d'água -->
    <g opacity="0.9">
      <!-- Gota central -->
      <circle cx="50" cy="45" r="8" fill="url(#waterDropGradient)">
        <animate attributeName="cy" values="45;40;45;50;45" dur="2s" repeatCount="indefinite" />
        <animate attributeName="r" values="8;9;8;7;8" dur="2s" repeatCount="indefinite" />
      </circle>
      
      <!-- Gota esquerda -->
      <circle cx="35" cy="55" r="6" fill="url(#waterDropGradient)" opacity="0.8">
        <animate attributeName="cy" values="55;50;55;60;55" dur="1.7s" repeatCount="indefinite" />
        <animate attributeName="cx" values="35;33;35;37;35" dur="1.7s" repeatCount="indefinite" />
      </circle>
      
      <!-- Gota direita -->
      <circle cx="65" cy="55" r="6" fill="url(#waterDropGradient)" opacity="0.8">
        <animate attributeName="cy" values="55;50;55;60;55" dur="2.3s" repeatCount="indefinite" />
        <animate attributeName="cx" values="65;67;65;63;65" dur="2.3s" repeatCount="indefinite" />
      </circle>
    </g>
    
    <!-- Reflexos de luz -->
    <circle cx="45" cy="40" r="2" fill="white" opacity="0.7">
      <animate attributeName="opacity" values="0.7;0.9;0.7" dur="1.5s" repeatCount="indefinite" />
    </circle>
    
    <circle cx="55" cy="38" r="1.5" fill="white" opacity="0.7">
      <animate attributeName="opacity" values="0.7;0.9;0.7" dur="1.2s" repeatCount="indefinite" />
    </circle>
    
    <circle cx="32" cy="52" r="1.5" fill="white" opacity="0.6">
      <animate attributeName="opacity" values="0.6;0.8;0.6" dur="1.3s" repeatCount="indefinite" />
    </circle>
    
    <circle cx="68" cy="52" r="1.5" fill="white" opacity="0.6">
      <animate attributeName="opacity" values="0.6;0.8;0.6" dur="1.4s" repeatCount="indefinite" />
    </circle>
    
    <!-- Ondas na superfície da água -->
    <path d="M30,65 Q40,60 50,65 Q60,70 70,65" stroke="#81D4FA" stroke-width="1" fill="none" opacity="0.5">
      <animate attributeName="d" values="M30,65 Q40,60 50,65 Q60,70 70,65;
                                       M30,65 Q40,68 50,63 Q60,58 70,65;
                                       M30,65 Q40,60 50,65 Q60,70 70,65" 
              dur="2s" repeatCount="indefinite" />
    </path>
    
    <path d="M35,70 Q45,65 55,70 Q65,75 75,70" stroke="#81D4FA" stroke-width="1" fill="none" opacity="0.4">
      <animate attributeName="d" values="M35,70 Q45,65 55,70 Q65,75 75,70;
                                       M35,70 Q45,73 55,68 Q65,63 75,70;
                                       M35,70 Q45,65 55,70 Q65,75 75,70" 
              dur="1.8s" repeatCount="indefinite" />
    </path>
  </svg>`,
  
  fire: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <!-- Gradiente de fogo -->
    <defs>
      <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="0%" stop-color="#FFEB3B" />
        <stop offset="40%" stop-color="#FF9800" />
        <stop offset="90%" stop-color="#FF5722" />
        <stop offset="100%" stop-color="#F44336" />
      </radialGradient>
      
      <radialGradient id="fireCore" cx="50%" cy="40%" r="40%" fx="50%" fy="40%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="30%" stop-color="#FFEB3B" />
        <stop offset="100%" stop-color="#FF9800" />
      </radialGradient>
      
      <filter id="blurFilter" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
      </filter>
    </defs>
    
    <!-- Brilho ao redor do fogo -->
    <circle cx="50" cy="50" r="40" fill="#FF5722" opacity="0.2" filter="url(#blurFilter)">
      <animate attributeName="r" values="40;45;40" dur="2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.2;0.3;0.2" dur="2s" repeatCount="indefinite" />
    </circle>
    
    <!-- Chamas externas -->
    <path d="M25,80 C 30,45 50,55 50,25 C 50,55 70,45 75,80 C 65,75 35,75 25,80 Z" fill="url(#fireGlow)">
      <animate attributeName="d" values="M25,80 C 30,45 50,55 50,25 C 50,55 70,45 75,80 C 65,75 35,75 25,80 Z;
                                         M27,80 C 35,40 50,50 50,20 C 50,50 65,40 73,80 C 60,72 40,72 27,80 Z;
                                         M25,80 C 30,45 50,55 50,25 C 50,55 70,45 75,80 C 65,75 35,75 25,80 Z" 
                dur="1.2s" repeatCount="indefinite" />
    </path>
    
    <!-- Chamas internas -->
    <path d="M35,80 C 40,55 50,60 50,35 C 50,60 60,55 65,80 C 55,75 45,75 35,80 Z" fill="url(#fireCore)">
      <animate attributeName="d" values="M35,80 C 40,55 50,60 50,35 C 50,60 60,55 65,80 C 55,75 45,75 35,80 Z;
                                         M38,80 C 45,50 50,55 50,30 C 50,55 55,50 62,80 C 52,72 48,72 38,80 Z;
                                         M35,80 C 40,55 50,60 50,35 C 50,60 60,55 65,80 C 55,75 45,75 35,80 Z"
                dur="0.8s" repeatCount="indefinite" />
    </path>
    
    <!-- Partículas (faíscas) -->
    <g>
      <circle cx="45" cy="25" r="1.5" fill="#FFFFFF">
        <animate attributeName="cy" values="25;15;5" dur="1s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.8;0" dur="1s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="50" cy="30" r="1" fill="#FFFFFF">
        <animate attributeName="cy" values="30;20;10" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.8;0" dur="1.5s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="55" cy="25" r="1.5" fill="#FFFFFF">
        <animate attributeName="cy" values="25;15;5" dur="0.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.8;0" dur="0.8s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="40" cy="35" r="1" fill="#FFFFFF">
        <animate attributeName="cy" values="35;25;15" dur="1.2s" repeatCount="indefinite" />
        <animate attributeName="cx" values="40;38;35" dur="1.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.8;0" dur="1.2s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="60" cy="35" r="1" fill="#FFFFFF">
        <animate attributeName="cy" values="35;25;15" dur="1.3s" repeatCount="indefinite" />
        <animate attributeName="cx" values="60;62;65" dur="1.3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.8;0" dur="1.3s" repeatCount="indefinite" />
      </circle>
    </g>
    
    <!-- Ondulação do calor na base -->
    <path d="M30,80 Q40,75 50,80 Q60,75 70,80" fill="none" stroke="#F44336" stroke-width="0.5" opacity="0.5">
      <animate attributeName="d" values="M30,80 Q40,75 50,80 Q60,75 70,80;
                                         M30,80 Q40,77 50,78 Q60,77 70,80;
                                         M30,80 Q40,75 50,80 Q60,75 70,80"
                dur="1s" repeatCount="indefinite" />
    </path>
  </svg>`,

  wind: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,30 C30,30 30,30 50,30 S70,30 90,30" stroke="#20B2AA" stroke-width="5" fill="none">
      <animate attributeName="d" values="M10,30 C30,30 30,30 50,30 S70,30 90,30;M10,30 C30,35 30,25 50,30 S70,35 90,30;M10,30 C30,30 30,30 50,30 S70,30 90,30" dur="2s" repeatCount="indefinite" />
    </path>
    <path d="M10,50 C30,50 30,50 50,50 S70,50 90,50" stroke="#20B2AA" stroke-width="5" fill="none">
      <animate attributeName="d" values="M10,50 C30,50 30,50 50,50 S70,50 90,50;M10,50 C30,45 30,55 50,50 S70,45 90,50;M10,50 C30,50 30,50 50,50 S70,50 90,50" dur="2s" repeatCount="indefinite" />
    </path>
    <path d="M10,70 C30,70 30,70 50,70 S70,70 90,70" stroke="#20B2AA" stroke-width="5" fill="none">
      <animate attributeName="d" values="M10,70 C30,70 30,70 50,70 S70,70 90,70;M10,70 C30,75 30,65 50,70 S70,75 90,70;M10,70 C30,70 30,70 50,70 S70,70 90,70" dur="2s" repeatCount="indefinite" />
    </path>
  </svg>`,

  growth: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50,80 L50,60" stroke="#8BC34A" stroke-width="5">
      <animate attributeName="stroke-width" values="5;7;5" dur="1s" repeatCount="indefinite" />
    </path>
    <circle cx="50" cy="40" r="20" fill="#8BC34A">
      <animate attributeName="r" values="20;25;20" dur="2s" repeatCount="indefinite" />
    </circle>
    <path d="M40,30 L30,15 M50,25 L50,5 M60,30 L70,15" stroke="#8BC34A" stroke-width="3">
      <animate attributeName="stroke-width" values="3;4;3" dur="1.5s" repeatCount="indefinite" />
    </path>
  </svg>`,

  shield: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <!-- Gradientes e filtros para o escudo mágico -->
    <defs>
      <linearGradient id="shieldGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7E57C2" />
        <stop offset="50%" stop-color="#5E35B1" />
        <stop offset="100%" stop-color="#4527A0" />
      </linearGradient>
      
      <linearGradient id="shieldGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#9575CD" />
        <stop offset="50%" stop-color="#7E57C2" />
        <stop offset="100%" stop-color="#5E35B1" />
      </linearGradient>
      
      <linearGradient id="shieldGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B39DDB" />
        <stop offset="50%" stop-color="#9575CD" />
        <stop offset="100%" stop-color="#7E57C2" />
      </linearGradient>
      
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
      
      <filter id="innerShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
        <feOffset in="blur" dx="0" dy="3" result="offsetBlur" />
        <feComposite in="SourceGraphic" in2="offsetBlur" operator="over" />
      </filter>
    </defs>
    
    <!-- Aura externa do escudo -->
    <path d="M50,5 L95,30 L95,65 L50,95 L5,65 L5,30 Z" fill="#673AB7" opacity="0.2" filter="url(#glow)">
      <animate attributeName="opacity" values="0.2;0.3;0.2" dur="2s" repeatCount="indefinite" />
    </path>
    
    <!-- Camada externa do escudo -->
    <path d="M50,10 L90,30 L90,60 L50,90 L10,60 L10,30 Z" fill="url(#shieldGradient1)" opacity="0.9">
      <animate attributeName="opacity" values="0.9;0.8;0.9" dur="1.5s" repeatCount="indefinite" />
    </path>
    
    <!-- Borda decorativa do escudo -->
    <path d="M50,12 L88,31 L88,59 L50,87 L12,59 L12,31 Z" fill="none" stroke="#B39DDB" stroke-width="1" opacity="0.8">
      <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
    </path>
    
    <!-- Camada média do escudo -->
    <path d="M50,20 L80,35 L80,55 L50,80 L20,55 L20,35 Z" fill="url(#shieldGradient2)" opacity="0.9" filter="url(#innerShadow)">
      <animate attributeName="opacity" values="0.9;1;0.9" dur="1s" repeatCount="indefinite" />
    </path>
    
    <!-- Camada interna do escudo -->
    <path d="M50,30 L70,40 L70,50 L50,70 L30,50 L30,40 Z" fill="url(#shieldGradient3)" opacity="0.9">
      <animate attributeName="opacity" values="0.9;1;0.9" dur="0.8s" repeatCount="indefinite" />
    </path>
    
    <!-- Símbolo no centro do escudo -->
    <g transform="translate(50, 50)" opacity="0.95">
      <circle cx="0" cy="0" r="10" fill="#D1C4E9" />
      <path d="M0,-5 L5,5 L-5,5 Z" fill="#512DA8" />
    </g>
    
    <!-- Efeitos de energia/partículas -->
    <g opacity="0.7">
      <!-- Energia circulando o escudo -->
      <path d="M50,10 Q70,20 90,30 Q70,40 50,30 Q30,40 10,30 Q30,20 50,10" fill="none" stroke="#D1C4E9" stroke-width="1.5" stroke-dasharray="3,3">
        <animate attributeName="stroke-dashoffset" values="0;6;0" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;0.9;0.7" dur="2s" repeatCount="indefinite" />
      </path>
      
      <path d="M50,90 Q70,80 90,60 Q70,70 50,80 Q30,70 10,60 Q30,80 50,90" fill="none" stroke="#D1C4E9" stroke-width="1.5" stroke-dasharray="3,3">
        <animate attributeName="stroke-dashoffset" values="0;6;0" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;0.9;0.7" dur="2s" repeatCount="indefinite" />
      </path>
    </g>
    
    <!-- Pontos de luz no escudo -->
    <circle cx="50" cy="20" r="1.5" fill="white" opacity="0.8">
      <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
    </circle>
    
    <circle cx="80" cy="40" r="1.5" fill="white" opacity="0.8">
      <animate attributeName="opacity" values="0.8;1;0.8" dur="1.2s" repeatCount="indefinite" />
    </circle>
    
    <circle cx="50" cy="75" r="1.5" fill="white" opacity="0.8">
      <animate attributeName="opacity" values="0.8;1;0.8" dur="0.9s" repeatCount="indefinite" />
    </circle>
    
    <circle cx="20" cy="40" r="1.5" fill="white" opacity="0.8">
      <animate attributeName="opacity" values="0.8;1;0.8" dur="1.3s" repeatCount="indefinite" />
    </circle>
  </svg>`,

  heal: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="30" fill="#FF69B4" opacity="0.5">
      <animate attributeName="r" values="30;40;30" dur="1.5s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.5;0.7;0.5" dur="1.5s" repeatCount="indefinite" />
    </circle>
    <path d="M50,30 L50,70 M30,50 L70,50" stroke="white" stroke-width="8" opacity="0.8">
      <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
    </path>
  </svg>`,

  transform: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M20,20 L80,20 L80,80 L20,80 Z" fill="#9370DB" opacity="0.5">
      <animate attributeName="d" values="M20,20 L80,20 L80,80 L20,80 Z;M50,20 L80,50 L50,80 L20,50 Z;M20,20 L80,20 L80,80 L20,80 Z" dur="2s" repeatCount="indefinite" />
    </path>
    <path d="M30,30 L70,30 L70,70 L30,70 Z" fill="#9370DB" opacity="0.8">
      <animate attributeName="d" values="M30,30 L70,30 L70,70 L30,70 Z;M50,30 L70,50 L50,70 L30,50 Z;M30,30 L70,30 L70,70 L30,70 Z" dur="2s" repeatCount="indefinite" />
    </path>
    <circle cx="50" cy="50" r="5" fill="white" opacity="0.9">
      <animate attributeName="r" values="5;10;5" dur="1s" repeatCount="indefinite" />
    </circle>
  </svg>`,

  levitate: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="40" r="20" fill="#00FFFF" opacity="0.7">
      <animate attributeName="cy" values="40;35;40" dur="1.5s" repeatCount="indefinite" />
    </circle>
    <path d="M30,70 Q50,60 70,70" stroke="#00FFFF" stroke-width="3" fill="none">
      <animate attributeName="d" values="M30,70 Q50,60 70,70;M30,70 Q50,55 70,70;M30,70 Q50,60 70,70" dur="1.5s" repeatCount="indefinite" />
    </path>
    <path d="M35,80 Q50,75 65,80" stroke="#00FFFF" stroke-width="2" fill="none">
      <animate attributeName="d" values="M35,80 Q50,75 65,80;M35,80 Q50,70 65,80;M35,80 Q50,75 65,80" dur="1.5s" repeatCount="indefinite" />
    </path>
  </svg>`,

  music: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="60" r="10" fill="#FFA500">
      <animate attributeName="r" values="10;12;10" dur="0.7s" repeatCount="indefinite" />
    </circle>
    <path d="M30,60 L30,30 L70,20 L70,50" stroke="#FFA500" stroke-width="3" fill="none" />
    <circle cx="70" cy="50" r="10" fill="#FFA500">
      <animate attributeName="r" values="10;12;10" dur="0.7s" repeatCount="indefinite" />
    </circle>
    <path d="M75,30 L85,25 M75,40 L85,35" stroke="#FFA500" stroke-width="2" opacity="0.7">
      <animate attributeName="opacity" values="0.7;1;0.7" dur="1s" repeatCount="indefinite" />
    </path>
  </svg>`,

  rainbow: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <!-- Gradientes para efeito arco-íris brilhante -->
    <defs>
      <linearGradient id="rainbowGlow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>
      
      <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
      </filter>
    </defs>
    
    <!-- Céu/Background com brilho -->
    <ellipse cx="50" cy="80" rx="80" ry="40" fill="url(#rainbowGlow)" opacity="0.3" filter="url(#blur)">
      <animate attributeName="opacity" values="0.3;0.5;0.3" dur="2s" repeatCount="indefinite" />
    </ellipse>
    
    <!-- Arco-íris principal - todas as 7 cores -->
    <path d="M5,80 Q50,10 95,80" stroke="#FF0000" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9">
      <animate attributeName="d" values="M5,80 Q50,10 95,80;M5,80 Q50,5 95,80;M5,80 Q50,10 95,80" dur="3s" repeatCount="indefinite" />
    </path>
    
    <path d="M15,80 Q50,20 85,80" stroke="#FF7F00" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9">
      <animate attributeName="d" values="M15,80 Q50,20 85,80;M15,80 Q50,15 85,80;M15,80 Q50,20 85,80" dur="3s" repeatCount="indefinite" />
    </path>
    
    <path d="M25,80 Q50,30 75,80" stroke="#FFFF00" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9">
      <animate attributeName="d" values="M25,80 Q50,30 75,80;M25,80 Q50,25 75,80;M25,80 Q50,30 75,80" dur="3s" repeatCount="indefinite" />
    </path>
    
    <path d="M35,80 Q50,40 65,80" stroke="#00FF00" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9">
      <animate attributeName="d" values="M35,80 Q50,40 65,80;M35,80 Q50,35 65,80;M35,80 Q50,40 65,80" dur="3s" repeatCount="indefinite" />
    </path>
    
    <path d="M40,80 Q50,45 60,80" stroke="#0000FF" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9">
      <animate attributeName="d" values="M40,80 Q50,45 60,80;M40,80 Q50,40 60,80;M40,80 Q50,45 60,80" dur="3s" repeatCount="indefinite" />
    </path>
    
    <path d="M45,80 Q50,50 55,80" stroke="#4B0082" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9">
      <animate attributeName="d" values="M45,80 Q50,50 55,80;M45,80 Q50,45 55,80;M45,80 Q50,50 55,80" dur="3s" repeatCount="indefinite" />
    </path>
    
    <path d="M48,80 Q50,53 52,80" stroke="#8B00FF" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.9">
      <animate attributeName="d" values="M48,80 Q50,53 52,80;M48,80 Q50,48 52,80;M48,80 Q50,53 52,80" dur="3s" repeatCount="indefinite" />
    </path>
    
    <!-- Nuvens nas extremidades -->
    <g fill="white" opacity="0.9">
      <ellipse cx="5" cy="80" rx="10" ry="5"/>
      <ellipse cx="95" cy="80" rx="10" ry="5"/>
    </g>
    
    <!-- Efeitos de brilho no arco-íris -->
    <g opacity="0.8" filter="url(#blur)">
      <path d="M15,80 Q50,20 85,80" stroke="white" stroke-width="2" fill="none" stroke-dasharray="2,3">
        <animate attributeName="stroke-dashoffset" values="0;10;0" dur="1s" repeatCount="indefinite" />
      </path>
      
      <path d="M35,80 Q50,40 65,80" stroke="white" stroke-width="2" fill="none" stroke-dasharray="2,3">
        <animate attributeName="stroke-dashoffset" values="0;10;0" dur="1.5s" repeatCount="indefinite" />
      </path>
    </g>
    
    <!-- Partículas mágicas -->
    <g>
      <circle cx="15" cy="50" r="1.5" fill="white">
        <animate attributeName="cy" values="50;45;50;55;50" dur="2s" repeatCount="indefinite" />
        <animate attributeName="cx" values="15;20;25;20;15" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.8;0.6;0.8;1" dur="2s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="85" cy="50" r="1.5" fill="white">
        <animate attributeName="cy" values="50;55;50;45;50" dur="2.2s" repeatCount="indefinite" />
        <animate attributeName="cx" values="85;80;75;80;85" dur="2.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.8;0.6;0.8;1" dur="2.2s" repeatCount="indefinite" />
      </circle>
      
      <circle cx="50" cy="25" r="2" fill="white">
        <animate attributeName="cy" values="25;20;25;30;25" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="r" values="2;1.5;2;2.5;2" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.7;1;0.7;1" dur="1.5s" repeatCount="indefinite" />
      </circle>
    </g>
  </svg>`,

  animal: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="30" fill="#4CAF50" opacity="0.3">
      <animate attributeName="r" values="30;35;30" dur="2s" repeatCount="indefinite" />
    </circle>
    <path d="M30,40 Q50,20 70,40" stroke="#4CAF50" stroke-width="2" fill="none" />
    <path d="M30,60 Q50,80 70,60" stroke="#4CAF50" stroke-width="2" fill="none" />
    <circle cx="40" cy="45" r="5" fill="#4CAF50" />
    <circle cx="60" cy="45" r="5" fill="#4CAF50" />
    <path d="M45,55 Q50,60 55,55" stroke="#4CAF50" stroke-width="2" fill="none" />
    <path d="M20,30 L35,45 M80,30 L65,45" stroke="#4CAF50" stroke-width="2" />
  </svg>`,

  bubble: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="15" fill="#1E90FF" opacity="0.7">
      <animate attributeName="cy" values="50;40;50" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="30" cy="60" r="10" fill="#1E90FF" opacity="0.5">
      <animate attributeName="cy" values="60;50;60" dur="1.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="70" cy="60" r="10" fill="#1E90FF" opacity="0.5">
      <animate attributeName="cy" values="60;45;60" dur="1.5s" repeatCount="indefinite" />
    </circle>
    <circle cx="40" cy="40" r="8" fill="#1E90FF" opacity="0.4">
      <animate attributeName="cy" values="40;35;40" dur="1.2s" repeatCount="indefinite" />
    </circle>
    <circle cx="60" cy="45" r="8" fill="#1E90FF" opacity="0.4">
      <animate attributeName="cy" values="45;35;45" dur="1.7s" repeatCount="indefinite" />
    </circle>
  </svg>`,

  star: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50,10 L58,35 L85,35 L65,50 L73,75 L50,60 L27,75 L35,50 L15,35 L42,35 Z" fill="#FFD700" opacity="0.8">
      <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
    </path>
    <circle cx="20" cy="20" r="2" fill="white">
      <animate attributeName="r" values="2;3;2" dur="0.5s" repeatCount="indefinite" />
    </circle>
    <circle cx="80" cy="20" r="2" fill="white">
      <animate attributeName="r" values="2;3;2" dur="0.7s" repeatCount="indefinite" />
    </circle>
    <circle cx="80" cy="80" r="2" fill="white">
      <animate attributeName="r" values="2;3;2" dur="0.6s" repeatCount="indefinite" />
    </circle>
    <circle cx="20" cy="80" r="2" fill="white">
      <animate attributeName="r" values="2;3;2" dur="0.8s" repeatCount="indefinite" />
    </circle>
  </svg>`,

  cake: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="25" y="50" width="50" height="30" fill="#FF69B4" />
    <rect x="20" y="45" width="60" height="5" fill="#FFB7D5" />
    <rect x="25" y="40" width="50" height="5" fill="#FF69B4" />
    <circle cx="30" cy="40" r="3" fill="#FF1493" />
    <circle cx="50" cy="40" r="3" fill="#FF1493" />
    <circle cx="70" cy="40" r="3" fill="#FF1493" />
    <path d="M40,35 C45,25 55,25 60,35" stroke="#FFC0CB" stroke-width="2" fill="none">
      <animate attributeName="d" values="M40,35 C45,25 55,25 60,35;M40,35 C45,20 55,20 60,35;M40,35 C45,25 55,25 60,35" dur="1.5s" repeatCount="indefinite" />
    </path>
  </svg>`,
};
