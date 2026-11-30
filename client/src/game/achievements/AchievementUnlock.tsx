import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Achievement } from './AchievementTypes';

interface AchievementUnlockProps {
  achievement: Achievement | null;
}

export const AchievementUnlock: React.FC<AchievementUnlockProps> = ({ achievement }) => {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    if (achievement) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, 4000); // Mostrar por 4 segundos
      
      return () => clearTimeout(timer);
    }
  }, [achievement]);
  
  if (!achievement) return null;
  
  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-purple-900 to-indigo-900 p-4 rounded-lg shadow-lg border-2 border-yellow-400 max-w-md w-full"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-purple-700 rounded-full flex items-center justify-center">
              <div dangerouslySetInnerHTML={{ __html: achievement.icon }} className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-yellow-300">Conquista Desbloqueada!</h3>
              <p className="text-white font-semibold">{achievement.name}</p>
              <p className="text-gray-300 text-sm">{achievement.description}</p>
              {achievement.reward && (
                <div className="mt-1 text-xs text-yellow-200">
                  {achievement.reward.gold && <span>+{achievement.reward.gold} moedas</span>}
                  {achievement.reward.mana && <span> +{achievement.reward.mana} mana</span>}
                  {achievement.reward.item && <span> Item: {achievement.reward.item}</span>}
                </div>
              )}
            </div>
          </div>
          
          <motion.div 
            className="absolute bottom-0 left-0 h-1 bg-yellow-400"
            initial={{ width: "100%" }}
            animate={{ width: "0%" }}
            transition={{ duration: 4, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};