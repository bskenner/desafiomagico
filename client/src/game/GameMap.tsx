import React, { useState, useEffect, useRef } from 'react';
import { useCharacter } from '@/lib/stores/useCharacter';
import { useGameResources } from '@/lib/stores/useGameResources';
import { useIsMobile } from '@/hooks/use-is-mobile';
import AnimalWizard from './AnimalWizard';
import Enemy from './Enemy';
import { toast } from 'sonner';
import { 
  GameLocation, 
  getLocationById, 
  getDirectionFromCoords 
} from './locations/LocationData';

interface MapTile {
  type: 'grass' | 'path' | 'water' | 'obstacle' | 'house1' | 'house2';
  x: number;
  y: number;
  // Flor decorativa pré-calculada na geração do mapa (nunca sortear no
  // render — as flores piscavam e mudavam de lugar a cada passo do jogador).
  flower?: { top: number; left: number; color: string };
}

interface Enemy {
  id: number;
  type: string;
  x: number;
  y: number;
  health: number;
  active: boolean;
  name: string;
}

interface GameMapProps {
  onBattleStart: (enemy: Enemy) => void;
  onLocationChange?: () => void;
  onLocationNavigation?: (location: GameLocation, direction: 'north' | 'south' | 'east' | 'west') => void;
  currentLocationId: string;
  locationBackground?: string;
  enemyTypes?: string[];
  difficulty?: number;
  showPortal?: boolean;
  onPortalClick?: () => void;
  // Desliga o teclado do mapa quando um overlay (Vendinha, Treino, Poções)
  // está aberto — senão as setas moviam o jogador escondido atrás do overlay
  // e podiam até começar uma batalha invisível.
  keyboardEnabled?: boolean;
  encounterProtectionUntil?: number;
  requireMoveBeforeEncounter?: boolean;
  onPostBattleMove?: () => void;
}

const TILE_SIZE = 60;
const MAP_WIDTH = 10;
const MAP_HEIGHT = 10;
// Largura/altura total da grade em pixels (tiles + espaços de 1px entre eles)
const GRID_PX = MAP_WIDTH * TILE_SIZE + (MAP_WIDTH - 1);

// Lista de nomes de animais para os inimigos
const animalNames = {
  toad: ['Sapo Mágico', 'Mestre Sapo', 'Sapo Saltitante', 'Bruxo Coaxante'],
  owl: ['Coruja Sábia', 'Mestre das Asas', 'Coruja Noturna', 'Olhos da Sabedoria'],
  rabbit: ['Coelho Saltitante', 'Orelhas Mágicas', 'Pé de Coelho', 'Bruxo Peludo'],
  fox: ['Raposa Astuta', 'Cauda Flamejante', 'Astúcia da Floresta', 'Feiticeiro Ruivo'],
  cat: ['Gato Místico', 'Bigodes Mágicos', 'Felino Encantado', 'Mestre dos Miados'],
  dog: ['Cão Leal', 'Guardião Mágico', 'Focinho Encantado', 'Latido Misterioso'],
  rat: ['Rato Esperto', 'Roedor Mágico', 'Feiticeiro Cinzento', 'Bigodes Astutos'],
  peacock: ['Pavão Colorido', 'Asas Majestosas', 'Penas Encantadas', 'Beleza Mágica'],
  lizard: ['Lagarto Escamoso', 'Escamas Mágicas', 'Réptil Encantado', 'Feiticeiro das Pedras'],
  dragon: ['Dragão Pequeno', 'Filhote de Fogo', 'Escamas Brilhantes', 'Dragãozinho Mágico'],
  eagle: ['Águia Real', 'Asas Poderosas', 'Voo Majestoso', 'Feiticeiro dos Céus'],
  bear: ['Urso Pardo', 'Garras Mágicas', 'Feiticeiro Peludo', 'Grande Guardião'],
  snake: ['Serpente Sibilante', 'Escamas Deslizantes', 'Língua Encantada', 'Veneno Mágico'],
  spider: ['Aranha Tecedora', 'Oito Patas', 'Tecelã Mágica', 'Feiticeira da Teia'],
  bat: ['Morcego Noturno', 'Asas da Noite', 'Guardião das Sombras', 'Ecolocalização Mágica'],
  book: ['Livro Falante', 'Livro Encantado', 'Livro Sábio', 'Livro Mágico'],
  gem: ['Gema Brilhante', 'Cristal Mágico', 'Pedra de Luz', 'Joia Encantada'],
  ghost: ['Fantasma Amigo', 'Fantasma Brincalhão', 'Sombra Mágica', 'Espírito da Noite'],
  golem: ['Golem de Pedra', 'Golem Guardião', 'Pedra Mágica', 'Gigante de Pedra'],
};

