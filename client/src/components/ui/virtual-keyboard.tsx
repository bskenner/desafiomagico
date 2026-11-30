import React from 'react';
import { Button } from './button';
import { useSettings } from '@/lib/stores/useSettings';

interface VirtualKeyboardProps {
  onKeyPress: (key: string) => void;
  disabled?: boolean;
}

const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ onKeyPress, disabled = false }) => {
  const letterCase = useSettings((s) => s.letterCase);
  const letters = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];
  
  const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm p-2 pb-safe z-50 touch-none">
      <div className="max-w-2xl mx-auto">
        <div className="flex w-full justify-center gap-1 mb-2">
          {numbers.map((num) => (
            <Button
              key={num}
              onClick={() => onKeyPress(num)}
              disabled={disabled}
              className="flex-1 min-w-0 max-w-10 h-11 p-0 text-base font-bold bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white"
              variant="default"
            >
              {num}
            </Button>
          ))}
        </div>
        
        {letters.map((row, rowIndex) => (
          <div key={rowIndex} className="flex w-full justify-center gap-1 mb-1">
            {row.map((letter) => (
              <Button
                key={letter}
                onClick={() => onKeyPress(letter)}
                disabled={disabled}
                className="flex-1 min-w-0 max-w-10 h-11 p-0 text-base font-bold bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white"
                variant="default"
              >
                {letterCase === 'lower' ? letter.toLowerCase() : letter}
              </Button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VirtualKeyboard;
