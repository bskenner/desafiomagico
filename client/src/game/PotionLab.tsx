import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAudio } from '@/lib/stores/useAudio';
import { useGameResources } from '@/lib/stores/useGameResources';
import { usePotionLab } from '@/lib/stores/usePotionLab';

interface PotionLabProps {
  onClose: () => void;
}

const PIXEL_FONT = "'Press Start 2P', cursive";

// Cores primárias disponíveis nas garrafinhas
interface PrimaryColor {
  id: string;
  name: string;
  hex: string;
}

const PRIMARIES: PrimaryColor[] = [
  { id: 'vermelho', name: 'VERMELHO', hex: '#e03131' },
  { id: 'amarelo', name: 'AMARELO', hex: '#ffd43b' },
  { id: 'azul', name: 'AZUL', hex: '#3b82f6' },
];

// Tabela de misturas (mistura de tintas): amarelo + azul = verde, etc.
interface MixResult {
  name: string;
  hex: string;
}

const MIXES: Record<string, MixResult> = {
  'amarelo+azul': { name: 'VERDE', hex: '#37b24d' },
  'amarelo+vermelho': { name: 'LARANJA', hex: '#f76707' },
  'azul+vermelho': { name: 'ROXO', hex: '#9c36b5' },
};

// Chave ordenada da dupla, ex.: mixKey('azul','amarelo') = 'amarelo+azul'
const mixKey = (a: string, b: string) => [a, b].sort().join('+');

const CHALLENGE_TARGETS = Object.keys(MIXES);

type Mode = 'discover' | 'challenge';
type Phase = 'pick' | 'mixing' | 'result';

