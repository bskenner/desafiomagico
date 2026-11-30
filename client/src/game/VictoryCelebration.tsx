import React, { useEffect, useState } from 'react';
import { useAudio } from '@/lib/stores/useAudio';

interface VictoryCelebrationProps {
  goldEarned: number;
  isBoss: boolean;
  stars: number;
  onContinue: () => void;
}

const PixelTrophy: React.FC<{ size?: number }> = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ imageRendering: 'pixelated' }}>
    <rect x="8" y="4" width="24" height="4" fill="#ffd700" />
    <rect x="8" y="8" width="2" height="14" fill="#ffaa00" />
    <rect x="30" y="8" width="2" height="14" fill="#ffaa00" />
    <rect x="10" y="8" width="20" height="14" fill="#ffd700" />
    <rect x="12" y="10" width="16" height="10" fill="#ffeb3b" />
    <rect x="14" y="12" width="2" height="2" fill="#fff" />
    <rect x="4" y="10" width="4" height="6" fill="#ffaa00" />
    <rect x="32" y="10" width="4" height="6" fill="#ffaa00" />
    <rect x="16" y="22" width="8" height="4" fill="#ffaa00" />
    <rect x="12" y="26" width="16" height="4" fill="#cd7f32" />
    <rect x="10" y="30" width="20" height="4" fill="#a0522d" />
  </svg>
);

const PixelStar: React.FC<{ filled: boolean; size?: number }> = ({ filled, size = 60 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="9" y="2" width="2" height="2" fill={filled ? '#ffd700' : '#444'} />
    <rect x="8" y="4" width="4" height="2" fill={filled ? '#ffd700' : '#444'} />
    <rect x="2" y="6" width="16" height="2" fill={filled ? '#ffd700' : '#444'} />
    <rect x="4" y="8" width="12" height="4" fill={filled ? '#ffd700' : '#444'} />
    <rect x="2" y="12" width="4" height="2" fill={filled ? '#ffaa00' : '#333'} />
    <rect x="14" y="12" width="4" height="2" fill={filled ? '#ffaa00' : '#333'} />
    <rect x="6" y="12" width="8" height="2" fill={filled ? '#ffd700' : '#444'} />
    <rect x="4" y="14" width="4" height="2" fill={filled ? '#ffaa00' : '#333'} />
    <rect x="12" y="14" width="4" height="2" fill={filled ? '#ffaa00' : '#333'} />
    <rect x="2" y="16" width="4" height="2" fill={filled ? '#ffaa00' : '#333'} />
    <rect x="14" y="16" width="4" height="2" fill={filled ? '#ffaa00' : '#333'} />
  </svg>
);

const PixelCoin: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="6" y="2" width="8" height="2" fill="#ffd700" />
    <rect x="4" y="4" width="12" height="2" fill="#ffaa00" />
    <rect x="2" y="6" width="16" height="8" fill="#ffd700" />
    <rect x="4" y="14" width="12" height="2" fill="#ffaa00" />
    <rect x="6" y="16" width="8" height="2" fill="#cd7f32" />
    <rect x="8" y="8" width="4" height="4" fill="#fff8dc" />
  </svg>
);

