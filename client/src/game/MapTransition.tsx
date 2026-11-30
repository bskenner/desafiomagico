import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MapTransitionProps {
  isActive: boolean;
  direction: 'north' | 'south' | 'east' | 'west' | null;
  onTransitionComplete: () => void;
}

const MapTransition: React.FC<MapTransitionProps> = ({ 
  isActive, 
  direction, 
  onTransitionComplete 
}) => {
  const [animationComplete, setAnimationComplete] = useState(false);
  
  // Reset state when transition ends
  useEffect(() => {
    if (!isActive) {
      setAnimationComplete(false);
    }
  }, [isActive]);
  
  // Trigger callback after animation completes
  useEffect(() => {
    if (animationComplete && isActive) {
      onTransitionComplete();
    }
    
    // Backup timeout to ensure transition always completes
    // This prevents the transition from getting stuck
    let timer: number | null = null;
    if (isActive) {
      timer = window.setTimeout(() => {
        onTransitionComplete();
      }, 650); // Rede de segurança: pouco acima da animação de 0.4s
    }
    
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [animationComplete, isActive, onTransitionComplete]);
  
  // Get initial and animate properties based on direction
  const getTransitionVariants = () => {
    switch (direction) {
      case 'north':
        return {
          initial: { y: '100%' },
          animate: { y: 0 }
        };
      case 'south':
        return {
          initial: { y: '-100%' },
          animate: { y: 0 }
        };
      case 'east':
        return {
          initial: { x: '-100%' },
          animate: { x: 0 }
        };
      case 'west':
        return {
          initial: { x: '100%' },
          animate: { x: 0 }
        };
      default:
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 }
        };
    }
  };
  
  const variants = getTransitionVariants();
  
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div 
          className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
        >
          {/* Simplified transition - just a colored gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500"
            initial={variants.initial}
            animate={variants.animate}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            onAnimationComplete={() => setAnimationComplete(true)}
          >
            {/* Simple star particles */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="100" height="100" viewBox="0 0 100 100">
                <motion.path 
                  d="M50,20 L55,40 L75,40 L60,55 L65,75 L50,65 L35,75 L40,55 L25,40 L45,40 Z" 
                  fill="white"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.8 }}
                  transition={{ duration: 0.2, delay: 0.1 }}
                />
              </svg>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MapTransition;