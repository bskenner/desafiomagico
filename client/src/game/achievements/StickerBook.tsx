import React, { useState, useEffect } from 'react';
import {
  Achievement,
  AchievementCategory,
  StickerData,
  achievements,
  stickers,
} from './AchievementTypes';
import { useAchievements } from '../../lib/stores/useAchievements';
import {
  useLearningProgress,
  TOTAL_LETTERS,
  TOTAL_DIGITS,
} from '../../lib/stores/useLearningProgress';
import { toast } from 'sonner';
import { PixelCoinIcon } from '../RetroUI';

interface StickerBookProps {
  onClose: () => void;
}

const PIXEL_FONT = "'Press Start 2P', cursive";
const DIALOG_BORDER = '6px solid #6b7280';
const DIALOG_SHADOW = '4px 4px 0px rgba(0,0,0,0.5)';

const CATEGORIES: { id: AchievementCategory; label: string; emoji: string }[] = [
  { id: 'letters', label: 'Letras', emoji: 'A' },
  { id: 'numbers', label: 'Números', emoji: '1' },
  { id: 'spells', label: 'Feitiços', emoji: '✦' },
  { id: 'battles', label: 'Batalhas', emoji: '⚔' },
  { id: 'exploration', label: 'Explorar', emoji: '★' },
];

const RARITY: Record<string, { label: string; color: string; border: string }> = {
  common:    { label: 'Comum',    color: '#9ca3af', border: '#4b5563' },
  uncommon:  { label: 'Incomum',  color: '#4ade80', border: '#166534' },
  rare:      { label: 'Rara',     color: '#60a5fa', border: '#1e40af' },
  legendary: { label: 'Lendária', color: '#fbbf24', border: '#92400e' },
};

