// SVG backgrounds for different locations
export const locationBackgrounds: Record<string, string> = {
  // Existing forest background
  forest: `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
    <!-- Céu com gradiente -->
    <defs>
      <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:#7ec0ee"/>
        <stop offset="100%" style="stop-color:#c4e3f3"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#skyGradient)"/>
    
    <!-- Sol brilhante com raios -->
    <circle cx="700" cy="100" r="50" fill="#ffd54f" />
    <circle cx="700" cy="100" r="40" fill="#ffeb3b" />
    <!-- Raios de sol -->
    <g stroke="#ffeb3b" stroke-width="3" opacity="0.7">
      <line x1="700" y1="30" x2="700" y2="10" />
      <line x1="700" y1="170" x2="700" y2="190" />
      <line x1="630" y1="100" x2="610" y2="100" />
      <line x1="770" y1="100" x2="790" y2="100" />
      <line x1="650" y1="50" x2="630" y2="30" />
      <line x1="750" y1="150" x2="770" y2="170" />
      <line x1="650" y1="150" x2="630" y2="170" />
      <line x1="750" y1="50" x2="770" y2="30" />
    </g>
    
    <!-- Nuvens fofinhas -->
    <g fill="#ffffff" opacity="0.9">
      <ellipse cx="150" cy="80" rx="50" ry="20" />
      <ellipse cx="170" cy="70" rx="30" ry="25" />
      <ellipse cx="200" cy="85" rx="35" ry="15" />
      <ellipse cx="130" cy="90" rx="25" ry="15" />
      
      <ellipse cx="450" cy="60" rx="60" ry="25" />
      <ellipse cx="470" cy="50" rx="35" ry="30" />
      <ellipse cx="490" cy="70" rx="45" ry="20" />
      <ellipse cx="420" cy="65" rx="30" ry="20" />
    </g>
    
    <!-- Montanhas distantes -->
    <path d="M0,250 L100,180 L200,240 L300,160 L400,220 L500,150 L600,200 L700,160 L800,190 L800,500 L0,500 Z" fill="#9fa8da" opacity="0.5"/>
    
    <!-- Colinas -->
    <path d="M0,500 Q200,450 400,500 Q600,550 800,500 L800,600 L0,600 Z" fill="#81b29a"/>
    
    <!-- Árvores de fundo -->
    <!-- Árvore 1 -->
    <g transform="translate(80, 420)">
      <rect x="-12" y="0" width="24" height="60" fill="#8d6e63"/>
      <path d="M0,-20 C-50,-60 -40,-120 0,-140 C40,-120 50,-60 0,-20" fill="#2e7d32"/>
      <path d="M0,-20 C-30,-50 -20,-90 0,-100 C20,-90 30,-50 0,-20" fill="#388e3c"/>
      <ellipse cx="-15" cy="-60" rx="10" ry="15" fill="#388e3c" opacity="0.8"/>
      <ellipse cx="15" cy="-60" rx="10" ry="15" fill="#388e3c" opacity="0.8"/>
      <ellipse cx="-25" cy="-90" rx="8" ry="10" fill="#388e3c" opacity="0.8"/>
      <ellipse cx="25" cy="-90" rx="8" ry="10" fill="#388e3c" opacity="0.8"/>
    </g>
    
    <!-- Árvore 2 -->
    <g transform="translate(200, 450)">
      <rect x="-14" y="0" width="28" height="70" fill="#795548"/>
      <ellipse cx="0" cy="-40" rx="50" ry="70" fill="#388e3c"/>
      <ellipse cx="20" cy="-60" rx="20" ry="30" fill="#43a047"/>
      <ellipse cx="-20" cy="-60" rx="20" ry="30" fill="#43a047"/>
      <ellipse cx="0" cy="-90" rx="25" ry="20" fill="#43a047"/>
    </g>
    
    <!-- Árvore 3 - Grande Carvalho -->
    <g transform="translate(350, 430)">
      <path d="M-16,0 C-20,-10 -12,-50 -12,-50 L12,-50 C12,-50 20,-10 16,0 Z" fill="#6d4c41"/>
      <ellipse cx="0" cy="-80" rx="65" ry="65" fill="#2e7d32"/>
      <ellipse cx="-40" cy="-50" rx="25" ry="35" fill="#388e3c"/>
      <ellipse cx="40" cy="-50" rx="25" ry="35" fill="#388e3c"/>
      <ellipse cx="-20" cy="-110" rx="20" ry="30" fill="#388e3c"/>
      <ellipse cx="20" cy="-110" rx="20" ry="30" fill="#388e3c"/>
      <ellipse cx="0" cy="-135" rx="15" ry="15" fill="#388e3c"/>
    </g>
    
    <!-- Árvore 4 -->
    <g transform="translate(500, 440)">
      <rect x="-10" y="0" width="20" height="60" fill="#6d4c41"/>
      <ellipse cx="0" cy="-70" rx="40" ry="95" fill="#43a047"/>
      <ellipse cx="-15" cy="-110" rx="12" ry="20" fill="#66bb6a" opacity="0.9"/>
      <ellipse cx="15" cy="-110" rx="12" ry="20" fill="#66bb6a" opacity="0.9"/>
      <ellipse cx="0" cy="-130" rx="12" ry="12" fill="#66bb6a" opacity="0.9"/>
    </g>
    
    <!-- Árvore 5 -->
    <g transform="translate(620, 410)">
      <path d="M-15,0 C-17,-10 -15,-60 -10,-70 C-5,-65 5,-65 10,-70 C15,-60 17,-10 15,0 Z" fill="#5d4037"/>
      <ellipse cx="0" cy="-70" rx="55" ry="80" fill="#2e7d32"/>
      <ellipse cx="-25" cy="-90" rx="20" ry="35" fill="#388e3c"/>
      <ellipse cx="25" cy="-90" rx="20" ry="35" fill="#388e3c"/>
      <ellipse cx="0" cy="-120" rx="25" ry="20" fill="#388e3c"/>
    </g>
    
    <!-- Arbustos e Flores -->
    <g transform="translate(150, 500)">
      <ellipse cx="0" cy="0" rx="30" ry="18" fill="#66bb6a"/>
      <ellipse cx="-10" cy="-5" rx="12" ry="8" fill="#4caf50"/>
      <ellipse cx="10" cy="-2" rx="10" ry="6" fill="#4caf50"/>
      <circle cx="-15" cy="-8" r="6" fill="#f48fb1"/>
      <circle cx="-12" cy="-7" r="3" fill="#ffffff" opacity="0.5"/>
      <circle cx="12" cy="-5" r="5" fill="#ffb74d"/>
      <circle cx="11" cy="-6" r="2" fill="#ffffff" opacity="0.5"/>
    </g>
    
    <g transform="translate(400, 510)">
      <ellipse cx="0" cy="0" rx="35" ry="18" fill="#81c784"/>
      <ellipse cx="-15" cy="0" rx="15" ry="10" fill="#66bb6a"/>
      <ellipse cx="15" cy="0" rx="15" ry="10" fill="#66bb6a"/>
      <circle cx="-20" cy="-7" r="6" fill="#ffb74d"/>
      <circle cx="-19" cy="-8" r="2" fill="#ffffff" opacity="0.5"/>
      <circle cx="0" cy="-9" r="7" fill="#f48fb1"/>
      <circle cx="-1" cy="-10" r="3" fill="#ffffff" opacity="0.5"/>
      <circle cx="17" cy="-6" r="5" fill="#ffb74d"/>
      <circle cx="16" cy="-7" r="2" fill="#ffffff" opacity="0.5"/>
    </g>
    
    <g transform="translate(570, 520)">
      <ellipse cx="0" cy="0" rx="30" ry="18" fill="#66bb6a"/>
      <ellipse cx="-10" cy="0" rx="12" ry="8" fill="#4caf50"/>
      <ellipse cx="10" cy="0" rx="12" ry="8" fill="#4caf50"/>
      <circle cx="-12" cy="-7" r="6" fill="#f48fb1"/>
      <circle cx="-10" cy="-8" r="2" fill="#ffffff" opacity="0.5"/>
      <circle cx="7" cy="-9" r="5" fill="#ffb74d"/>
      <circle cx="6" cy="-10" r="2" fill="#ffffff" opacity="0.5"/>
    </g>
    
    <!-- Cogumelos mágicos luminosos -->
    <g transform="translate(250, 490)">
      <path d="M-3,0 L3,0 L2,-10 L-2,-10 Z" fill="#d7ccc8"/>
      <ellipse cx="0" cy="-10" rx="8" ry="4" fill="#9c27b0"/>
      <ellipse cx="0" cy="-10" rx="6" ry="2" fill="#ce93d8"/>
      <circle cx="0" cy="-10" r="1" fill="#ffffff" opacity="0.8"/>
    </g>
    
    <g transform="translate(480, 500)">
      <path d="M-2,0 L2,0 L1.5,-8 L-1.5,-8 Z" fill="#d7ccc8"/>
      <ellipse cx="0" cy="-8" rx="6" ry="3" fill="#5c6bc0"/>
      <ellipse cx="0" cy="-8" rx="4" ry="1.5" fill="#9fa8da"/>
      <circle cx="0" cy="-8" r="0.8" fill="#ffffff" opacity="0.8"/>
    </g>
    
    <!-- Animais pequenos -->
    <g transform="translate(300, 520)">
      <ellipse cx="0" cy="0" rx="12" ry="6" fill="#795548"/>
      <circle cx="8" cy="-3" r="7" fill="#8d6e63"/>
      <ellipse cx="12" cy="-2" rx="3" ry="2" fill="#3e2723"/>
      <circle cx="11" cy="-3" r="1" fill="#ffffff" opacity="0.7"/>
      <polygon points="3,-3 8,-7 8,-1" fill="#8d6e63"/>
      <ellipse cx="2" cy="2" rx="4" ry="2" fill="#8d6e63" opacity="0.7"/>
    </g>
    
    <!-- Borboleta -->
    <g transform="translate(520, 300)">
      <ellipse cx="0" cy="0" rx="1" ry="5" fill="#424242"/>
      <path d="M0,-4 C-8,-8 -10,-2 -2,0 C-10,2 -8,8 0,4" fill="#ce93d8" opacity="0.9"/>
      <path d="M0,-4 C8,-8 10,-2 2,0 C10,2 8,8 0,4" fill="#ce93d8" opacity="0.9"/>
      <ellipse cx="-5" cy="-2" rx="2" ry="2" fill="#7b1fa2" opacity="0.7"/>
      <ellipse cx="5" cy="-2" rx="2" ry="2" fill="#7b1fa2" opacity="0.7"/>
    </g>
    
    <!-- Efeitos de luz mágica -->
    <circle cx="100" cy="380" r="3" fill="#ffeb3b" opacity="0.7"/>
    <circle cx="300" cy="350" r="2" fill="#ffeb3b" opacity="0.7"/>
    <circle cx="450" cy="390" r="3" fill="#ffeb3b" opacity="0.7"/>
    <circle cx="580" cy="360" r="2" fill="#ffeb3b" opacity="0.7"/>
    <circle cx="700" cy="400" r="3" fill="#ffeb3b" opacity="0.7"/>
    
    <!-- Trilha/caminho na floresta -->
    <path d="M300,600 C350,550 480,530 500,500 C520,470 450,450 400,430 C350,410 400,350 450,330 C500,310 600,320 650,300" 
      stroke="#d7ccc8" stroke-width="20" fill="none" opacity="0.7"/>
  </svg>`,

  // Castle background
  castle: `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
    <!-- Céu com gradiente -->
    <defs>
      <linearGradient id="castleSkyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:#6a8caf"/>
        <stop offset="100%" style="stop-color:#c9daf8"/>
      </linearGradient>
      <radialGradient id="sunGlow" cx="700" cy="100" r="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" style="stop-color:#fff7bc"/>
        <stop offset="70%" style="stop-color:#ffeb3b"/>
        <stop offset="100%" style="stop-color:#ffeb3b" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill="url(#castleSkyGradient)"/>
    
    <!-- Sol com brilho -->
    <circle cx="700" cy="100" r="70" fill="url(#sunGlow)" opacity="0.7"/>
    <circle cx="700" cy="100" r="40" fill="#ffeb3b"/>
    <circle cx="700" cy="100" r="30" fill="#fff9c4"/>
    
    <!-- Nuvens -->
    <g fill="#ffffff" opacity="0.85">
      <ellipse cx="120" cy="120" rx="70" ry="25"/>
      <ellipse cx="90" cy="110" rx="40" ry="30"/>
      <ellipse cx="150" cy="105" rx="45" ry="30"/>
      
      <ellipse cx="350" cy="90" rx="60" ry="20"/>
      <ellipse cx="330" cy="80" rx="30" ry="25"/>
      <ellipse cx="380" cy="70" rx="35" ry="25"/>
      
      <ellipse cx="600" cy="150" rx="80" ry="20"/>
      <ellipse cx="570" cy="140" rx="40" ry="25"/>
      <ellipse cx="630" cy="130" rx="45" ry="25"/>
    </g>
    
    <!-- Montanhas distantes -->
    <path d="M0,300 L100,250 L200,320 L300,220 L400,300 L500,230 L600,280 L700,200 L800,260 L800,500 L0,500 Z" fill="#9fa8da" opacity="0.4"/>
    
    <!-- Colinas -->
    <path d="M0,500 Q200,470 400,500 Q600,530 800,500 L800,600 L0,600 Z" fill="#81b29a"/>
    
    <!-- Castelo Majestoso -->
    <g transform="translate(400, 320)">
      <!-- Muralha externa do castelo -->
      <path d="M-200,-120 L200,-120 L200,0 L-200,0 Z" fill="#8d6e63"/>
      <path d="M-210,-130 L-200,-120 L-200,0 L-210,-10 Z" fill="#6d4c41"/>
      <path d="M210,-130 L200,-120 L200,0 L210,-10 Z" fill="#6d4c41"/>
      
      <!-- Ameias da muralha -->
      <g fill="#a1887f">
        <rect x="-200" y="-135" width="15" height="15"/>
        <rect x="-175" y="-135" width="15" height="15"/>
        <rect x="-150" y="-135" width="15" height="15"/>
        <rect x="-125" y="-135" width="15" height="15"/>
        <rect x="-100" y="-135" width="15" height="15"/>
        <rect x="-75" y="-135" width="15" height="15"/>
        <rect x="-50" y="-135" width="15" height="15"/>
        <rect x="-25" y="-135" width="15" height="15"/>
        <rect x="0" y="-135" width="15" height="15"/>
        <rect x="25" y="-135" width="15" height="15"/>
        <rect x="50" y="-135" width="15" height="15"/>
        <rect x="75" y="-135" width="15" height="15"/>
        <rect x="100" y="-135" width="15" height="15"/>
        <rect x="125" y="-135" width="15" height="15"/>
        <rect x="150" y="-135" width="15" height="15"/>
        <rect x="175" y="-135" width="15" height="15"/>
      </g>
      
      <!-- Estrutura principal do castelo -->
      <rect x="-180" y="-250" width="360" height="130" fill="#a1887f"/>
      
      <!-- Torres laterais -->
      <g>
        <!-- Torre esquerda -->
        <rect x="-210" y="-280" width="70" height="280" fill="#8d6e63"/>
        <path d="M-210,-280 L-190,-310 L-150,-310 L-140,-280 Z" fill="#a1887f"/>
        <rect x="-200" y="-320" width="50" height="10" fill="#6d4c41"/>
        
        <!-- Ameias da torre esquerda -->
        <rect x="-205" y="-285" width="10" height="15" fill="#a1887f"/>
        <rect x="-185" y="-285" width="10" height="15" fill="#a1887f"/>
        <rect x="-165" y="-285" width="10" height="15" fill="#a1887f"/>
        <rect x="-145" y="-285" width="10" height="15" fill="#a1887f"/>
        
        <!-- Janelas torre esquerda -->
        <rect x="-195" y="-250" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="-170" y="-250" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="-195" y="-200" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="-170" y="-200" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="-195" y="-150" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="-170" y="-150" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="-195" y="-100" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="-170" y="-100" width="15" height="25" rx="3" fill="#4fc3f7"/>
        
        <!-- Torre direita -->
        <rect x="140" y="-280" width="70" height="280" fill="#8d6e63"/>
        <path d="M140,-280 L150,-310 L190,-310 L210,-280 Z" fill="#a1887f"/>
        <rect x="150" y="-320" width="50" height="10" fill="#6d4c41"/>
        
        <!-- Ameias da torre direita -->
        <rect x="145" y="-285" width="10" height="15" fill="#a1887f"/>
        <rect x="165" y="-285" width="10" height="15" fill="#a1887f"/>
        <rect x="185" y="-285" width="10" height="15" fill="#a1887f"/>
        <rect x="205" y="-285" width="10" height="15" fill="#a1887f"/>
        
        <!-- Janelas torre direita -->
        <rect x="155" y="-250" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="180" y="-250" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="155" y="-200" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="180" y="-200" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="155" y="-150" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="180" y="-150" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="155" y="-100" width="15" height="25" rx="3" fill="#4fc3f7"/>
        <rect x="180" y="-100" width="15" height="25" rx="3" fill="#4fc3f7"/>
      </g>
      
      <!-- Grande torre central -->
      <rect x="-60" y="-350" width="120" height="100" fill="#8d6e63"/>
      <path d="M-60,-350 L-70,-380 L10,-420 L70,-380 L60,-350 Z" fill="#a1887f"/>
      
      <!-- Ameias torre central -->
      <rect x="-55" y="-355" width="10" height="15" fill="#a1887f"/>
      <rect x="-35" y="-355" width="10" height="15" fill="#a1887f"/>
      <rect x="-15" y="-355" width="10" height="15" fill="#a1887f"/>
      <rect x="5" y="-355" width="10" height="15" fill="#a1887f"/>
      <rect x="25" y="-355" width="10" height="15" fill="#a1887f"/>
      <rect x="45" y="-355" width="10" height="15" fill="#a1887f"/>
      
      <!-- Janelas da torre central -->
      <rect x="-40" y="-330" width="20" height="30" rx="5" fill="#4fc3f7"/>
      <rect x="20" y="-330" width="20" height="30" rx="5" fill="#4fc3f7"/>
      
      <!-- Relógio na torre central -->
      <circle cx="0" cy="-300" r="20" fill="#eeeeee"/>
      <circle cx="0" cy="-300" r="18" fill="#fafafa"/>
      <line x1="0" y1="-300" x2="0" y2="-290" stroke="#5d4037" stroke-width="2"/>
      <line x1="0" y1="-300" x2="10" y2="-300" stroke="#5d4037" stroke-width="2"/>
      <circle cx="0" cy="-300" r="2" fill="#5d4037"/>
      
      <!-- Janelas na estrutura principal -->
      <g>
        <rect x="-160" y="-220" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="-120" y="-220" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="-80" y="-220" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="-40" y="-220" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="0" y="-220" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="40" y="-220" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="80" y="-220" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="120" y="-220" width="20" height="30" rx="3" fill="#4fc3f7"/>
        
        <rect x="-160" y="-170" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="-120" y="-170" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="-80" y="-170" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="-40" y="-170" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="0" y="-170" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="40" y="-170" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="80" y="-170" width="20" height="30" rx="3" fill="#4fc3f7"/>
        <rect x="120" y="-170" width="20" height="30" rx="3" fill="#4fc3f7"/>
      </g>
      
      <!-- Portão do castelo -->
      <path d="M-50,-60 L50,-60 L50,0 L-50,0 Z" fill="#5d4037"/>
      <path d="M-50,-60 L-50,0 C-20,-10 20,-10 50,0 L50,-60 Z" fill="#4e342e" opacity="0.5"/>
      <path d="M-30,-60 L-25,-80 L25,-80 L30,-60 Z" fill="#6d4c41"/>
      <rect x="-30" y="-50" width="60" height="50" rx="30" fill="#6d4c41"/>
      
      <!-- Bandeiras -->
      <g>
        <!-- Mastro da bandeira esquerda -->
        <rect x="-195" y="-330" width="4" height="50" fill="#5d4037"/>
        <!-- Bandeira esquerda tremulando -->
        <path d="M-191,-330 Q-171,-335 -165,-320 Q-160,-310 -155,-315 Q-150,-320 -145,-310 L-145,-290 Q-150,-300 -155,-295 Q-160,-290 -165,-300 Q-171,-315 -191,-310 Z" fill="#f44336"/>
        
        <!-- Mastro da bandeira direita -->
        <rect x="191" y="-330" width="4" height="50" fill="#5d4037"/>
        <!-- Bandeira direita tremulando -->
        <path d="M195,-330 Q215,-335 221,-320 Q226,-310 231,-315 Q236,-320 241,-310 L241,-290 Q236,-300 231,-295 Q226,-290 221,-300 Q215,-315 195,-310 Z" fill="#f44336"/>
        
        <!-- Mastro da bandeira central -->
        <rect x="-1" y="-420" width="2" height="40" fill="#5d4037"/>
        <!-- Bandeira central -->
        <path d="M1,-420 L21,-415 L21,-395 L1,-390 Z" fill="#3f51b5"/>
        <circle cx="11" cy="-405" r="5" fill="#ffc107"/>
      </g>
    </g>
    
    <!-- Terreno/Campo -->
    <path d="M0,500 Q200,480 400,500 Q600,520 800,500 L800,600 L0,600 Z" fill="#81b29a"/>
    
    <!-- Caminho para o castelo -->
    <path d="M290,500 C300,490 380,480 400,480 C420,480 500,490 510,500 L510,600 L290,600 Z" fill="#d7ccc8"/>
    <path d="M310,500 C320,490 390,485 400,485 C410,485 480,490 490,500 L490,600 L310,600 Z" fill="#e0e0e0"/>
    
    <!-- Árvores nas laterais -->
    <g transform="translate(120, 420)">
      <path d="M-15,0 C-20,-10 -15,-60 -10,-70 C-5,-65 5,-65 10,-70 C15,-60 20,-10 15,0 Z" fill="#5d4037"/>
      <ellipse cx="0" cy="-60" rx="40" ry="70" fill="#388e3c"/>
      <ellipse cx="-20" cy="-40" rx="15" ry="30" fill="#43a047"/>
      <ellipse cx="20" cy="-40" rx="15" ry="30" fill="#43a047"/>
      <ellipse cx="0" cy="-90" rx="20" ry="20" fill="#43a047"/>
    </g>
    
    <g transform="translate(180, 450)">
      <rect x="-8" y="0" width="16" height="50" fill="#6d4c41"/>
      <polygon points="0,0 -35,-50 35,-50" fill="#43a047"/>
      <polygon points="0,-30 -30,-70 30,-70" fill="#43a047"/>
      <polygon points="0,-60 -25,-90 25,-90" fill="#43a047"/>
    </g>
    
    <g transform="translate(680, 430)">
      <rect x="-10" y="0" width="20" height="60" fill="#6d4c41"/>
      <ellipse cx="0" cy="-50" rx="35" ry="70" fill="#388e3c"/>
      <ellipse cx="-15" cy="-75" rx="12" ry="25" fill="#43a047"/>
      <ellipse cx="15" cy="-75" rx="12" ry="25" fill="#43a047"/>
    </g>
    
    <g transform="translate(740, 460)">
      <rect x="-8" y="0" width="16" height="40" fill="#6d4c41"/>
      <polygon points="0,0 -30,-40 30,-40" fill="#43a047"/>
      <polygon points="0,-25 -25,-55 25,-55" fill="#43a047"/>
      <polygon points="0,-45 -20,-65 20,-65" fill="#43a047"/>
    </g>
    
    <!-- Arbustos decorativos -->
    <g transform="translate(250, 500)">
      <ellipse cx="0" cy="0" rx="25" ry="15" fill="#66bb6a"/>
      <ellipse cx="-10" cy="-2" rx="10" ry="8" fill="#43a047"/>
      <ellipse cx="10" cy="-2" rx="10" ry="8" fill="#43a047"/>
    </g>
    
    <g transform="translate(550, 510)">
      <ellipse cx="0" cy="0" rx="30" ry="15" fill="#66bb6a"/>
      <ellipse cx="-12" cy="-3" rx="12" ry="8" fill="#43a047"/>
      <ellipse cx="12" cy="-3" rx="12" ry="8" fill="#43a047"/>
    </g>
    
    <!-- Cavaleiros em miniatura -->
    <g transform="translate(320, 480)">
      <!-- Cavalo -->
      <ellipse cx="0" cy="0" rx="15" ry="8" fill="#8d6e63"/>
      <rect x="-2" y="-12" width="4" height="12" fill="#8d6e63"/>
      <rect x="-12" y="-2" width="4" height="10" fill="#8d6e63"/>
      <rect x="8" y="-2" width="4" height="10" fill="#8d6e63"/>
      <!-- Cavaleiro -->
      <rect x="-3" y="-20" width="6" height="8" fill="#546e7a"/>
      <circle cx="0" cy="-24" r="4" fill="#ffcc80"/>
      <rect x="3" y="-18" width="10" height="2" fill="#5d4037"/>
    </g>
    
    <g transform="translate(480, 470)">
      <!-- Cavalo -->
      <ellipse cx="0" cy="0" rx="15" ry="8" fill="#a1887f"/>
      <rect x="-2" y="-12" width="4" height="12" fill="#a1887f"/>
      <rect x="-12" y="-2" width="4" height="10" fill="#a1887f"/>
      <rect x="8" y="-2" width="4" height="10" fill="#a1887f"/>
      <!-- Cavaleiro -->
      <rect x="-3" y="-20" width="6" height="8" fill="#3f51b5"/>
      <circle cx="0" cy="-24" r="4" fill="#ffcc80"/>
      <rect x="3" y="-18" width="10" height="2" fill="#5d4037"/>
    </g>
  </svg>`,

  // City background
  city: `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
    <!-- Sky -->
    <rect width="800" height="600" fill="#b5d6e0"/>
    <circle cx="100" cy="100" r="50" fill="#fffd82" />
    
    <!-- City Skyline -->
    <!-- Building 1 -->
    <rect x="50" y="200" width="100" height="300" fill="#78909c"/>
    <rect x="60" y="220" width="20" height="40" fill="#e1f5fe"/>
    <rect x="90" y="220" width="20" height="40" fill="#e1f5fe"/>
    <rect x="120" y="220" width="20" height="40" fill="#e1f5fe"/>
    <rect x="60" y="270" width="20" height="40" fill="#e1f5fe"/>
    <rect x="90" y="270" width="20" height="40" fill="#e1f5fe"/>
    <rect x="120" y="270" width="20" height="40" fill="#e1f5fe"/>
    <rect x="60" y="320" width="20" height="40" fill="#e1f5fe"/>
    <rect x="90" y="320" width="20" height="40" fill="#e1f5fe"/>
    <rect x="120" y="320" width="20" height="40" fill="#e1f5fe"/>
    <rect x="60" y="370" width="20" height="40" fill="#e1f5fe"/>
    <rect x="90" y="370" width="20" height="40" fill="#e1f5fe"/>
    <rect x="120" y="370" width="20" height="40" fill="#e1f5fe"/>
    <rect x="60" y="420" width="20" height="40" fill="#e1f5fe"/>
    <rect x="90" y="420" width="20" height="40" fill="#e1f5fe"/>
    <rect x="120" y="420" width="20" height="40" fill="#e1f5fe"/>
    
    <!-- Building 2 - Magic Tower -->
    <rect x="180" y="150" width="80" height="350" fill="#7e57c2"/>
    <polygon points="180,150 260,150 220,100" fill="#9575cd"/>
    <circle cx="220" cy="180" r="20" fill="#ce93d8"/>
    <rect x="195" y="220" width="15" height="30" fill="#e1f5fe"/>
    <rect x="230" y="220" width="15" height="30" fill="#e1f5fe"/>
    <rect x="195" y="270" width="15" height="30" fill="#e1f5fe"/>
    <rect x="230" y="270" width="15" height="30" fill="#e1f5fe"/>
    <rect x="195" y="320" width="15" height="30" fill="#e1f5fe"/>
    <rect x="230" y="320" width="15" height="30" fill="#e1f5fe"/>
    <rect x="195" y="370" width="15" height="30" fill="#e1f5fe"/>
    <rect x="230" y="370" width="15" height="30" fill="#e1f5fe"/>
    <rect x="195" y="420" width="15" height="30" fill="#e1f5fe"/>
    <rect x="230" y="420" width="15" height="30" fill="#e1f5fe"/>
    
    <!-- Building 3 - Wizard School -->
    <rect x="290" y="250" width="140" height="250" fill="#5c6bc0"/>
    <rect x="310" y="280" width="25" height="40" fill="#e1f5fe"/>
    <rect x="350" y="280" width="25" height="40" fill="#e1f5fe"/>
    <rect x="390" y="280" width="25" height="40" fill="#e1f5fe"/>
    <rect x="310" y="340" width="25" height="40" fill="#e1f5fe"/>
    <rect x="350" y="340" width="25" height="40" fill="#e1f5fe"/>
    <rect x="390" y="340" width="25" height="40" fill="#e1f5fe"/>
    <rect x="310" y="400" width="25" height="40" fill="#e1f5fe"/>
    <rect x="350" y="400" width="25" height="40" fill="#e1f5fe"/>
    <rect x="390" y="400" width="25" height="40" fill="#e1f5fe"/>
    <rect x="340" y="200" width="40" height="50" fill="#7986cb"/>
    <polygon points="340,200 380,200 360,170" fill="#9fa8da"/>
    
    <!-- Building 4 - Magic Shop -->
    <rect x="460" y="320" width="90" height="180" fill="#ff8a65"/>
    <rect x="475" y="350" width="20" height="30" fill="#e1f5fe"/>
    <rect x="515" y="350" width="20" height="30" fill="#e1f5fe"/>
    <rect x="490" y="420" width="30" height="80" fill="#8d6e63"/>
    <ellipse cx="505" cy="320" rx="50" ry="15" fill="#ffcc80"/>
    
    <!-- Building 5 -->
    <rect x="580" y="280" width="110" height="220" fill="#90a4ae"/>
    <rect x="600" y="310" width="20" height="30" fill="#e1f5fe"/>
    <rect x="640" y="310" width="20" height="30" fill="#e1f5fe"/>
    <rect x="600" y="360" width="20" height="30" fill="#e1f5fe"/>
    <rect x="640" y="360" width="20" height="30" fill="#e1f5fe"/>
    <rect x="600" y="410" width="20" height="30" fill="#e1f5fe"/>
    <rect x="640" y="410" width="20" height="30" fill="#e1f5fe"/>
    
    <!-- Building 6 -->
    <rect x="710" y="230" width="90" height="270" fill="#78909c"/>
    <rect x="725" y="260" width="20" height="30" fill="#e1f5fe"/>
    <rect x="765" y="260" width="20" height="30" fill="#e1f5fe"/>
    <rect x="725" y="310" width="20" height="30" fill="#e1f5fe"/>
    <rect x="765" y="310" width="20" height="30" fill="#e1f5fe"/>
    <rect x="725" y="360" width="20" height="30" fill="#e1f5fe"/>
    <rect x="765" y="360" width="20" height="30" fill="#e1f5fe"/>
    <rect x="725" y="410" width="20" height="30" fill="#e1f5fe"/>
    <rect x="765" y="410" width="20" height="30" fill="#e1f5fe"/>
    
    <!-- Ground/Street -->
    <rect x="0" y="500" width="800" height="100" fill="#78909c"/>
    
    <!-- Magic Floating Lights -->
    <circle cx="150" cy="180" r="5" fill="#ffff00" opacity="0.8"/>
    <circle cx="350" cy="150" r="4" fill="#ff5722" opacity="0.7"/>
    <circle cx="500" cy="210" r="6" fill="#2196f3" opacity="0.7"/>
    <circle cx="650" cy="180" r="5" fill="#4caf50" opacity="0.8"/>
  </svg>`,

  // Mountain background
  mountain: `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
    <!-- Sky -->
    <rect width="800" height="600" fill="#88c9e0"/>
    <circle cx="100" cy="100" r="50" fill="#fffd82" />
    
    <!-- Mountain Peaks -->
    <polygon points="0,500 0,300 150,150 300,350 450,150 600,300 800,200 800,500" fill="#8d6e63"/>
    
    <!-- Snow caps -->
    <polygon points="150,150 120,190 180,190" fill="#f5f5f5"/>
    <polygon points="450,150 420,190 480,190" fill="#f5f5f5"/>
    <polygon points="600,300 580,320 620,320" fill="#f5f5f5"/>
    <polygon points="800,200 780,240 800,240" fill="#f5f5f5"/>
    
    <!-- Crystal formations -->
    <polygon points="200,250 210,200 220,250" fill="#81d4fa" opacity="0.7"/>
    <polygon points="210,250 220,190 230,250" fill="#81d4fa" opacity="0.7"/>
    <polygon points="380,300 390,260 400,300" fill="#e1bee7" opacity="0.8"/>
    <polygon points="390,300 400,250 410,300" fill="#e1bee7" opacity="0.8"/>
    <polygon points="500,350 510,300 520,350" fill="#b3e5fc" opacity="0.7"/>
    <polygon points="510,350 520,290 530,350" fill="#b3e5fc" opacity="0.7"/>
    <polygon points="600,380 610,320 620,380" fill="#d1c4e9" opacity="0.8"/>
    <polygon points="610,380 620,310 630,380" fill="#d1c4e9" opacity="0.8"/>
    
    <!-- Glowing crystals -->
    <circle cx="215" cy="230" r="5" fill="#40c4ff" opacity="0.9"/>
    <circle cx="395" cy="280" r="4" fill="#ea80fc" opacity="0.9"/>
    <circle cx="515" cy="330" r="6" fill="#29b6f6" opacity="0.9"/>
    <circle cx="615" cy="350" r="5" fill="#b388ff" opacity="0.9"/>
    
    <!-- Ground -->
    <rect x="0" y="500" width="800" height="100" fill="#a1887f"/>
  </svg>`,

  // Dungeon background
  dungeon: `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
    <!-- Dark background -->
    <rect width="800" height="600" fill="#263238"/>
    
    <!-- Stone walls -->
    <rect x="0" y="100" width="800" height="400" fill="#37474f"/>
    
    <!-- Stone bricks pattern -->
    <g fill="#455a64">
      <!-- Row 1 -->
      <rect x="0" y="100" width="100" height="50"/>
      <rect x="200" y="100" width="100" height="50"/>
      <rect x="400" y="100" width="100" height="50"/>
      <rect x="600" y="100" width="100" height="50"/>
      
      <!-- Row 2 -->
      <rect x="100" y="150" width="100" height="50"/>
      <rect x="300" y="150" width="100" height="50"/>
      <rect x="500" y="150" width="100" height="50"/>
      <rect x="700" y="150" width="100" height="50"/>
      
      <!-- Row 3 -->
      <rect x="0" y="200" width="100" height="50"/>
      <rect x="200" y="200" width="100" height="50"/>
      <rect x="400" y="200" width="100" height="50"/>
      <rect x="600" y="200" width="100" height="50"/>
      
      <!-- Row 4 -->
      <rect x="100" y="250" width="100" height="50"/>
      <rect x="300" y="250" width="100" height="50"/>
      <rect x="500" y="250" width="100" height="50"/>
      <rect x="700" y="250" width="100" height="50"/>
      
      <!-- Row 5 -->
      <rect x="0" y="300" width="100" height="50"/>
      <rect x="200" y="300" width="100" height="50"/>
      <rect x="400" y="300" width="100" height="50"/>
      <rect x="600" y="300" width="100" height="50"/>
      
      <!-- Row 6 -->
      <rect x="100" y="350" width="100" height="50"/>
      <rect x="300" y="350" width="100" height="50"/>
      <rect x="500" y="350" width="100" height="50"/>
      <rect x="700" y="350" width="100" height="50"/>
      
      <!-- Row 7 -->
      <rect x="0" y="400" width="100" height="50"/>
      <rect x="200" y="400" width="100" height="50"/>
      <rect x="400" y="400" width="100" height="50"/>
      <rect x="600" y="400" width="100" height="50"/>
      
      <!-- Row 8 -->
      <rect x="100" y="450" width="100" height="50"/>
      <rect x="300" y="450" width="100" height="50"/>
      <rect x="500" y="450" width="100" height="50"/>
      <rect x="700" y="450" width="100" height="50"/>
    </g>
    
    <!-- Torches -->
    <g transform="translate(150, 180)">
      <rect x="-5" y="0" width="10" height="30" fill="#5d4037"/>
      <polygon points="0,-10 -10,0 10,0" fill="#ff9800"/>
      <polygon points="0,-20 -7,-5 7,-5" fill="#ff5722"/>
      <circle cx="0" cy="-10" r="3" fill="#ffcc80"/>
    </g>
    
    <g transform="translate(650, 180)">
      <rect x="-5" y="0" width="10" height="30" fill="#5d4037"/>
      <polygon points="0,-10 -10,0 10,0" fill="#ff9800"/>
      <polygon points="0,-20 -7,-5 7,-5" fill="#ff5722"/>
      <circle cx="0" cy="-10" r="3" fill="#ffcc80"/>
    </g>
    
    <!-- Chains hanging from ceiling -->
    <g stroke="#78909c" stroke-width="3">
      <line x1="200" y1="100" x2="200" y2="170"/>
      <line x1="400" y1="100" x2="400" y2="150"/>
      <line x1="600" y1="100" x2="600" y2="180"/>
    </g>
    
    <!-- Floor -->
    <rect x="0" y="500" width="800" height="100" fill="#263238"/>
    
    <!-- Dark puddles on floor -->
    <ellipse cx="200" cy="550" rx="50" ry="20" fill="#1a237e" opacity="0.3"/>
    <ellipse cx="500" cy="530" rx="70" ry="25" fill="#1a237e" opacity="0.3"/>
    
    <!-- Glowing crystals -->
    <g transform="translate(300, 350)">
      <polygon points="0,0 -10,-30 0,-50 10,-30" fill="#7e57c2" opacity="0.8"/>
      <circle cx="0" cy="-30" r="3" fill="#b388ff"/>
    </g>
    
    <g transform="translate(500, 380)">
      <polygon points="0,0 -15,-40 0,-70 15,-40" fill="#5c6bc0" opacity="0.8"/>
      <circle cx="0" cy="-40" r="4" fill="#8c9eff"/>
    </g>
  </svg>`
};

export const getLocationBackground = (locationId: string): string => {
  return locationBackgrounds[locationId] || locationBackgrounds['forest'];
};