const VictoryCelebration: React.FC<VictoryCelebrationProps> = ({ goldEarned, isBoss, stars, onContinue }) => {
  const [showStars, setShowStars] = useState(0);
  const [showRewards, setShowRewards] = useState(false);
  const { playSuccess, playAchievement } = useAudio();
  const continueButtonRef = React.useRef<HTMLButtonElement>(null);

  useEffect(() => {
    playSuccess();
    // Animate stars filling one by one
    const timers: any[] = [];
    for (let i = 1; i <= stars; i++) {
      timers.push(setTimeout(() => {
        setShowStars(i);
        playAchievement();
      }, 400 * i));
    }
    timers.push(setTimeout(() => {
      setShowRewards(true);
      // Auto-focus continue button for keyboard accessibility
      setTimeout(() => continueButtonRef.current?.focus(), 100);
    }, 400 * stars + 300));
    return () => timers.forEach(t => clearTimeout(t));
  }, [stars, playSuccess, playAchievement]);

  // Allow Enter/Space to continue
  useEffect(() => {
    if (!showRewards) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onContinue();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showRewards, onContinue]);

  // Generate confetti positions (pre-calculated)
  const confetti = React.useMemo(() => {
    const colors = ['#ff4444', '#44ff44', '#4444ff', '#ffff44', '#ff44ff', '#44ffff', '#ff8844'];
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 6 + Math.random() * 8,
    }));
  }, []);

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={isBoss ? 'Vitória contra o Chefe!' : 'Vitória!'}
      style={{ 
        zIndex: 10000,
        background: 'radial-gradient(circle, rgba(80,30,120,0.95) 0%, rgba(20,10,40,0.98) 100%)'
      }}
    >
      {/* Confetti */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {confetti.map(c => (
          <div
            key={c.id}
            className="absolute"
            style={{
              left: `${c.left}%`,
              top: '-20px',
              width: `${c.size}px`,
              height: `${c.size}px`,
              backgroundColor: c.color,
              animation: `confettiFall ${c.duration}s linear ${c.delay}s infinite`,
              imageRendering: 'pixelated',
            }}
          />
        ))}
      </div>

      {/* Sparkle background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={`sparkle-${i}`}
            className="absolute"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: '4px',
              height: '4px',
              backgroundColor: '#fff',
              animation: `sparkleTwinkle 1.5s ease-in-out ${(i * 0.1) % 2}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Main celebration card */}
      <div 
        className="relative pixel-border bg-gradient-to-b from-purple-700 to-purple-900 p-8 max-w-md w-full mx-4 text-center"
        style={{ 
          animation: 'celebrationPop 0.6s ease-out',
          boxShadow: '0 0 80px rgba(255, 215, 0, 0.5)'
        }}
      >
        {/* Big VICTORY text */}
        <div 
          className="pixel-text mb-4"
          style={{
            fontSize: '2rem',
            color: '#ffd700',
            textShadow: '4px 4px 0 #000, -2px -2px 0 #ff8800',
            animation: 'victoryBounce 0.8s ease-out',
          }}
        >
          {isBoss ? 'CHEFE!' : 'VITÓRIA!'}
        </div>

        {/* Trophy */}
        <div 
          className="flex justify-center mb-4"
          style={{ animation: 'trophyFloat 2s ease-in-out infinite' }}
        >
          <PixelTrophy size={isBoss ? 140 : 110} />
        </div>

        {/* Stars */}
        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3].map(n => (
            <div
              key={n}
              style={{
                animation: showStars >= n ? 'starPopIn 0.4s ease-out' : 'none',
                opacity: showStars >= n ? 1 : 0.3,
              }}
            >
              <PixelStar filled={showStars >= n} size={60} />
            </div>
          ))}
        </div>

        {/* Rewards */}
        {showRewards && (
          <div 
            className="bg-black/40 rounded p-4 mb-4 pixel-border"
            style={{ animation: 'rewardsSlideIn 0.5s ease-out' }}
          >
            <div className="flex items-center justify-center gap-3 text-3xl">
              <PixelCoin />
              <span 
                className="pixel-number text-yellow-300"
                style={{ fontSize: '2.5rem', textShadow: '3px 3px 0 #000' }}
              >
                +{goldEarned}
              </span>
            </div>
          </div>
        )}

        {/* Continue button */}
        {showRewards && (
          <button
            ref={continueButtonRef}
            onClick={onContinue}
            className="pixel-text pixel-border bg-green-500 hover:bg-green-400 active:scale-95 text-white px-6 py-4 transition-all w-full focus:outline-none focus:ring-4 focus:ring-yellow-300"
            style={{ 
              fontSize: '1.1rem',
              animation: 'rewardsSlideIn 0.5s ease-out 0.2s backwards',
              cursor: 'pointer'
            }}
          >
            CONTINUAR
          </button>
        )}
      </div>
    </div>
  );
};

export default VictoryCelebration;
