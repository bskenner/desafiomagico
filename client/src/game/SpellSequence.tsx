import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useIsMobile } from '@/hooks/use-is-mobile';
import VirtualKeyboard from '@/components/ui/virtual-keyboard';
import { useAudio } from '@/lib/stores/useAudio';
import { useLearningProgress, charWeight, CharStat } from '@/lib/stores/useLearningProgress';
import { useAchievements } from '@/lib/stores/useAchievements';
import { useSettings } from '@/lib/stores/useSettings';
import { getCharName } from './letterNames';

// Sinaliza (para o App) que o jogador está digitando um feitiço agora, para que
// a tecla global "M" (mudo) não seja confundida com a letra M da sequência.
export const spellTypingActive = { current: false };

interface SpellSequenceProps {
  difficulty: 'easy' | 'medium' | 'hard';
  /** Dificuldade do reino (1-5). Em reinos mais avançados as sequências usam um
   * conjunto maior de letras/números e podem ficar um pouco mais longas, para a
   * criança ir conhecendo mais caracteres conforme progride. */
  locationDifficulty?: number;
  /** success = sequência concluída; perfect = sem nenhum erro (combo perfeito) */
  onComplete: (success: boolean, perfect: boolean) => void;
  /** Called for every key press (correct or wrong) so the battle scene can
   * react — e.g. make the enemy dodge. The key is the character pressed. */
  onKeyInput?: (key: string, correct: boolean) => void;
  /** Modo prática: sem cronômetro e sem possibilidade de "perder por tempo". */
  practiceMode?: boolean;
  /** Na batalha, todo caractere aceito como correto ajuda no treino, mesmo após uma tentativa errada. */
  countAcceptedCharactersForMastery?: boolean;
  /** Apenas acabamento visual da sequência quando ela aparece na batalha. */
  battleVisuals?: boolean;
}

// Sequências mais curtas para crianças pequenas (4-6 anos). Em reinos avançados
// (dificuldade >= 4) a sequência ganha +1 caractere, sempre com teto de 4.
const getDifficultyLength = (
  difficulty: 'easy' | 'medium' | 'hard',
  locationDifficulty = 1
): number => {
  const base =
    difficulty === 'easy' ? 2 :
    difficulty === 'medium' ? 3 :
    4;
  const length = locationDifficulty >= 4 ? base + 1 : base;
  return Math.min(4, length); // nunca passa de 4 caracteres
};

// Escada de conjuntos de caracteres, do mais simples ao mais completo.
const CHAR_POOLS = [
  'ABCDEFIMOPSTUV',                        // nível 1: letras simples
  'ABCDEFGHIJKLMNOPRSTUV12345',            // nível 2: mais letras + números 1-5
  'ABCDEFGHIJKLMNOPRSTUV0123456789',       // nível 3: letras + todos os números
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',  // nível 4: alfabeto completo + números
];

// O conjunto efetivo é o MAIOR entre o nível do feitiço e o nível do reino, para
// que reinos avançados apresentem mais caracteres mesmo usando feitiços simples.
const getCharPool = (
  difficulty: 'easy' | 'medium' | 'hard',
  locationDifficulty = 1
): string[] => {
  const spellLevel = difficulty === 'easy' ? 1 : difficulty === 'medium' ? 2 : 4;
  const locLevel =
    locationDifficulty >= 5 ? 4 :
    locationDifficulty === 4 ? 3 :
    locationDifficulty === 3 ? 2 :
    1;
  const level = Math.max(spellLevel, locLevel);
  return CHAR_POOLS[level - 1].split('');
};

