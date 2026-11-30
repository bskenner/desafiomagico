import React, { useEffect, useState } from 'react';
import { useAudio } from '@/lib/stores/useAudio';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { Button } from './button';

export function AudioUnlockButton() {
  const { audioUnlocked, unlockAudio, initializeAudio } = useAudio();
  const { isTouchDevice } = useIsMobile();
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Apenas mostrar o botão em dispositivos touch se o áudio não foi desbloqueado
    if (isTouchDevice && !audioUnlocked) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  }, [isTouchDevice, audioUnlocked]);

  const handleUnlock = () => {
    initializeAudio();
    unlockAudio();
    setShowButton(false);
  };

  // Qualquer tecla também libera o som e fecha o aviso — sem precisar do toque.
  useEffect(() => {
    if (!showButton) return;
    const onKey = () => {
      handleUnlock();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showButton]);

  if (!showButton) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-purple-900/95 backdrop-blur-sm">
      <div className="text-center p-8">
        <div className="mb-6">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="64" 
            height="64" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="mx-auto text-white mb-4 animate-pulse"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-4">
          Animal Wizards
        </h2>
        
        <p className="text-white/80 mb-6 max-w-sm mx-auto">
          Aperte qualquer tecla ou toque no botão para ativar o som e começar sua aventura mágica!
        </p>
        
        <Button 
          onClick={handleUnlock}
          size="lg"
          className="bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-bold px-8 py-6 text-lg min-h-[64px]"
        >
          🎵 Ativar Som e Jogar
        </Button>
      </div>
    </div>
  );
}