const StickerBook: React.FC<StickerBookProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<AchievementCategory>('letters');
  const [selectedSticker, setSelectedSticker] = useState<StickerData | null>(null);

  const {
    getUnlockedStickers,
    getCompletedAchievements,
    isStickerUnlocked,
    getAchievementProgress,
    claimAchievementReward,
  } = useAchievements();

  const masteredLetters = useLearningProgress((s) => s.getMasteredCount('letters'));
  const masteredNumbers = useLearningProgress((s) => s.getMasteredCount('numbers'));

  const unlockedStickers = getUnlockedStickers();
  const completedAchievements = getCompletedAchievements();

  const achievementsByCategory = achievements.reduce((acc, a) => {
    (acc[a.category] = acc[a.category] || []).push(a);
    return acc;
  }, {} as Record<AchievementCategory, Achievement[]>);

  const stickersByCategory = stickers.reduce((acc, s) => {
    const ach = achievements.find((a) => a.id === s.achievementId);
    if (ach) (acc[ach.category] = acc[ach.category] || []).push(s);
    return acc;
  }, {} as Record<AchievementCategory, StickerData[]>);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose();
      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        const idx = parseInt(e.key) - 1;
        if (idx < CATEGORIES.length) setActiveTab(CATEGORIES[idx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleClaim = (id: string) => {
    claimAchievementReward(id);
    toast.success('Recompensa recebida!');
  };

  const currentStickers = stickersByCategory[activeTab] || [];
  const currentAchievements = achievementsByCategory[activeTab] || [];

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-3 z-50"
      style={{
        background: 'rgba(26, 0, 51, 0.85)',
        fontFamily: PIXEL_FONT,
        imageRendering: 'pixelated',
      }}
    >
      <div
        className="w-full max-w-4xl flex flex-col"
        style={{
          background: 'white',
          border: DIALOG_BORDER,
          borderRadius: '8px',
          boxShadow: DIALOG_SHADOW,
          maxHeight: '92vh',
        }}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(180deg, #ffd66e 0%, #ffaa33 100%)',
            color: '#3a1810',
            padding: '12px 16px',
            borderBottom: '4px solid #6b3410',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2 style={{ fontSize: '14px', fontFamily: PIXEL_FONT, textShadow: '1px 1px 0 #fff' }}>
            ★ Livro de Figurinhas ★
          </h2>
          <button
            onClick={onClose}
            aria-label="Fechar"
            style={{
              background: 'white',
              color: 'black',
              border: '3px solid #6b3410',
              borderRadius: '4px',
              padding: '6px 10px',
              fontFamily: PIXEL_FONT,
              fontSize: '10px',
              cursor: 'pointer',
              boxShadow: '2px 2px 0 rgba(0,0,0,0.5)',
            }}
          >
            ✕ Esc
          </button>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            padding: '8px',
            background: '#e5e7eb',
            borderBottom: '4px solid #6b7280',
            overflowX: 'auto',
          }}
        >
          {CATEGORIES.map((cat, i) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  background: isActive ? 'white' : 'rgba(255,255,255,0.5)',
                  border: isActive ? '3px solid #1a1a1a' : '3px solid #9ca3af',
                  borderBottom: isActive ? 'none' : '3px solid #9ca3af',
                  color: 'black',
                  padding: '8px 10px',
                  fontFamily: PIXEL_FONT,
                  fontSize: '9px',
                  cursor: 'pointer',
                  borderRadius: '4px 4px 0 0',
                  flexShrink: 0,
                  boxShadow: isActive ? 'none' : '2px 2px 0 rgba(0,0,0,0.3)',
                }}
              >
                <span style={{ marginRight: '4px', fontWeight: 'bold' }}>{cat.emoji}</span>
                {cat.label} <span style={{ opacity: 0.5, fontSize: '7px' }}>({i + 1})</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex flex-1 overflow-hidden" style={{ minHeight: '400px' }}>
          {/* LEFT — stickers grid + achievements */}
          <div className="flex-1 overflow-y-auto" style={{ padding: '12px' }}>
            {/* Banner de progresso de aprendizado (só nas abas de letras/números) */}
            {(activeTab === 'letters' || activeTab === 'numbers') && (() => {
              const isLetters = activeTab === 'letters';
              const mastered = isLetters ? masteredLetters : masteredNumbers;
              const total = isLetters ? TOTAL_LETTERS : TOTAL_DIGITS;
              const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
              return (
                <div
                  style={{
                    background: 'linear-gradient(180deg, #ede9fe 0%, #ddd6fe 100%)',
                    border: '3px solid #805ad5',
                    borderRadius: '6px',
                    padding: '10px 12px',
                    marginBottom: '14px',
                    boxShadow: '2px 2px 0 rgba(0,0,0,0.25)',
                  }}
                >
                  <div style={{ fontSize: '9px', color: '#44337a', textAlign: 'center', lineHeight: 1.6, marginBottom: '8px' }}>
                    Você já conhece <span style={{ color: '#6b21a8' }}>{mastered} de {total}</span> {isLetters ? 'letras' : 'números'}! {mastered > 0 ? '🎉' : ''}
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: '10px',
                      background: '#2a2a2a',
                      border: '2px solid #6b7280',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #a855f7, #6b21a8)',
                        transition: 'width 0.5s',
                      }}
                    />
                  </div>
                </div>
              );
            })()}

            {/* Stickers */}
            <div
              style={{
                fontSize: '10px',
                marginBottom: '10px',
                color: '#1a1a1a',
              }}
            >
              ▼ Figurinhas Colecionadas
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
                gap: '8px',
                marginBottom: '20px',
              }}
            >
              {currentStickers.length === 0 && (
                <div style={{ gridColumn: '1 / -1', fontSize: '9px', color: '#6b7280', padding: '20px', textAlign: 'center' }}>
                  Nenhuma figurinha nesta categoria ainda
                </div>
              )}
              {currentStickers.map((sticker) => {
                const unlocked = isStickerUnlocked(sticker.id);
                const rarity = RARITY[sticker.rarity] || RARITY.common;
                return (
                  <button
                    key={sticker.id}
                    onClick={() => unlocked && setSelectedSticker(sticker)}
                    disabled={!unlocked}
                    style={{
                      background: unlocked ? 'white' : '#2a2a2a',
                      border: `4px solid ${unlocked ? rarity.border : '#1a1a1a'}`,
                      borderRadius: '6px',
                      padding: '6px',
                      cursor: unlocked ? 'pointer' : 'not-allowed',
                      boxShadow: '2px 2px 0 rgba(0,0,0,0.4)',
                      position: 'relative',
                      aspectRatio: '1',
                      opacity: unlocked ? 1 : 0.7,
                    }}
                  >
                    {unlocked ? (
                      <>
                        <div
                          dangerouslySetInnerHTML={{ __html: sticker.image }}
                          style={{ width: '100%', height: '100%' }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            top: '-6px',
                            right: '-6px',
                            background: rarity.color,
                            color: 'black',
                            border: `2px solid ${rarity.border}`,
                            borderRadius: '50%',
                            width: '20px',
                            height: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '9px',
                            fontFamily: PIXEL_FONT,
                          }}
                        >
                          {sticker.rarity.charAt(0).toUpperCase()}
                        </span>
                      </>
                    ) : (
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#6b7280',
                          fontSize: '24px',
                          fontFamily: PIXEL_FONT,
                        }}
                      >
                        ?
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Achievements */}
            <div style={{ fontSize: '10px', marginBottom: '10px', color: '#1a1a1a' }}>
              ▼ Missões
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {currentAchievements.map((a) => {
                const progress = getAchievementProgress(a.id);
                const completed = progress >= a.requiredCount;
                const canClaim = completed && !!a.reward;
                const pct = Math.min(100, (progress / a.requiredCount) * 100);
                return (
                  <div
                    key={a.id}
                    style={{
                      background: completed ? '#fef9c3' : 'white',
                      border: `3px solid ${completed ? '#ca8a04' : '#9ca3af'}`,
                      borderRadius: '6px',
                      padding: '10px',
                      boxShadow: '2px 2px 0 rgba(0,0,0,0.3)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        dangerouslySetInnerHTML={{ __html: a.icon }}
                        style={{ width: '32px', height: '32px', flexShrink: 0 }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <span style={{ fontSize: '9px', color: 'black' }}>{a.name}</span>
                          <span style={{ fontSize: '8px', color: '#4b5563' }}>
                            {progress}/{a.requiredCount}
                          </span>
                        </div>
                        <p style={{ fontSize: '7px', color: '#6b7280', marginBottom: '4px', lineHeight: 1.4 }}>
                          {a.description}
                        </p>
                        <div
                          style={{
                            width: '100%',
                            height: '8px',
                            background: '#2a2a2a',
                            border: '2px solid #6b7280',
                          }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: '100%',
                              background: completed ? '#fbbf24' : '#60a5fa',
                              transition: 'width 0.5s',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    {a.reward && (
                      <div
                        style={{
                          marginTop: '8px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '8px',
                          color: '#3a1810',
                        }}
                      >
                        <span>
                          Prêmio:
                          {a.reward.gold ? ` ${a.reward.gold}🪙` : ''}
                          {a.reward.mana ? ` ${a.reward.mana}💧` : ''}
                          {a.reward.item ? ` ${a.reward.item}` : ''}
                        </span>
                        {canClaim && (
                          <button
                            onClick={() => handleClaim(a.id)}
                            style={{
                              background: '#fbbf24',
                              border: '3px solid #92400e',
                              padding: '4px 8px',
                              fontFamily: PIXEL_FONT,
                              fontSize: '8px',
                              cursor: 'pointer',
                              color: '#3a1810',
                              boxShadow: '2px 2px 0 rgba(0,0,0,0.4)',
                            }}
                          >
                            Receber
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT — details panel */}
          <div
            className="overflow-y-auto"
            style={{
              width: '34%',
              minWidth: '220px',
              padding: '12px',
              background: '#f3f4f6',
              borderLeft: '4px solid #6b7280',
            }}
          >
            {selectedSticker ? (
              <div style={{ textAlign: 'center', fontFamily: PIXEL_FONT }}>
                <div style={{ fontSize: '11px', marginBottom: '12px', color: 'black' }}>
                  {selectedSticker.name}
                </div>
                <div
                  dangerouslySetInnerHTML={{ __html: selectedSticker.image }}
                  style={{
                    width: '70%',
                    margin: '0 auto 12px',
                    background: 'white',
                    border: `4px solid ${(RARITY[selectedSticker.rarity] || RARITY.common).border}`,
                    borderRadius: '6px',
                    padding: '8px',
                  }}
                />
                <div
                  style={{
                    display: 'inline-block',
                    background: (RARITY[selectedSticker.rarity] || RARITY.common).color,
                    color: 'black',
                    border: `3px solid ${(RARITY[selectedSticker.rarity] || RARITY.common).border}`,
                    padding: '4px 8px',
                    fontSize: '9px',
                  }}
                >
                  {(RARITY[selectedSticker.rarity] || RARITY.common).label}
                </div>
                {selectedSticker.collectedDate && (
                  <p style={{ fontSize: '8px', color: '#4b5563', marginTop: '10px' }}>
                    Coletada em:{' '}
                    {new Date(selectedSticker.collectedDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            ) : (
              <div style={{ fontFamily: PIXEL_FONT }}>
                <div style={{ fontSize: '10px', marginBottom: '12px', color: 'black', textAlign: 'center' }}>
                  Coleção Total
                </div>
                <div
                  style={{
                    background: 'white',
                    border: '4px solid #6b7280',
                    borderRadius: '6px',
                    padding: '12px',
                    fontSize: '9px',
                    color: '#1a1a1a',
                    boxShadow: '3px 3px 0 rgba(0,0,0,0.3)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span>Figurinhas:</span>
                    <span>{unlockedStickers.length}/{stickers.length}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span>Missões:</span>
                    <span>{completedAchievements.length}/{achievements.length}</span>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: '10px',
                      background: '#2a2a2a',
                      border: '2px solid #6b7280',
                    }}
                  >
                    <div
                      style={{
                        width: `${(unlockedStickers.length / stickers.length) * 100}%`,
                        height: '100%',
                        background: '#a855f7',
                      }}
                    />
                  </div>
                  <p style={{ fontSize: '8px', textAlign: 'center', marginTop: '6px', color: '#4b5563' }}>
                    {Math.round((unlockedStickers.length / stickers.length) * 100)}% completo
                  </p>
                </div>

                <p
                  style={{
                    fontSize: '8px',
                    marginTop: '16px',
                    color: '#6b7280',
                    textAlign: 'center',
                    lineHeight: 1.5,
                  }}
                >
                  Clique numa figurinha desbloqueada para ver detalhes!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickerBook;