// Repetição espaçada: sorteia caracteres dando mais peso aos que a criança
// erra mais (ou nunca viu), sem nunca deixar a lista vazia nem repetir o mesmo
// caractere em toda a sequência.
const generateWeightedSequence = (
  length: number,
  difficulty: 'easy' | 'medium' | 'hard',
  locationDifficulty: number,
  stats: Record<string, CharStat>
): string[] => {
  const pool = getCharPool(difficulty, locationDifficulty);

  const pickOne = (): string => {
    const weights = pool.map((ch) => charWeight(ch, stats));
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) return pool[i];
    }
    return pool[pool.length - 1];
  };

  const result: string[] = [];
  for (let i = 0; i < length; i++) result.push(pickOne());

  // Evitar sequências do tipo "E E" que parecem quebradas
  if (length > 1 && result.every((c) => c === result[0])) {
    let alt = pickOne();
    let guard = 0;
    while (alt === result[0] && guard < 10) {
      alt = pickOne();
      guard++;
    }
    result[length - 1] = alt;
  }

  return result;
};

// Cores vibrantes para cada caractere (rotativas)
const charColors = [
  { bg: '#ff6b6b', border: '#c92a2a' },  // vermelho
  { bg: '#4dabf7', border: '#1971c2' },  // azul
  { bg: '#51cf66', border: '#2f9e44' },  // verde
  { bg: '#ffd43b', border: '#f08c00' },  // amarelo
  { bg: '#cc5de8', border: '#9c36b5' },  // roxo
  { bg: '#ff922b', border: '#e8590c' },  // laranja
];

