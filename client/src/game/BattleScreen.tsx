import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCharacter } from '@/lib/stores/useCharacter';
import { useGameResources } from '@/lib/stores/useGameResources';
import { useAudio } from '@/lib/stores/useAudio';
import { useSpells } from '@/lib/stores/useSpells';
import { useAchievements } from '@/lib/stores/useAchievements';
import { useGame } from '@/lib/stores/useGame';
import AnimalWizard from './AnimalWizard';
import Enemy from './Enemy';
import SpellEffects from './SpellEffects';
import SpellSequence from './SpellSequence';
import VictoryCelebration from './VictoryCelebration';
import { getLocationById } from './locations/LocationData';
import { toast } from 'sonner';

// Poções de vida que podem ser usadas durante a batalha (compradas na Vendinha)
const HEALTH_POTIONS: Record<string, { power: number; name: string }> = {
  health_small: { power: 20, name: 'Poção Pequena' },
  health_medium: { power: 50, name: 'Poção Média' },
};

// Pixel icon SVG components
const PixelHeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="6" y="8" width="4" height="4" fill="#ff0000"/>
    <rect x="10" y="7" width="4" height="5" fill="#ff0000"/>
    <rect x="14" y="8" width="4" height="4" fill="#ff0000"/>
    <rect x="7" y="12" width="4" height="4" fill="#ff0000"/>
    <rect x="11" y="12" width="4" height="4" fill="#ff0000"/>
    <rect x="8" y="16" width="8" height="2" fill="#ff0000"/>
  </svg>
);

const PixelCrystalIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="8" y="4" width="8" height="3" fill="#4488ff"/>
    <rect x="6" y="7" width="12" height="3" fill="#66aaff"/>
    <rect x="5" y="10" width="14" height="4" fill="#4488ff"/>
    <rect x="7" y="14" width="10" height="3" fill="#66aaff"/>
    <rect x="9" y="17" width="6" height="3" fill="#4488ff"/>
  </svg>
);

const PixelCoinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="6" y="8" width="12" height="8" fill="#ffdd00" stroke="#000"/>
    <rect x="8" y="10" width="2" height="2" fill="#ffaa00"/>
    <rect x="10" y="10" width="2" height="2" fill="#ffaa00"/>
    <rect x="12" y="10" width="2" height="2" fill="#ffaa00"/>
    <rect x="8" y="12" width="8" height="2" fill="#ffaa00"/>
  </svg>
);

const PixelFireIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="12" y="20" width="4" height="4" fill="#ff4400"/>
    <rect x="16" y="16" width="4" height="8" fill="#ff6600"/>
    <rect x="20" y="12" width="4" height="12" fill="#ff8800"/>
    <rect x="24" y="16" width="4" height="8" fill="#ff6600"/>
    <rect x="28" y="20" width="4" height="4" fill="#ff4400"/>
    <rect x="16" y="24" width="8" height="4" fill="#ffaa00"/>
    <rect x="18" y="28" width="4" height="4" fill="#ff9900"/>
  </svg>
);

const PixelIceIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="16" y="6" width="4" height="4" fill="#0088ff"/>
    <rect x="12" y="10" width="4" height="4" fill="#00aaff"/>
    <rect x="20" y="10" width="4" height="4" fill="#00aaff"/>
    <rect x="8" y="14" width="4" height="4" fill="#0066cc"/>
    <rect x="28" y="14" width="4" height="4" fill="#0066cc"/>
    <rect x="12" y="14" width="16" height="4" fill="#00ccff"/>
    <rect x="16" y="18" width="4" height="4" fill="#0088ff"/>
    <rect x="20" y="18" width="4" height="4" fill="#0088ff"/>
    <rect x="16" y="22" width="8" height="4" fill="#00aaff"/>
    <rect x="18" y="26" width="4" height="4" fill="#0088ff"/>
  </svg>
);

const PixelLightIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="16" y="8" width="4" height="4" fill="#ffff00"/>
    <rect x="10" y="12" width="4" height="4" fill="#ffff88"/>
    <rect x="26" y="12" width="4" height="4" fill="#ffff88"/>
[... lines 88-1106 omitted (1019 lines, 38891 bytes; the full text is 1166 lines, 44811 bytes). Full text: /cursor/stores/user/grok-bot/agents/56008122-5255-416c-ad6b-3a1b2fc6327a/assets/01M8PZSSN45X0DSRNBJ57JP2RG.txt. To see more, Read that file with offset 88 and limit 1019, or Read /cursor/stores/user/grok-bot/agents/56008122-5255-416c-ad6b-3a1b2fc6327a/assets/01M8PZSSN45X0DSRNBJ57JP2RG.txt#find=<text> to find where a string appears; grep -n on it with Shell also works; fetch only the part you need, in the same step as your next tool call if you can. ...]
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          
          {/* Botão de cura — só aparece quando o jogador tem uma poção de vida */}
          {playerTurn && showSpellMenu && items.some((id) => id in HEALTH_POTIONS) && (
            <div className="mb-2 text-center">
              <button
                onClick={drinkHealthPotion}
                tabIndex={-1}
                style={{
                  background: '#d4edda',
                  border: '4px solid #28a745',
                  borderRadius: '8px',
                  padding: '10px 16px',
                  cursor: 'pointer',
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: '11px',
                  color: '#155724',
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.3)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span className="text-2xl">🧪</span>
                Curar
                <span className="pixel-number">x{items.filter((id) => id in HEALTH_POTIONS).length}</span>
              </button>
            </div>
          )}

          {/* Flee button - Icon only */}
          <div className="mt-4 text-center">
            {!enemy.isBoss ? (
              <Button
                onClick={() => onBattleEnd(false)}
                className="text-4xl bg-transparent hover:scale-110 transition-transform"
                disabled={showSpellSequence || spellCast || playerHealth <= 0}
                tabIndex={-1}
              >
                👟
              </Button>
            ) : (
              <p className="text-3xl text-center">
                🚫
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BattleScreen;