const PotionLab: React.FC<PotionLabProps> = ({ onClose }) => {
  const { playSuccess, playHit } = useAudio();
  const { addGold } = useGameResources();
  const { discovered, challengeWins, addDiscovery, addChallengeWin } = usePotionLab();

  // O coração do jogo é ACERTAR a mistura: abre direto no Desafio.
  const [mode, setMode] = useState<Mode>('challenge');
  const [phase, setPhase] = useState<Phase>('pick');
  const [slots, setSlots] = useState<PrimaryColor[]>([]);
  const [highlighted, setHighlighted] = useState(0);
  const [result, setResult] = useState<{ name: string; hex: string; isNew: boolean; win?: boolean } | null>(null);
  const [targetKey, setTargetKey] = useState<string>(
    () => CHALLENGE_TARGETS[Math.floor(Math.random() * CHALLENGE_TARGETS.length)]
  );
  const timeoutRef = useRef<number | null>(null);

  const target = MIXES[targetKey];

  // Sorteia um novo desafio, sempre diferente do atual
  const nextTarget = () => {
    const others = CHALLENGE_TARGETS.filter((k) => k !== targetKey);
    setTargetKey(others[Math.floor(Math.random() * others.length)]);
  };

  const resetMix = (newChallenge: boolean) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setSlots([]);
    setResult(null);
    setPhase('pick');
    if (newChallenge) nextTarget();
  };

  const switchMode = (m: Mode) => {
    if (m === mode) return;
    setMode(m);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setSlots([]);
    setResult(null);
    setPhase('pick');
  };

  // Despeja uma garrafinha no caldeirão. Com duas, a mistura acontece sozinha.
  const pour = (color: PrimaryColor) => {
    if (phase !== 'pick') return;
    const newSlots = [...slots, color];
    setSlots(newSlots);

    if (newSlots.length === 2) {
      setPhase('mixing');
      timeoutRef.current = window.setTimeout(() => {
        const [a, b] = newSlots;
        const key = mixKey(a.id, b.id);
        const mixed = MIXES[key];

        if (mixed) {
          const isNew = !usePotionLab.getState().discovered.includes(key);
          if (isNew) addDiscovery(key);

          if (mode === 'challenge') {
            const win = key === targetKey;
            setResult({ ...mixed, isNew, win });
            if (win) {
              addChallengeWin();
              addGold(2);
              playSuccess();
            } else {
              playHit();
            }
          } else {
            setResult({ ...mixed, isNew });
            playSuccess();
          }
        } else {
          // Mesma cor duas vezes: continua a mesma cor (também é aprendizado!)
          setResult({ name: a.name, hex: a.hex, isNew: false, win: mode === 'challenge' ? false : undefined });
          if (mode === 'challenge') playHit();
          else playSuccess();
        }
        setPhase('result');
      }, 1100);
    }
  };

  // Limpa o timeout ao fechar
  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  // Teclado: setas escolhem a garrafinha, ENTER/1-2-3 despejam, ESC volta.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        e.preventDefault();
        return;
      }
      // TAB alterna entre Desafio e Descobrir (igual à Vendinha)
      if (e.key === 'Tab') {
        switchMode(mode === 'challenge' ? 'discover' : 'challenge');
        e.preventDefault();
        return;
      }
      if (phase === 'result') {
        if (e.key === 'Enter' || e.key === ' ') {
          resetMix(mode === 'challenge' && result?.win === true);
          e.preventDefault();
        }
        return;
      }
      if (phase !== 'pick') return;

      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        setHighlighted((h) => (h + delta + PRIMARIES.length) % PRIMARIES.length);
        e.preventDefault();
      } else if (e.key === 'Enter' || e.key === ' ') {
        pour(PRIMARIES[highlighted]);
        e.preventDefault();
      } else if (e.key === '1' || e.key === '2' || e.key === '3') {
        pour(PRIMARIES[Number(e.key) - 1]);
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, highlighted, slots, mode, targetKey, result]);

  // Cor do líquido do caldeirão em cada fase
  const liquidColor = useMemo(() => {
    if (phase === 'result' && result) return result.hex;
    if (slots.length === 1) return slots[0].hex;
    if (phase === 'mixing' && slots.length === 2) return slots[1].hex;
    return '#7048a8';
  }, [phase, result, slots]);

  const discoveredCount = Object.keys(MIXES).filter((k) => discovered.includes(k)).length;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-3 z-50 overflow-auto"
      style={{
        background: 'radial-gradient(circle, #1b3a2d 0%, #0c1f14 100%)',
        fontFamily: PIXEL_FONT,
        imageRendering: 'pixelated',
      }}
    >
      <div
        className="w-full max-w-2xl flex flex-col"
        style={{
          background: 'white',
          border: '6px solid #6b7280',
          borderRadius: '8px',
          boxShadow: '4px 4px 0px rgba(0,0,0,0.5)',
          maxHeight: '94vh',
        }}
      >
        {/* Cabeçalho */}
        <div
          className="potion-lab-header"
          style={{
            background: 'linear-gradient(180deg, #63e6be 0%, #0ca678 100%)',
            color: 'white',
            padding: '12px 16px',
            borderBottom: '4px solid #087f5b',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2 style={{ fontSize: '13px', fontFamily: PIXEL_FONT, textShadow: '2px 2px 0 #000' }}>
            🧪 Poções de Cores
          </h2>
          <button
            onClick={onClose}
            aria-label="Fechar"
            style={{
              background: 'white',
              color: 'black',
              border: '3px solid #087f5b',
              borderRadius: '4px',
              padding: '6px 10px',
              fontFamily: PIXEL_FONT,
              fontSize: '10px',
              cursor: 'pointer',
              boxShadow: '2px 2px 0 rgba(0,0,0,0.5)',
            }}
          >
            ✕ Voltar
          </button>
        </div>

        <div style={{ padding: '14px', overflowY: 'auto' }}>
          {/* Seletor de modo */}
          <div className="flex justify-center gap-2 mb-3">
            {([
              { id: 'challenge' as Mode, label: 'Desafio', color: '#ffd43b', border: '#f08c00' },
              { id: 'discover' as Mode, label: 'Descobrir', color: '#63e6be', border: '#0ca678' },
            ]).map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => switchMode(m.id)}
                  style={{
                    background: active ? m.color : 'white',
                    color: active ? '#1a1a1a' : '#4b5563',
                    border: `3px solid ${active ? m.border : '#9ca3af'}`,
                    borderRadius: '6px',
                    padding: '8px 14px',
                    fontFamily: PIXEL_FONT,
                    fontSize: '9px',
                    cursor: 'pointer',
                    boxShadow: active ? '2px 2px 0 rgba(0,0,0,0.35)' : 'none',
                  }}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Pergunta do desafio ou instrução */}
          <div
            style={{
              textAlign: 'center',
              fontSize: '11px',
              color: '#1a1a1a',
              marginBottom: '12px',
              lineHeight: 1.8,
              minHeight: '36px',
            }}
          >
            {mode === 'challenge' ? (
              <>
                Faça a poção{' '}
                <span
                  style={{
                    background: target.hex,
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    textShadow: '1px 1px 0 rgba(0,0,0,0.6)',
                    border: '2px solid rgba(0,0,0,0.3)',
                  }}
                >
                  {target.name}
                </span>
                ! Quais 2 cores primárias você mistura?
              </>
            ) : (
              <>Misture 2 cores primárias e descubra a cor secundária!</>
            )}
          </div>

          {/* Vagas da mistura */}
          <div className="flex justify-center items-center gap-2 mb-3" style={{ fontSize: '12px' }}>
            {[0, 1].map((i) => (
              <React.Fragment key={i}>
                {i === 1 && <span style={{ color: '#1a1a1a' }}>+</span>}
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '8px',
                    border: '3px dashed #9ca3af',
                    background: slots[i] ? slots[i].hex : '#f3f4f6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#9ca3af',
                    transition: 'background 0.3s',
                  }}
                >
                  {!slots[i] && '?'}
                </div>
              </React.Fragment>
            ))}
            <span style={{ color: '#1a1a1a' }}>=</span>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '8px',
                border: '3px solid #4b5563',
                background: phase === 'result' && result ? result.hex : '#e5e7eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#9ca3af',
                transition: 'background 0.4s',
              }}
            >
              {phase !== 'result' && '?'}
            </div>
          </div>

          {/* Caldeirão */}
          <div className="flex flex-col items-center mb-3">
            <div
              style={{
                width: '150px',
                height: '96px',
                background: '#343a40',
                borderRadius: '0 0 70px 70px',
                border: '4px solid #1a1e21',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '4px 4px 0 rgba(0,0,0,0.35)',
              }}
            >
              {/* Líquido */}
              <div
                style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  right: '10px',
                  bottom: '18px',
                  borderRadius: '0 0 60px 60px',
                  background: liquidColor,
                  transition: 'background 0.6s',
                }}
              />
              {/* Bolhas durante a mistura */}
              {phase === 'mixing' && (
                <>
                  <div className="animate-bounce" style={{ position: 'absolute', top: '18px', left: '30%', width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(255,255,255,0.7)' }} />
                  <div className="animate-bounce" style={{ position: 'absolute', top: '26px', left: '55%', width: '9px', height: '9px', borderRadius: '50%', background: 'rgba(255,255,255,0.6)', animationDelay: '0.15s' }} />
                  <div className="animate-bounce" style={{ position: 'absolute', top: '14px', left: '70%', width: '7px', height: '7px', borderRadius: '50%', background: 'rgba(255,255,255,0.5)', animationDelay: '0.3s' }} />
                </>
              )}
            </div>

            {/* Mensagem do resultado */}
            <div style={{ minHeight: '58px', textAlign: 'center', marginTop: '10px' }}>
              {phase === 'mixing' && (
                <p style={{ fontSize: '10px', color: '#4b5563' }}>Misturando...</p>
              )}
              {phase === 'result' && result && (
                <>
                  <p
                    style={{
                      fontSize: '16px',
                      color: result.hex,
                      textShadow: '1px 1px 0 rgba(0,0,0,0.35)',
                      marginBottom: '6px',
                    }}
                  >
                    {slots[0].id === slots[1].id ? `Continua ${result.name}!` : `${result.name}!`}
                  </p>
                  <p style={{ fontSize: '8px', color: '#4b5563', marginBottom: '6px' }}>
                    {slots[0].id === slots[1].id
                      ? 'Cor igual não muda: continua uma cor primária!'
                      : `${result.name} é uma cor secundária!`}
                  </p>
                  {mode === 'challenge' ? (
                    result.win ? (
                      <p style={{ fontSize: '9px', color: '#2f9e44' }}>🎉 Acertou! +2 moedas!</p>
                    ) : (
                      <p style={{ fontSize: '9px', color: '#e8590c' }}>
                        Quase! A poção {target.name} usa outras cores. Tente de novo!
                      </p>
                    )
                  ) : (
                    result.isNew && <p style={{ fontSize: '9px', color: '#0ca678' }}>✨ Mistura nova descoberta!</p>
                  )}
                  <button
                    onClick={() => resetMix(mode === 'challenge' && result.win === true)}
                    style={{
                      marginTop: '8px',
                      background: 'linear-gradient(180deg, #63e6be 0%, #0ca678 100%)',
                      color: 'white',
                      border: '3px solid #087f5b',
                      borderRadius: '6px',
                      padding: '8px 14px',
                      fontFamily: PIXEL_FONT,
                      fontSize: '9px',
                      cursor: 'pointer',
                      boxShadow: '2px 2px 0 rgba(0,0,0,0.4)',
                      textShadow: '1px 1px 0 rgba(0,0,0,0.4)',
                    }}
                  >
                    {mode === 'challenge'
                      ? result.win
                        ? '▶ Novo Desafio'
                        : '▶ Tentar de Novo'
                      : '▶ Misturar de Novo'}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Garrafinhas */}
          <div style={{ fontSize: '9px', color: '#1a1a1a', textAlign: 'center', marginBottom: '8px' }}>
            Cores Primárias:
          </div>
          <div className="flex justify-center gap-4 mb-3">
            {PRIMARIES.map((c, i) => {
              const disabled = phase !== 'pick';
              const isHighlighted = phase === 'pick' && highlighted === i;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setHighlighted(i);
                    pour(c);
                  }}
                  disabled={disabled}
                  aria-label={`Garrafinha ${c.name}`}
                  style={{
                    background: 'white',
                    border: `4px solid ${isHighlighted ? '#f08c00' : '#9ca3af'}`,
                    borderRadius: '8px',
                    padding: '10px 12px',
                    cursor: disabled ? 'default' : 'pointer',
                    opacity: disabled ? 0.55 : 1,
                    boxShadow: isHighlighted ? '0 0 10px 2px #ffd43b, 2px 2px 0 rgba(0,0,0,0.35)' : '2px 2px 0 rgba(0,0,0,0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'transform 0.15s',
                    transform: isHighlighted ? 'scale(1.06)' : 'scale(1)',
                  }}
                >
                  {/* Garrafa em pixel-art simples */}
                  <div style={{ width: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '10px', height: '8px', background: '#adb5bd', border: '2px solid #495057' }} />
                    <div
                      style={{
                        width: '30px',
                        height: '34px',
                        background: c.hex,
                        border: '3px solid #495057',
                        borderRadius: '4px 4px 8px 8px',
                      }}
                    />
                  </div>
                  <span style={{ fontFamily: PIXEL_FONT, fontSize: '7px', color: '#1a1a1a' }}>{c.name}</span>
                </button>
              );
            })}
          </div>

          {/* Livro de misturas descobertas */}
          <div
            style={{
              background: '#f3f4f6',
              border: '4px solid #6b7280',
              borderRadius: '8px',
              padding: '10px',
              boxShadow: '3px 3px 0 rgba(0,0,0,0.25)',
            }}
          >
            <div style={{ fontSize: '9px', color: '#1a1a1a', textAlign: 'center', marginBottom: '8px' }}>
              📖 Cores Secundárias: {discoveredCount} de {CHALLENGE_TARGETS.length}
              {challengeWins > 0 && <> • 🏆 {challengeWins} desafios</>}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {CHALLENGE_TARGETS.map((key) => {
                const known = discovered.includes(key);
                const [aId, bId] = key.split('+');
                const a = PRIMARIES.find((p) => p.id === aId)!;
                const b = PRIMARIES.find((p) => p.id === bId)!;
                const mix = MIXES[key];
                const Swatch = ({ hex, hidden }: { hex: string; hidden?: boolean }) => (
                  <span
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '4px',
                      background: hidden ? '#d1d5db' : hex,
                      border: '2px solid #4b5563',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '8px',
                      color: '#6b7280',
                    }}
                  >
                    {hidden ? '?' : ''}
                  </span>
                );
                return (
                  <div
                    key={key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: 'white',
                      border: '3px solid #9ca3af',
                      borderRadius: '6px',
                      padding: '5px 8px',
                      fontSize: '8px',
                      color: '#1a1a1a',
                    }}
                  >
                    <Swatch hex={a.hex} />
                    <span>+</span>
                    <Swatch hex={b.hex} />
                    <span>=</span>
                    <Swatch hex={mix.hex} hidden={!known} />
                    <span style={{ color: known ? mix.hex : '#9ca3af' }}>
                      {known ? mix.name : '???'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p
            style={{
              fontSize: '8px',
              color: '#0ca678',
              textAlign: 'center',
              marginTop: '12px',
              lineHeight: 1.6,
            }}
          >
            Toque nas garrafinhas ou use as setas ← → e ENTER para despejar.
            TAB troca o modo. ESC volta ao jogo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PotionLab;