const SpellSequence: React.FC<SpellSequenceProps> = ({
  difficulty,
  locationDifficulty = 1,
  onComplete,
  onKeyInput,
  practiceMode = false,
  countAcceptedCharactersForMastery = false,
  battleVisuals = false,
}) => {
  const { isTouchDevice } = useIsMobile();
  const { playSuccess, playHit } = useAudio();
  const recordAttempt = useLearningProgress((state) => state.recordAttempt);
  const { incrementAchievementProgress } = useAchievements();
  const letterCase = useSettings((s) => s.letterCase);
  const [sequence, setSequence] = useState<string[]>([]);
  const [userInput, setUserInput] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalTime, setTotalTime] = useState(30);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [isActive, setIsActive] = useState(true);
  const [showSparkle, setShowSparkle] = useState<number | null>(null);
  const [shakeIndex, setShakeIndex] = useState<number | null>(null);

  // Quantos erros no total (para o "combo perfeito") e se a criança já errou
  // na posição atual (para registrar acerto só na PRIMEIRA tentativa).
  const mistakesRef = useRef(0);
  const failedCurrentRef = useRef(false);

  useEffect(() => {
    const length = getDifficultyLength(difficulty, locationDifficulty);
    const stats = useLearningProgress.getState().letterStats;
    const newSequence = generateWeightedSequence(length, difficulty, locationDifficulty, stats);
    // Tempo generoso e proporcional ao tamanho: ~12s por caractere (mín 30s, máx 45s).
    const initialTime = Math.max(30, Math.min(45, length * 12));
    setSequence(newSequence);
    setUserInput([]);
    setCurrentIndex(0);
    setTotalTime(initialTime);
    setTimeRemaining(initialTime);
    setIsActive(true);
    mistakesRef.current = 0;
    failedCurrentRef.current = false;
  }, [difficulty, locationDifficulty]);

  // Ref para o cronômetro usar sempre o onComplete mais recente sem precisar
  // reiniciar o intervalo — antes, cada tecla digitada recriava o intervalo e
  // a contagem "travava" enquanto a criança digitava rápido.
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Sem cronômetro no modo prática — a criança treina sem pressão.
    if (!isActive || practiceMode) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsActive(false);
          onCompleteRef.current(false, false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, practiceMode]);

  const handleKeyInput = useCallback((key: string) => {
    if (!isActive) return;

    const upperKey = key.toUpperCase();
    const newUserInput = [...userInput, upperKey];
    setUserInput(newUserInput);

    if (upperKey === sequence[currentIndex]) {
      // ACERTOU! Feedback visual brilhante + som
      const correctIdx = currentIndex;
      setShowSparkle(correctIdx);
      playSuccess();
      onKeyInput?.(upperKey, true);

      // No treino livre, mantém o critério de primeira tentativa. Na batalha,
      // qualquer tecla correta aceita também conta para o progresso de letras.
      recordAttempt(
        sequence[currentIndex],
        countAcceptedCharactersForMastery || !failedCurrentRef.current
      );
      failedCurrentRef.current = false;

      setTimeout(() => setShowSparkle(null), 350);

      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);

      if (nextIndex >= sequence.length) {
        setIsActive(false);

        // Conquistas de letras/números para cada caractere usado nesta sequência
        Array.from(new Set(sequence)).forEach((ch) => {
          if (/[A-Z]/.test(ch)) {
            incrementAchievementProgress(`letter_${ch.toLowerCase()}`);
          } else if (/[0-9]/.test(ch)) {
            incrementAchievementProgress(`number_${ch}`);
          }
        });

        const perfect = mistakesRef.current === 0;
        setTimeout(() => onComplete(true, perfect), 250);
      }
    } else {
      // ERROU - shake + som
      setShakeIndex(currentIndex);
      playHit();
      onKeyInput?.(upperKey, false);
      failedCurrentRef.current = true;
      mistakesRef.current += 1;
      // Errar não tira mais tempo do relógio — a criança pode explorar o teclado
      // sem pressão. O erro só dá o feedback visual/sonoro e afeta o combo perfeito.
      setTimeout(() => setShakeIndex(null), 500);
    }
  }, [isActive, currentIndex, sequence, userInput, onComplete, playSuccess, playHit, onKeyInput, recordAttempt, incrementAchievementProgress, countAcceptedCharactersForMastery]);

  useEffect(() => {
    if (!isActive || isTouchDevice) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (/^[A-Za-z0-9]$/.test(e.key)) {
        handleKeyInput(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, isTouchDevice, handleKeyInput]);

  // Enquanto esta sequência está na tela, o jogador está digitando — desliga a
  // tecla global de mudo (M) para não conflitar com a letra M da sequência.
  useEffect(() => {
    spellTypingActive.current = true;
    return () => {
      spellTypingActive.current = false;
    };
  }, []);

  // Tempo visual: barra de progresso colorida
  const timePercent = (timeRemaining / totalTime) * 100;
  const timeColor = timePercent > 60 ? '#51cf66' : timePercent > 30 ? '#ffd43b' : '#ff6b6b';

  return (
    <>
      <div className={`pixel-border bg-gradient-to-b from-purple-700 to-purple-900 p-6 shadow-2xl ${isTouchDevice ? 'mb-64' : ''} ${battleVisuals ? 'battle-sequence-panel' : ''}`}>
        {/* Título grande e visual */}
        <div className="mb-4 text-center">
          <div className="pixel-text text-2xl text-yellow-300" style={{ textShadow: '3px 3px 0 #000' }}>
            {shakeIndex !== null ? '❌ TENTE DE NOVO!' : isActive ? '✨ DIGITE! ✨' : timeRemaining > 0 ? '🎉 ÓTIMO! 🎉' : '⏰ TEMPO!'}
          </div>
        </div>

        {/* Barra de tempo visual — escondida no modo prática (sem pressão) */}
        {!practiceMode && (
          <div className={`w-full h-4 bg-gray-800 border-2 border-black mb-6 overflow-hidden ${battleVisuals ? 'battle-sequence-time' : ''}`}>
            <div
              className="h-full transition-all duration-1000 ease-linear"
              style={{
                width: `${timePercent}%`,
                backgroundColor: timeColor,
                boxShadow: `inset 0 -2px 0 0 rgba(0,0,0,0.3)`
              }}
            />
          </div>
        )}

        {/* Sequência - caracteres GRANDES e COLORIDOS */}
        <div className="flex justify-center items-start gap-3 mb-6 flex-wrap">
          {sequence.map((char, index) => {
            const isCompleted = index < currentIndex;
            const isCurrent = index === currentIndex && isActive;
            const color = charColors[index % charColors.length];
            const isSparkling = showSparkle === index;
            const isShaking = shakeIndex === index;
            const displayChar = letterCase === 'lower' ? char.toLowerCase() : char;

            return (
              <div key={index} className="relative flex flex-col items-center">
                <div
                  className={`
                    flex items-center justify-center font-bold rounded-lg
                    border-4 border-black pixel-number
                    ${isCurrent ? 'spell-char-current' : ''}
                    ${battleVisuals ? 'battle-sequence-letter' : ''}
                  `}
                  style={{
                    width: '80px',
                    height: '80px',
                    fontSize: '3rem',
                    backgroundColor: isCompleted ? '#51cf66' : isCurrent ? color.bg : '#495057',
                    color: isCompleted ? '#fff' : isCurrent ? '#000' : '#adb5bd',
                    boxShadow: battleVisuals
                      ? isCurrent
                        ? `0 8px 0 0 ${color.border}, inset 0 4px 0 rgba(255,255,255,0.6), inset 0 -5px 0 rgba(0,0,0,0.22), 0 14px 24px rgba(5,10,30,0.45)`
                        : isCompleted
                          ? '0 6px 0 0 #2f9e44, inset 0 3px 0 rgba(255,255,255,0.45), inset 0 -4px 0 rgba(0,0,0,0.2), 0 10px 16px rgba(5,10,30,0.3)'
                          : '0 6px 0 0 #212529, inset 0 3px 0 rgba(255,255,255,0.2), inset 0 -4px 0 rgba(0,0,0,0.24), 0 10px 16px rgba(5,10,30,0.3)'
                      : isCurrent
                      ? `0 6px 0 0 ${color.border}, inset 0 -4px 0 0 rgba(0,0,0,0.2)`
                      : isCompleted
                        ? '0 4px 0 0 #2f9e44, inset 0 -3px 0 0 rgba(0,0,0,0.2)'
                        : '0 4px 0 0 #212529',
                    textShadow: isCurrent ? '2px 2px 0 rgba(0,0,0,0.3)' : 'none',
                    transform: isCurrent ? 'scale(1.1)' : 'scale(1)',
                    transition: 'all 0.2s',
                    animation: isSparkling ? 'correctKeyBurst 0.6s ease-out' : isShaking ? 'wrongKeyShake 0.5s ease-in-out' : 'none',
                  }}
                >
                  {displayChar}
                </div>

                {/* Nome da letra/número em português (ajuda quem ainda não lê) */}
                <div
                  style={{
                    marginTop: '6px',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    color: isCurrent ? '#fff' : '#cdb4f0',
                    textShadow: '2px 2px 0 #000',
                    fontFamily: "'Press Start 2P', cursive",
                    letterSpacing: '1px',
                    minHeight: '1.1em',
                  }}
                >
                  {getCharName(char)}
                </div>

                {/* Estrelas/sparkles ao acertar */}
                {isSparkling && (
                  <>
                    {[0, 60, 120, 180, 240, 300].map(angle => (
                      <div
                        key={angle}
                        className="absolute pointer-events-none"
                        style={{
                          left: '50%',
                          top: '40px',
                          width: '20px',
                          height: '20px',
                          background: '#ffd700',
                          borderRadius: '50%',
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-40px)`,
                          animation: 'sparkleBurst 0.6s ease-out forwards',
                          boxShadow: '0 0 10px #ffd700',
                        }}
                      />
                    ))}
                    {/* Big checkmark */}
                    <div
                      className="absolute pixel-text text-green-400 pointer-events-none"
                      style={{
                        left: '50%',
                        top: '-30px',
                        transform: 'translateX(-50%)',
                        fontSize: '2rem',
                        textShadow: '2px 2px 0 #000',
                        animation: 'starPopIn 0.4s ease-out',
                      }}
                    >
                      ✓
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Indicador de progresso visual com bolinhas */}
        <div className="flex justify-center gap-2">
          {sequence.map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full border-2 border-black"
              style={{
                backgroundColor: i < currentIndex ? '#51cf66' : '#495057',
                boxShadow: i < currentIndex ? '0 0 8px #51cf66' : 'none',
              }}
            />
          ))}
        </div>
      </div>

      {isTouchDevice && (
        <VirtualKeyboard
          onKeyPress={handleKeyInput}
          disabled={!isActive}
        />
      )}
    </>
  );
};

export default SpellSequence;
