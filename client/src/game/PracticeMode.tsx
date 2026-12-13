import React, { useState, useEffect } from 'react';
import SpellSequence from './SpellSequence';
import {
  useLearningProgress,
  ALL_LETTERS,
  ALL_DIGITS,
  MASTERY_THRESHOLD,
  TOTAL_LETTERS,
  TOTAL_DIGITS,
} from '@/lib/stores/useLearningProgress';
import { useAudio } from '@/lib/stores/useAudio';
import { useSettings } from '@/lib/stores/useSettings';

interface PracticeModeProps {
  onClose: () => void;
}

const PIXEL_FONT = "'Press Start 2P', cursive";

type Difficulty = 'easy' | 'medium' | 'hard';

const DIFFICULTIES: { id: Difficulty; label: string; color: string; border: string }[] = [
  { id: 'easy', label: 'Fácil', color: '#51cf66', border: '#2f9e44' },
  { id: 'medium', label: 'Médio', color: '#ffd43b', border: '#f08c00' },
  { id: 'hard', label: 'Difícil', color: '#ff6b6b', border: '#c92a2a' },
];

const PracticeMode: React.FC<PracticeModeProps> = ({ onClose }) => {
  const { playSuccess } = useAudio();
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [round, setRound] = useState(0);
  const [stars, setStars] = useState(0);

  // Recalcula a cada render (o store notifica mudanças via hook)
  const masteredLetters = useLearningProgress((s) => s.getMasteredCount('letters'));
  const masteredNumbers = useLearningProgress((s) => s.getMasteredCount('numbers'));
  const letterStats = useLearningProgress((s) => s.letterStats);
  const { letterCase, toggleLetterCase } = useSettings();

  const letterPct = Math.round((masteredLetters / TOTAL_LETTERS) * 100);
  const practicingLetters = ALL_LETTERS.filter((char) => {
    const correct = letterStats[char]?.correct ?? 0;
    return correct > 0 && correct < MASTERY_THRESHOLD;
  }).length;
  const practicingNumbers = ALL_DIGITS.filter((char) => {
    const correct = letterStats[char]?.correct ?? 0;
    return correct > 0 && correct < MASTERY_THRESHOLD;
  }).length;

  const handleComplete = (success: boolean, perfect: boolean) => {
    if (success) {
      setStars((s) => s + (perfect ? 2 : 1));
      playSuccess();
    }
    // Sempre gera uma nova rodada — prática sem fim, sem perder
    setRound((r) => r + 1);
  };

  const changeDifficulty = (d: Difficulty) => {
    setDifficulty(d);
    setRound((r) => r + 1); // remonta o SpellSequence com a nova dificuldade
  };

  // Navegação só por teclado — sem mouse. As setas ← → trocam a dificuldade e
  // ESC volta ao jogo. Não usamos números aqui porque no modo difícil a criança
  // precisa digitar dígitos, o que entraria em conflito.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        e.preventDefault();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const idx = DIFFICULTIES.findIndex((x) => x.id === difficulty);
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const next =
          DIFFICULTIES[(idx + delta + DIFFICULTIES.length) % DIFFICULTIES.length];
        changeDifficulty(next.id);
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [difficulty, onClose]);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-3 z-50 overflow-auto"
      style={{
        background: 'radial-gradient(circle, #2d1b4e 0%, #1a0033 100%)',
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
        {/* Header */}
        <div
          className="practice-mode-header"
          style={{
            background: 'linear-gradient(180deg, #b794f6 0%, #805ad5 100%)',
            color: 'white',
            padding: '12px 16px',
            borderBottom: '4px solid #44337a',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2 style={{ fontSize: '13px', fontFamily: PIXEL_FONT, textShadow: '2px 2px 0 #000' }}>
            ✏️ Treinar Letras
          </h2>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={toggleLetterCase}
              aria-label={
                letterCase === 'lower'
                  ? 'Mudar para letras MAIÚSCULAS'
                  : 'Mudar para letras minúsculas'
              }
              title="Alternar entre letras MAIÚSCULAS e minúsculas (ABC / abc)"
              style={{
                background: 'white',
                color: 'black',
                border: '3px solid #44337a',
                borderRadius: '4px',
                padding: '6px 10px',
                fontFamily: PIXEL_FONT,
                fontSize: '10px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '2px 2px 0 rgba(0,0,0,0.5)',
              }}
            >
              {letterCase === 'lower' ? 'abc' : 'ABC'}
            </button>
            <button
              onClick={onClose}
              aria-label="Fechar"
              style={{
                background: 'white',
                color: 'black',
                border: '3px solid #44337a',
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
        </div>

        <div style={{ padding: '14px', overflowY: 'auto' }}>
          {/* Progresso de aprendizado */}
          <div
            style={{
              background: '#f3f4f6',
              border: '4px solid #6b7280',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '14px',
              boxShadow: '3px 3px 0 rgba(0,0,0,0.25)',
            }}
          >
            <div
              style={{
                fontSize: '13px',
                color: '#1a1a1a',
                textAlign: 'center',
                marginBottom: '10px',
                lineHeight: 1.6,
              }}
            >
              Você já conhece <span style={{ color: '#805ad5' }}>{masteredLetters} de {TOTAL_LETTERS}</span> letras!
            </div>
            <div
              style={{
                width: '100%',
                height: '14px',
                background: '#2a2a2a',
                border: '2px solid #6b7280',
                borderRadius: '2px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${letterPct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #51cf66, #2f9e44)',
                  transition: 'width 0.5s',
                }}
              />
            </div>
            <div
              style={{
                fontSize: '11px',
                color: '#4b5563',
                textAlign: 'center',
                marginTop: '8px',
              }}
            >
              {masteredNumbers} de {TOTAL_DIGITS} números • ⭐ {stars} estrelas
            </div>
            <div
              style={{
                marginTop: '8px',
                padding: '8px',
                borderRadius: '4px',
                background: '#fff8dc',
                border: '2px solid #f0b429',
                color: '#5b3b00',
                textAlign: 'center',
                fontSize: '12px',
                lineHeight: 1.6,
              }}
              aria-live="polite"
            >
              ⭐ Praticando: {practicingLetters} letras · 🔢 {practicingNumbers} números
            </div>
          </div>

          {/* Seletor de dificuldade */}
          <div className="flex justify-center gap-2 mb-4">
            {DIFFICULTIES.map((d) => {
              const active = difficulty === d.id;
              return (
                <button
                  key={d.id}
                  onClick={() => changeDifficulty(d.id)}
                  style={{
                    background: active ? d.color : 'white',
                    color: active ? '#1a1a1a' : '#4b5563',
                    border: `3px solid ${active ? d.border : '#9ca3af'}`,
                    borderRadius: '6px',
                    padding: '8px 14px',
                    fontFamily: PIXEL_FONT,
                    fontSize: '9px',
                    cursor: 'pointer',
                    boxShadow: active ? '2px 2px 0 rgba(0,0,0,0.35)' : 'none',
                  }}
                >
                  {d.label}
                </button>
              );
            })}
          </div>

          {/* Área de prática — sem cronômetro, sem perder */}
          <SpellSequence
            key={round}
            difficulty={difficulty}
            practiceMode
            onComplete={handleComplete}
          />

          <p
            style={{
              fontSize: '8px',
              color: '#a78bda',
              textAlign: 'center',
              marginTop: '14px',
              lineHeight: 1.6,
            }}
          >
            Digite as letras no seu tempo. Use as setas ← → para trocar a
            dificuldade e ESC para voltar. Cada acerto te ensina uma letra nova!
          </p>
        </div>
      </div>
    </div>
  );
};

export default PracticeMode;