const animalLabels: Record<string, string> = {
  toad: 'Sapo',
  owl: 'Coruja',
  rabbit: 'Coelho',
  fox: 'Raposa',
  cat: 'Gato',
  dog: 'Cão',
  rat: 'Rato',
  peacock: 'Pavão',
  lizard: 'Lagarto',
  dragon: 'Dragão',
  eagle: 'Águia',
  bear: 'Urso',
  snake: 'Cobra',
  spider: 'Aranha',
  bat: 'Morcego',
  book: 'Livro',
  gem: 'Gema',
  ghost: 'Fantasma',
  golem: 'Golem',
};

const GameMap: React.FC<GameMapProps> = ({ 
  onBattleStart, 
  onLocationChange,
  onLocationNavigation,
  currentLocationId,
  locationBackground, 
  enemyTypes = ['toad', 'owl', 'rabbit', 'fox'],
  difficulty = 1,
  showPortal = false,
  onPortalClick,
  keyboardEnabled = true,
  encounterProtectionUntil = 0,
  requireMoveBeforeEncounter = false,
  onPostBattleMove,
}) => {
  const { character } = useCharacter();
  const { mana } = useGameResources();
  const { isTouchDevice } = useIsMobile();
  
  // Escala do mapa para caber em telas pequenas (celulares). Medimos a
  // largura disponível do contêiner e encolhemos a grade toda de uma vez.
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapScale, setMapScale] = useState(1);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const availableWidth = el.clientWidth - 16;
      const availableHeight = el.clientHeight - 16;
      const scale = Math.min(1, availableWidth / GRID_PX, availableHeight / GRID_PX);
      setMapScale(Math.max(0.1, scale));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  
  // Player position
  const [position, setPosition] = useState({ x: 5, y: 5 });
  // Keep the latest player position available inside the chase timer without
  // resetting the timer on every move.
  const positionRef = useRef(position);
  useEffect(() => {
    positionRef.current = position;
  }, [position]);
  
  // Map data
  const [mapData, setMapData] = useState<MapTile[]>([]);
  
  // Enemies - geradas com base nos tipos disponíveis na localização
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  // Refs usados pelo timer de perseguição para ler sempre o estado atual sem
  // recriar o timer a cada render.
  const enemiesRef = useRef(enemies);
  useEffect(() => {
    enemiesRef.current = enemies;
  }, [enemies]);
  const onBattleStartRef = useRef(onBattleStart);
  useEffect(() => {
    onBattleStartRef.current = onBattleStart;
  }, [onBattleStart]);
  // Garante que só UMA batalha começa de cada vez.
  const battleStartedRef = useRef(false);
  // Depois de uma batalha, o mapa exige um movimento do jogador e respeita o
  // escudo temporário antes de permitir outro encontro.
  const encountersArmedRef = useRef(!requireMoveBeforeEncounter);
  useEffect(() => {
    if (requireMoveBeforeEncounter) encountersArmedRef.current = false;
  }, [requireMoveBeforeEncounter]);

  // Generate enemies based on location
  useEffect(() => {
    // Número de inimigos baseado na dificuldade
    const enemyCount = 3 + Math.min(difficulty, 5);
    const newEnemies: Enemy[] = [];
    
    // Posições ocupadas (para evitar sobreposição)
    const occupiedPositions = new Set<string>();
    occupiedPositions.add("5,5"); // Posição inicial do jogador
    
    const keepEnemiesFar = requireMoveBeforeEncounter || Date.now() < encounterProtectionUntil;

    // Gerar inimigos
    for (let i = 0; i < enemyCount; i++) {
      // Escolher um tipo aleatório de inimigo dos tipos disponíveis
      const randomType = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];
      
      // Escolher um nome aleatório para este tipo
      const names = animalNames[randomType as keyof typeof animalNames] || animalNames.toad;
      const randomName = names[Math.floor(Math.random() * names.length)];
      
      // Encontrar uma posição válida que não seja ocupada
      let x = 0;
      let y = 0;
      let attempts = 0;
      do {
        x = Math.floor(Math.random() * MAP_WIDTH);
        y = Math.floor(Math.random() * MAP_HEIGHT);
        attempts += 1;
      } while (
        attempts < 200 && (
          occupiedPositions.has(`${x},${y}`) ||
          (keepEnemiesFar && Math.abs(x - 5) + Math.abs(y - 5) < 4) ||
          (!keepEnemiesFar && Math.abs(x - 5) < 2 && Math.abs(y - 5) < 2) ||
          // Evitar tiles que bloqueiam movimento (água, casas e árvores)
          (x === 8 && y === 1) || (x === 9 && y === 1) ||
          (x === 8 && y === 2) || (x === 9 && y === 2) ||
          (x === 1 && y === 2) || (x === 3 && y === 2) ||
          (x === 7 && y === 3) || (x === 8 && y === 7) ||
          (x === 3 && y === 8) || (x === 1 && y === 6) ||
          // Evitar sobreposição com os coelhos fixos
          (x === 1 && y === 7) || (x === 9 && y === 7)
        )
      );
      
      // Marcar a posição como ocupada
      occupiedPositions.add(`${x},${y}`);
      
      // Health baseado na dificuldade
      const health = 30 + (difficulty * 10);
      
      // Adicionar inimigo
      newEnemies.push({
        id: i + 1,
        type: randomType,
        x, 
        y,
        health,
        active: true,
        name: randomName
      });
    }
    
    setEnemies(newEnemies);
  }, [enemyTypes, difficulty, encounterProtectionUntil]);

  // Perseguição leve: de tempos em tempos, cada inimigo dá UM passo na
  // direção do jogador — mas só quando está perto. Assim a criança precisa
  // desviar enquanto anda, sem ser perseguida de um jeito agressivo.
  const CHASE_INTERVAL = 1000; // ms entre passos dos inimigos (lento)
  const CHASE_RANGE = 4;       // só persegue quando está a até 4 quadrados
  useEffect(() => {
    if (mapData.length === 0) return;

    battleStartedRef.current = false; // recomeça a cada novo mapa

    const isBlocked = (x: number, y: number) =>
      x < 0 ||
      y < 0 ||
      x >= MAP_WIDTH ||
      y >= MAP_HEIGHT ||
      mapData.some(
        (t) =>
          t.x === x &&
          t.y === y &&
          (t.type === 'obstacle' ||
            t.type === 'water' ||
            t.type === 'house1' ||
            t.type === 'house2')
      );

    const interval = window.setInterval(() => {
      if (
        battleStartedRef.current ||
        !encountersArmedRef.current ||
        Date.now() < encounterProtectionUntil
      ) return;
      const player = positionRef.current;

      // Casas ocupadas por inimigos — evita que dois fiquem em cima um do outro.
      const occupied = new Set<string>();
      enemiesRef.current.forEach((e) => {
        if (e.active) occupied.add(`${e.x},${e.y}`);
      });

      const moved = enemiesRef.current.map((enemy) => {
        if (!enemy.active) return enemy;

        const dx = player.x - enemy.x;
        const dy = player.y - enemy.y;
        const dist = Math.abs(dx) + Math.abs(dy);

        // Já está em cima do jogador, ou longe demais para perseguir.
        if (dist === 0 || dist > CHASE_RANGE) return enemy;

        // Libera a própria casa para não bloquear a si mesmo.
        occupied.delete(`${enemy.x},${enemy.y}`);

        // Uma casa é inválida se for obstáculo ou já tiver outro inimigo.
        // A casa do jogador é permitida — é onde a batalha começa.
        const invalid = (x: number, y: number) =>
          isBlocked(x, y) ||
          (occupied.has(`${x},${y}`) && !(x === player.x && y === player.y));

        // Tenta andar primeiro pelo eixo com maior distância.
        let nx = enemy.x;
        let ny = enemy.y;
        if (Math.abs(dx) >= Math.abs(dy)) {
          nx = enemy.x + Math.sign(dx);
        } else {
          ny = enemy.y + Math.sign(dy);
        }

        // Se a casa estiver bloqueada ou ocupada, tenta o outro eixo.
        if (invalid(nx, ny)) {
          nx = enemy.x;
          ny = enemy.y;
          if (Math.abs(dx) >= Math.abs(dy) && dy !== 0) {
            ny = enemy.y + Math.sign(dy);
          } else if (dx !== 0) {
            nx = enemy.x + Math.sign(dx);
          }
          if (invalid(nx, ny)) {
            // Sem caminho: fica parado e mantém sua casa ocupada.
            occupied.add(`${enemy.x},${enemy.y}`);
            return enemy;
          }
        }

        occupied.add(`${nx},${ny}`);
        return { ...enemy, x: nx, y: ny };
      });

      setEnemies(moved);

      // Se algum inimigo alcançou o jogador, inicia a batalha (uma vez só).
      const caught = moved.find(
        (e) => e.active && e.x === player.x && e.y === player.y,
      );
      if (caught) {
        battleStartedRef.current = true;
        onBattleStartRef.current(caught);
      }
    }, CHASE_INTERVAL);

    return () => window.clearInterval(interval);
  }, [mapData, encounterProtectionUntil]);

  // Referência para os coelhos fixos no mapa
  const [rabbits, setRabbits] = useState<{name: string, x: number, y: number, flip?: boolean}[]>([]);
  
  // Generate map data
  useEffect(() => {
    const newMapData: MapTile[] = [];
    
    // Generate a grass and path map
    for (let y = 0; y < MAP_HEIGHT; y++) {
      for (let x = 0; x < MAP_WIDTH; x++) {
        // Create paths going horizontal and vertical through the center
        if (x === 5 || y === 5) {
          newMapData.push({ type: 'path', x, y });
        }
        // Create some water spots (pequeno lago na parte superior direita)
        else if ((x === 8 && y === 1) || (x === 9 && y === 1) || (x === 8 && y === 2) || (x === 9 && y === 2)) {
          newMapData.push({ type: 'water', x, y });
        }
        // Create houses in specific locations - bloqueiam movimento
        else if ((x === 1 && y === 2)) {
          newMapData.push({ type: 'house1', x, y });
        }
        else if ((x === 3 && y === 2)) {
          newMapData.push({ type: 'house2', x, y });
        }
        // Create trees/obstacles - bloqueiam movimento
        else if ((x === 7 && y === 3) || (x === 8 && y === 7) || (x === 3 && y === 8) || (x === 1 && y === 6)) {
          newMapData.push({ type: 'obstacle', x, y });
        }
        // Default to grass
        else {
          newMapData.push({ type: 'grass', x, y });
        }
      }
    }
    
    // Adiciona coelhos fixos nas extremidades do mapa (similar à imagem de referência)
    setRabbits([
      { name: 'Pik Coelho', x: 1, y: 7, flip: false },
      { name: 'Coelho Saltitante', x: 9, y: 7, flip: true }
    ]);
    
    // Pré-calcula as flores decorativas da grama uma única vez.
    const decoratedMapData = newMapData.map(tile =>
      tile.type === 'grass' && Math.random() < 0.15
        ? {
            ...tile,
            flower: {
              top: Math.random() * 70,
              left: Math.random() * 70,
              color: Math.random() > 0.5 ? '#f87171' : '#fcd34d',
            },
          }
        : tile
    );
    
    setMapData(decoratedMapData);
  }, []);

  // Move o jogador uma casa na direção indicada. Esta função é usada tanto
  // pelas setas do teclado quanto pelos botões de toque (D-pad) no celular.
  const relocateEnemyAwayFrom = (enemyId: number, playerX: number, playerY: number) => {
    const current = enemiesRef.current;
    const occupied = new Set(
      current.filter((enemy) => enemy.active && enemy.id !== enemyId)
        .map((enemy) => `${enemy.x},${enemy.y}`)
    );
    const isBlocked = (x: number, y: number) =>
      x < 0 || y < 0 || x >= MAP_WIDTH || y >= MAP_HEIGHT ||
      mapData.some((tile) =>
        tile.x === x && tile.y === y &&
        ['obstacle', 'water', 'house1', 'house2'].includes(tile.type)
      );

    let destination: { x: number; y: number } | null = null;
    for (let attempt = 0; attempt < 200; attempt++) {
      const x = Math.floor(Math.random() * MAP_WIDTH);
      const y = Math.floor(Math.random() * MAP_HEIGHT);
      if (
        Math.abs(x - playerX) + Math.abs(y - playerY) >= 4 &&
        !occupied.has(`${x},${y}`) &&
        !isBlocked(x, y)
      ) {
        destination = { x, y };
        break;
      }
    }
    const next = current.map((enemy) =>
      enemy.id === enemyId && destination
        ? { ...enemy, x: destination.x, y: destination.y }
        : enemy
    );
    enemiesRef.current = next;
    setEnemies(next);
  };

  const canStartEncounter = () =>
    encountersArmedRef.current && Date.now() >= encounterProtectionUntil;

  const startEncounter = (enemy: Enemy) => {
    if (battleStartedRef.current) return;
    if (!canStartEncounter()) {
      relocateEnemyAwayFrom(enemy.id, positionRef.current.x, positionRef.current.y);
      return;
    }
    battleStartedRef.current = true;
    onBattleStartRef.current(enemy);
  };

  const movePlayer = (direction: 'up' | 'down' | 'left' | 'right') => {
    // Calculate new position
    let newX = position.x;
    let newY = position.y;
    
    switch (direction) {
      case 'up':
        newY = Math.max(0, position.y - 1);
        break;
      case 'down':
        newY = Math.min(MAP_HEIGHT - 1, position.y + 1);
        break;
      case 'left':
        newX = Math.max(0, position.x - 1);
        break;
      case 'right':
        newX = Math.min(MAP_WIDTH - 1, position.x + 1);
        break;
    }
    
    // Check for collision with tiles that block movement (trees, water, houses)
    const isBlockedTile = mapData.some(
      tile =>
        tile.x === newX &&
        tile.y === newY &&
        (tile.type === 'obstacle' ||
          tile.type === 'water' ||
          tile.type === 'house1' ||
          tile.type === 'house2')
    );
    
    // Casa bloqueada (árvore, água, casinha): o jogador não anda.
    if (isBlockedTile) {
      return;
    }
    
    // Check for map border (location change) — verificado ANTES de mover:
    // num beco sem saída o jogador não deve pisar na casa da borda.
    const isAtBorder = (
      (newX === 0 || newX === MAP_WIDTH - 1 || newY === 0 || newY === MAP_HEIGHT - 1) &&
      // Verificar se está em um caminho
      mapData.some(tile => tile.x === newX && tile.y === newY && tile.type === 'path')
    );
    
    if (isAtBorder && currentLocationId) {
      // Determinar a direção baseada na posição na borda
      const borderDirection = getDirectionFromCoords(newX, newY, MAP_WIDTH, MAP_HEIGHT);
      
      if (borderDirection) {
        const currentLocation = getLocationById(currentLocationId);
        
        // Verificar se há uma saída nesta direção
        if (currentLocation?.exits && currentLocation.exits[borderDirection]) {
          const nextLocationId = currentLocation.exits[borderDirection];
          const nextLocation = getLocationById(nextLocationId);
          
          if (nextLocation && onLocationNavigation) {
            // Navegar automaticamente para a localização conectada com a direção para o efeito de transição
            onLocationNavigation(nextLocation, borderDirection);
            return; // Importante retornar para evitar processamento adicional
          }
        } else {
          // Não há saída nesta direção, o jogador não pode se mover
          toast.warning("Fim do caminho!", {
            description: "Não há passagem nesta direção."
          });
          
          // Não permitir que o jogador se mova para esta posição
          return;
        }
      }
    }
    
    positionRef.current = { x: newX, y: newY };
    setPosition({ x: newX, y: newY });

    if (!encountersArmedRef.current) {
      encountersArmedRef.current = true;
      onPostBattleMove?.();
    }
    
    // Check for enemy encounters
    const encounteredEnemy = enemies.find(
      enemy => enemy.x === newX && enemy.y === newY && enemy.active
    );
    
    if (encounteredEnemy && !battleStartedRef.current) {
      startEncounter(encounteredEnemy);
    }
  };
  
  // Ref para o listener de teclado usar sempre a versão mais recente do
  // movePlayer sem precisar recriar o listener a cada render.
  const movePlayerRef = useRef(movePlayer);
  movePlayerRef.current = movePlayer;

  // Handle keyboard movement and interactions
  useEffect(() => {
    // Overlay aberto: o teclado é do overlay, não do mapa.
    if (!keyboardEnabled) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      // Tecla P para usar o portal
      if (e.key === 'p' || e.key === 'P') {
        if (showPortal && onPortalClick) {
          onPortalClick();
          e.preventDefault();
          return;
        }
      }
      
      // Only handle arrow keys for movement
      const directionByKey: Record<string, 'up' | 'down' | 'left' | 'right'> = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
      };
      const direction = directionByKey[e.key];
      if (!direction) {
        return;
      }
      
      e.preventDefault();
      movePlayerRef.current(direction);
    };
    
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showPortal, onPortalClick, keyboardEnabled]);

  // Get tile style based on type - estilo pixel art
  const getTileStyle = (type: string) => {
    switch (type) {
      case 'grass':
        return {
          className: 'relative bg-green-400',
          style: {
            backgroundImage: 'linear-gradient(to right, rgba(0, 150, 0, 0.1) 2px, transparent 2px), linear-gradient(to bottom, rgba(0, 150, 0, 0.1) 2px, transparent 2px)',
            backgroundSize: '8px 8px'
          }
        };
      case 'path':
        return {
          className: 'relative bg-yellow-200',
          style: {
            backgroundImage: 'linear-gradient(to right, rgba(180, 150, 0, 0.15) 2px, transparent 2px), linear-gradient(to bottom, rgba(180, 150, 0, 0.15) 2px, transparent 2px)',
            backgroundSize: '6px 6px'
          }
        };
      case 'water':
        return {
          className: 'relative bg-blue-400',
          style: {
            backgroundImage: 'linear-gradient(to right, rgba(0, 0, 200, 0.1) 2px, transparent 2px), linear-gradient(to bottom, rgba(0, 0, 200, 0.1) 2px, transparent 2px)',
            backgroundSize: '4px 4px',
            animation: 'waterShimmer 2s infinite'
          }
        };
      case 'obstacle':
        return {
          className: 'relative bg-green-500', // Árvores são verdes mais escuros, não cinza
          style: {
            backgroundImage: 'linear-gradient(to right, rgba(0, 100, 0, 0.2) 2px, transparent 2px), linear-gradient(to bottom, rgba(0, 100, 0, 0.2) 2px, transparent 2px)',
            backgroundSize: '5px 5px'
          }
        };
      case 'house1':
        return {
          className: 'relative bg-green-400', // Base is grass
          style: {
            backgroundImage: 'linear-gradient(to right, rgba(0, 150, 0, 0.1) 2px, transparent 2px), linear-gradient(to bottom, rgba(0, 150, 0, 0.1) 2px, transparent 2px)',
            backgroundSize: '8px 8px'
          }
        };
      case 'house2':
        return {
          className: 'relative bg-green-400', // Base is grass
          style: {
            backgroundImage: 'linear-gradient(to right, rgba(0, 150, 0, 0.1) 2px, transparent 2px), linear-gradient(to bottom, rgba(0, 150, 0, 0.1) 2px, transparent 2px)',
            backgroundSize: '8px 8px'
          }
        };
      default:
        return {
          className: 'relative bg-green-300',
          style: {}
        };
    }
  };

  // Estado para a bolha de diálogo
  const [dialogInfo, setDialogInfo] = useState<{
    show: boolean;
    text: string;
    position: {x: number, y: number}
  }>({
    show: false,
    text: '',
    position: {x: 0, y: 0}
  });

  // Função para mostrar informações sobre os elementos do mapa
  const showInfoDialog = (type: string, x: number, y: number) => {
    const locationInfo = getLocationById(currentLocationId);
    let dialogText = '';
    
    switch (type) {
      case 'house1':
        dialogText = 'Uma pequena casa com telhado vermelho. Parece aconchegante!';
        break;
      case 'house2':
        dialogText = 'Casa do guardião da floresta. Ele ensina magia para crianças.';
        break;
      case 'obstacle':
        dialogText = 'Uma árvore mágica da floresta encantada.';
        break;
      case 'water':
        dialogText = 'Água cristalina, perfeita para poções mágicas.';
        break;
      case 'rabbit':
        dialogText = 'Um coelho mágico. Ele não parece querer lutar, só observar.';
        break;
      default:
        if (locationInfo) {
          dialogText = `Explorando ${locationInfo.name}...`;
        }
        return; // Não mostra diálogo para tipos comuns
    }
    
    // Calcula a posição da bolha
    setDialogInfo({
      show: true,
      text: dialogText,
      position: {
        x: (x + 0.5) * TILE_SIZE,
        y: (y - 0.5) * TILE_SIZE
      }
    });
    
    // Esconde o diálogo após alguns segundos
    setTimeout(() => {
      setDialogInfo(prev => ({...prev, show: false}));
    }, 3000);
  };

  // Botão do D-pad de toque — grande (56px) para dedos pequenos.
  // Usa onPointerDown para responder na hora, sem atraso de clique.
  const dpadButton = (
    direction: 'up' | 'down' | 'left' | 'right',
    label: string,
    ariaLabel: string,
  ) => (
    <button
      key={direction}
      aria-label={ariaLabel}
      tabIndex={-1}
      onPointerDown={(e) => {
        e.preventDefault();
        movePlayer(direction);
      }}
      onContextMenu={(e) => e.preventDefault()}
      className="w-14 h-14 flex items-center justify-center rounded-lg bg-gray-900/75 text-white text-2xl border-2 border-white/40 active:bg-purple-700"
      style={{ touchAction: 'none' }}
    >
      {label}
    </button>
  );

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ backgroundColor: '#7ec850' }}>
      {/* Background image from location */}
      {locationBackground && (
        <div 
          className="location-background absolute inset-0 z-0"
          dangerouslySetInnerHTML={{ __html: locationBackground }}
        />
      )}
      
      {/* Moldura com o tamanho já reduzido — a grade dentro dela é encolhida
          com transform: scale para caber em telas pequenas */}
      <div
        ref={containerRef}
        className="map-play-area absolute inset-x-0 z-10 flex items-center justify-center overflow-hidden"
      >
      <div
        className="relative"
        style={{
          width: GRID_PX * mapScale,
          height: GRID_PX * mapScale,
        }}
      >
      <div 
          className="storybook-map-grid relative grid"
        style={{ 
          gridTemplateColumns: `repeat(${MAP_WIDTH}, ${TILE_SIZE}px)`,
          gridTemplateRows: `repeat(${MAP_HEIGHT}, ${TILE_SIZE}px)`,
          gap: '1px',
          width: GRID_PX,
          height: GRID_PX,
          transform: `scale(${mapScale})`,
          transformOrigin: 'top left'
        }}
      >
        {/* Render map tiles */}
        {mapData.map((tile, index) => {
          const tileStyle = getTileStyle(tile.type);
          const isInteractive = ['house1', 'house2', 'obstacle', 'water'].includes(tile.type);
          
          return (
            <div
              key={`tile-${index}`}
              className={`${tileStyle.className} map-tile map-tile-${tile.type} border-none ${isInteractive ? 'cursor-pointer' : ''}`}
              style={{
                width: TILE_SIZE,
                height: TILE_SIZE,
                gridColumn: tile.x + 1,
                gridRow: tile.y + 1,
                ...tileStyle.style
              }}
              onClick={isInteractive ? () => showInfoDialog(tile.type, tile.x, tile.y) : undefined}
            >
              {/* Adiciona detalhes para árvores/obstáculos */}
              {tile.type === 'obstacle' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Tronco da árvore */}
                  <div className="absolute bottom-0 w-1/4 h-1/4 bg-yellow-800" style={{
                    bottom: '0',
                    left: '38%'
                  }}></div>
                  {/* Copa da árvore */}
                  <div className="absolute w-4/5 h-4/5 bg-green-700 rounded-full" style={{
                    bottom: '15%',
                    boxShadow: '0 2px 0 0 rgba(0,50,0,0.3)'
                  }}></div>
                </div>
              )}
              
              {/* Casa 1 - casa pequena com telhado vermelho */}
              {tile.type === 'house1' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Base da casa */}
                  <div className="absolute w-full h-3/5 bg-yellow-200" style={{
                    bottom: '0',
                    left: '0',
                    border: '2px solid #975a16'
                  }}>
                    {/* Porta */}
                    <div className="absolute w-1/4 h-2/5 bg-yellow-800" style={{
                      bottom: '0',
                      left: '38%'
                    }}></div>
                    {/* Janela */}
                    <div className="absolute w-1/4 h-1/4 bg-blue-200" style={{
                      top: '25%',
                      left: '15%',
                      border: '1px solid #2c5282'
                    }}></div>
                  </div>
                  {/* Telhado */}
                  <div className="absolute w-full h-2/5 bg-red-600" style={{
                    bottom: '60%',
                    left: '0',
                    clipPath: 'polygon(0% 100%, 100% 100%, 85% 0%, 15% 0%)'
                  }}></div>
                </div>
              )}
              
              {/* Casa 2 - casa maior com telhado vermelho */}
              {tile.type === 'house2' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Base da casa */}
                  <div className="absolute w-full h-3/5 bg-yellow-200" style={{
                    bottom: '0',
                    left: '0',
                    border: '2px solid #975a16'
                  }}>
                    {/* Porta */}
                    <div className="absolute w-1/4 h-2/5 bg-yellow-800" style={{
                      bottom: '0',
                      left: '38%'
                    }}></div>
                    {/* Janela esquerda */}
                    <div className="absolute w-1/5 h-1/5 bg-blue-200" style={{
                      top: '25%',
                      left: '15%',
                      border: '1px solid #2c5282'
                    }}></div>
                    {/* Janela direita */}
                    <div className="absolute w-1/5 h-1/5 bg-blue-200" style={{
                      top: '25%',
                      right: '15%',
                      border: '1px solid #2c5282'
                    }}></div>
                    {/* Escada/caminho */}
                    <div className="absolute w-1/6 h-1/8 bg-yellow-600" style={{
                      bottom: '-5%',
                      right: '30%',
                    }}></div>
                  </div>
                  {/* Telhado */}
                  <div className="absolute w-full h-2/5 bg-red-600" style={{
                    bottom: '60%',
                    left: '0',
                    clipPath: 'polygon(0% 100%, 100% 100%, 85% 0%, 15% 0%)'
                  }}></div>
                </div>
              )}
              
              {/* Flores decorativas (posições fixas, calculadas na geração do mapa) */}
              {tile.flower && (
                <div className="absolute" style={{
                  top: `${tile.flower.top}%`,
                  left: `${tile.flower.left}%`,
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: tile.flower.color
                }}></div>
              )}
            </div>
          );
        })}
        
        {/* Render enemies */}
        {enemies.map(enemy => enemy.active && (
          <div
            key={`enemy-${enemy.id}`}
            className="map-enemy-token absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{
              left: (enemy.x + 0.5) * TILE_SIZE,
              top: (enemy.y + 0.5) * TILE_SIZE,
              zIndex: 10,
              transition: 'left 0.4s linear, top 0.4s linear'
            }}
          >
            <div
              onClick={() => startEncounter(enemy)}
              className="flex flex-col items-center cursor-pointer"
              tabIndex={-1}
            >
              <span
                className="mb-1 truncate rounded border border-gray-700 bg-white text-center font-pixel leading-tight text-gray-900 shadow"
                title={enemy.name}
                style={{
                  width: `${58 / mapScale}px`,
                  fontSize: `${11 / mapScale}px`,
                  padding: `${2 / mapScale}px ${3 / mapScale}px`,
                  borderWidth: `${1 / mapScale}px`,
                }}
              >
                {animalLabels[enemy.type] || 'Inimigo'}
              </span>
              <Enemy type={enemy.type} name={enemy.name} size="small" showName={false} />
            </div>
          </div>
        ))}
        
        {/* Render rabbits (decorative) */}
        {rabbits.map((rabbit, index) => (
          <div
            key={`rabbit-${index}`}
            className="map-enemy-token absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{
              left: (rabbit.x + 0.5) * TILE_SIZE,
              top: (rabbit.y + 0.5) * TILE_SIZE,
              zIndex: 9,
              transform: `translate(-50%, -50%) ${rabbit.flip ? 'scaleX(-1)' : ''}`
            }}
            onClick={() => showInfoDialog('rabbit', rabbit.x, rabbit.y)}
          >
            {/* Rabbit in pixel art style */}
            <div className="w-8 h-8 relative">
              {/* Body */}
              <div className="absolute bottom-0 w-6 h-4 bg-gray-200 rounded-full"></div>
              {/* Head */}
              <div className="absolute bottom-3 left-1 w-4 h-4 bg-gray-200 rounded-full">
                {/* Eyes */}
                <div className="absolute top-1 left-1 w-1 h-1 bg-black rounded-full"></div>
                <div className="absolute top-1 right-1 w-1 h-1 bg-black rounded-full"></div>
                {/* Nose */}
                <div className="absolute top-2 left-1.5 w-1 h-0.5 bg-pink-300"></div>
                {/* Ears */}
                <div className="absolute -top-3 -left-1 w-1.5 h-3 bg-gray-200 rounded-t-full"></div>
                <div className="absolute -top-4 left-2 w-1.5 h-4 bg-gray-200 rounded-t-full"></div>
              </div>
              {/* Name tag */}
              <div className="absolute -top-3 w-full text-center">
                <span className="font-pixel text-[6px] bg-white/80 px-1 py-0.5 rounded text-gray-800">
                  {rabbit.name.substring(0, 6)}
                </span>
              </div>
            </div>
          </div>
        ))}
        
        {/* Render player */}
        <div
          className="absolute transform -translate-x-1/2 -translate-y-1/2 character"
          style={{
            left: (position.x + 0.5) * TILE_SIZE,
            top: (position.y + 0.5) * TILE_SIZE,
            zIndex: 20,
            transition: 'left 0.2s ease-in-out, top 0.2s ease-in-out'
          }}
        >
          <AnimalWizard size="medium" showName={true} />
        </div>
      </div>
      
      {/* Balão de diálogo ao estilo RPG — fica na moldura (fora da grade
          encolhida) para o texto continuar legível em telas pequenas */}
      {dialogInfo.show && (
        <div 
          className="absolute z-40 bg-yellow-100 px-4 py-2 rounded-lg shadow-lg"
          style={{
            left: dialogInfo.position.x * mapScale,
            top: dialogInfo.position.y * mapScale,
            transform: 'translate(-50%, -100%)',
            maxWidth: '280px',
            border: '2px solid #975a16',
            marginTop: '-10px',
          }}
        >
          <div className="text-sm font-pixel text-gray-800 relative">
            {dialogInfo.text}
            {/* Triângulo para o balão de diálogo */}
            <div 
              className="absolute w-4 h-4 bg-yellow-100 rotate-45 border-r-2 border-b-2 border-yellow-800"
              style={{
                bottom: '-14px',
                left: '50%',
                transform: 'translateX(-50%)',
                borderColor: '#975a16'
              }}
            ></div>
          </div>
        </div>
      )}
      </div>
      </div>
      
      {/* Portal mágico */}
      {showPortal && (
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer"
          onClick={onPortalClick}
          tabIndex={-1} // Desativa foco pelo tab
        >
          <div className="portal-aura animate-pulse">
            <svg 
              width="100" 
              height="100" 
              viewBox="0 0 100 100" 
              className="filter drop-shadow-lg"
            >
              <circle cx="50" cy="50" r="45" fill="purple" opacity="0.2" />
              <circle cx="50" cy="50" r="40" fill="purple" opacity="0.4" />
              <circle cx="50" cy="50" r="35" fill="purple" opacity="0.6" />
              <circle cx="50" cy="50" r="30" fill="purple" opacity="0.8" />
              <circle cx="50" cy="50" r="25" fill="purple" />
              <path d="M50 15 L60 40 L85 50 L60 60 L50 85 L40 60 L15 50 L40 40 Z" fill="white" />
            </svg>
          </div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 bg-purple-800 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap mt-1">
            {isTouchDevice ? (
              <>Portal Mágico (toque nele para usar)</>
            ) : (
              <>Portal Mágico (Pressione <kbd className="bg-purple-700 px-1 rounded">P</kbd> para usar)</>
            )}
          </div>
        </div>
      )}
      
      {isTouchDevice ? (
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-md text-sm max-w-[55%]">
          <p>⬆️⬇️⬅️➡️ Andar</p>
          <p>Toque no animal para lutar</p>
          {showPortal && (
            <p className="text-purple-700 font-bold">✨ Toque no portal</p>
          )}
        </div>
      ) : (
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-md text-base">
          <p>Setas: andar</p>
          <p>Animal: lutar • Caminho: mudar de lugar</p>
          {showPortal && (
            <p className="text-purple-700 font-bold">✨ P: usar portal</p>
          )}
        </div>
      )}

      {/* D-pad de toque para andar no mapa (só em celular/tablet) */}
      {isTouchDevice && (
        <div
          className="fixed bottom-4 right-4 z-50 select-none"
          style={{ touchAction: 'none' }}
        >
          <div className="grid grid-cols-3 gap-1">
            <div />
            {dpadButton('up', '▲', 'Andar para cima')}
            <div />
            {dpadButton('left', '◀', 'Andar para a esquerda')}
            <div />
            {dpadButton('right', '▶', 'Andar para a direita')}
            <div />
            {dpadButton('down', '▼', 'Andar para baixo')}
            <div />
          </div>
        </div>
      )}
    </div>
  );
};

export default GameMap;
