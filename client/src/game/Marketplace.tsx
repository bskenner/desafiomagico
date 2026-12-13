import React, { useState, useEffect } from "react";
import { useGameResources } from "@/lib/stores/useGameResources";
import { clothingItems } from "./assets/clothing";
import { useCharacter } from "@/lib/stores/useCharacter";
import { useAudio } from "@/lib/stores/useAudio";
import { toast } from "sonner";
import { DialogBox, RetroButton, RetroTab, PixelCoinIcon, PIXEL_FONT, WHITE_TEXT_SHADOW, GRASS_TILE } from "./RetroUI";

// Lista de poções disponíveis
const potions = [
  {
    id: 'health_small',
    name: 'Poção de Saúde Pequena',
    description: 'Recupera 20 pontos de saúde',
    effect: 'health',
    power: 20,
    price: 30,
    image: `<svg viewBox="0 0 24 24" width="40" height="40">
      <path d="M12,2 L8,10 L8,20 C8,21.1 8.9,22 10,22 L14,22 C15.1,22 16,21.1 16,20 L16,10 L12,2 Z" fill="#f44336" />
      <path d="M14,10 L10,10 L10,5 L14,5 L14,10 Z" fill="#ffffff" opacity="0.3" />
    </svg>`
  },
  {
    id: 'health_medium',
    name: 'Poção de Saúde Média',
    description: 'Recupera 50 pontos de saúde',
    effect: 'health',
    power: 50,
    price: 60,
    image: `<svg viewBox="0 0 24 24" width="40" height="40">
      <path d="M12,2 L8,10 L8,20 C8,21.1 8.9,22 10,22 L14,22 C15.1,22 16,21.1 16,20 L16,10 L12,2 Z" fill="#d32f2f" />
      <path d="M14,10 L10,10 L10,5 L14,5 L14,10 Z" fill="#ffffff" opacity="0.4" />
    </svg>`
  },
  {
    id: 'mana_small',
    name: 'Poção de Mana Pequena',
    description: 'Recupera 20 pontos de mana',
    effect: 'mana',
    power: 20,
    price: 30,
    image: `<svg viewBox="0 0 24 24" width="40" height="40">
      <path d="M12,2 L8,10 L8,20 C8,21.1 8.9,22 10,22 L14,22 C15.1,22 16,21.1 16,20 L16,10 L12,2 Z" fill="#2196f3" />
      <path d="M14,10 L10,10 L10,5 L14,5 L14,10 Z" fill="#ffffff" opacity="0.3" />
    </svg>`
  },
  {
    id: 'mana_medium',
    name: 'Poção de Mana Média',
    description: 'Recupera 50 pontos de mana',
    effect: 'mana',
    power: 50,
    price: 60,
    image: `<svg viewBox="0 0 24 24" width="40" height="40">
      <path d="M12,2 L8,10 L8,20 C8,21.1 8.9,22 10,22 L14,22 C15.1,22 16,21.1 16,20 L16,10 L12,2 Z" fill="#1976d2" />
      <path d="M14,10 L10,10 L10,5 L14,5 L14,10 Z" fill="#ffffff" opacity="0.4" />
    </svg>`
  },
  {
    id: 'maxmana',
    name: 'Elixir de Conhecimento',
    description: 'Aumenta sua mana máxima em 10 pontos',
    effect: 'maxmana',
    power: 10,
    price: 100,
    image: `<svg viewBox="0 0 24 24" width="40" height="40">
      <path d="M12,2 L8,10 L8,20 C8,21.1 8.9,22 10,22 L14,22 C15.1,22 16,21.1 16,20 L16,10 L12,2 Z" fill="#9c27b0" />
      <path d="M14,10 L10,10 L10,5 L14,5 L14,10 Z" fill="#ffffff" opacity="0.3" />
    </svg>`
  }
];

interface MarketplaceProps {
  onClose: () => void;
}

const Marketplace: React.FC<MarketplaceProps> = ({ onClose }) => {
  const { gold, spendGold, addItem, rechargeMana, increaseMaxMana, mana, maxMana, items } = useGameResources();
  const { character, updateCharacter } = useCharacter();
  const { playSuccess } = useAudio();
  const [activeTab, setActiveTab] = useState("potions");
  const [message, setMessage] = useState("");
  const [selectedPotionIndex, setSelectedPotionIndex] = useState(-1);
  const [selectedClothingIndex, setSelectedClothingIndex] = useState(-1);
  
  const handleBuyPotion = (potion: any) => {
    // O inventário guarda no máximo UMA poção de cada tipo — sem este
    // bloqueio a criança gastava ouro de novo e não recebia nada.
    if (potion.effect === 'health' && items.includes(potion.id)) {
      setMessage("Você já tem esta poção! Use-a em uma batalha antes de comprar outra.");
      return;
    }
    
    // Mana cheia: comprar poção de mana não teria efeito nenhum.
    if (potion.effect === 'mana' && mana >= maxMana) {
      setMessage("Sua mana já está cheia! Volte quando precisar recarregar.");
      return;
    }
    
    if (gold < potion.price) {
      setMessage("Você não tem ouro suficiente!");
      return;
    }
    
    spendGold(potion.price);
    
    // Aplica o efeito da poção
    if (potion.effect === 'mana') {
      rechargeMana(potion.power);
      setMessage(`Você recuperou ${potion.power} pontos de mana!`);
    } else if (potion.effect === 'maxmana') {
      increaseMaxMana(potion.power);
      setMessage(`Sua mana máxima aumentou em ${potion.power} pontos!`);
    } else if (potion.effect === 'health') {
      // Aqui podemos apenas guardar a poção no inventário, pois a saúde é tratada nas batalhas
      addItem(potion.id);
      setMessage(`Você comprou uma ${potion.name}! Poderá usá-la durante batalhas.`);
    }
    
    playSuccess();
  };
  
  const ownsClothing = (clothingId: string) =>
    clothingId === "no_hat" || items.includes(`clothing_${clothingId}`);
  
  const handleBuyClothing = (clothing: any) => {
    // Roupa já comprada: vestir de novo é de graça — antes o jogo cobrava
    // o preço cheio toda vez que a criança trocava de chapéu.
    if (ownsClothing(clothing.id)) {
      updateCharacter({ clothingId: clothing.id });
      setMessage(`Você vestiu ${clothing.name}!`);
      playSuccess();
      return;
    }
    
    if (gold < clothing.price) {
      setMessage("Você não tem ouro suficiente!");
      return;
    }
    
    spendGold(clothing.price);
    addItem(`clothing_${clothing.id}`);
    updateCharacter({ clothingId: clothing.id });
    setMessage(`Você comprou ${clothing.name}!`);
    playSuccess();
  };
  
  // Adiciona navegação por teclado para o Marketplace
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Tecla Escape fecha a loja
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      
      // Tabs: alternar entre poções e roupas com as teclas Tab ou T
      if (e.key === 'Tab' || e.key.toLowerCase() === 't') {
        e.preventDefault(); // Impede comportamento padrão do tab
        setActiveTab(prev => prev === 'potions' ? 'clothing' : 'potions');
        // Resetar a seleção ao trocar de aba
        setSelectedPotionIndex(-1);
        setSelectedClothingIndex(-1);
        return;
      }
      
      // Navegação vertical com as setas: cima e baixo
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (activeTab === 'potions') {
          const maxIndex = potions.length - 1;
          if (e.key === 'ArrowUp') {
            setSelectedPotionIndex(prev => (prev <= 0) ? maxIndex : prev - 1);
          } else {
            setSelectedPotionIndex(prev => (prev >= maxIndex) ? 0 : prev + 1);
          }
        } else {
          const maxIndex = clothingItems.length - 1;
          if (e.key === 'ArrowUp') {
            setSelectedClothingIndex(prev => (prev <= 0) ? maxIndex : prev - 1);
          } else {
            setSelectedClothingIndex(prev => (prev >= maxIndex) ? 0 : prev + 1);
          }
        }
      }
      
      // Navegação horizontal com as setas: esquerda e direita (para grids)
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const columnsCount = 3; // Número de colunas no grid
        if (activeTab === 'potions') {
          const maxIndex = potions.length - 1;
          if (e.key === 'ArrowLeft') {
            setSelectedPotionIndex(prev => {
              if (prev <= 0) return maxIndex;
              return prev - 1;
            });
          } else {
            setSelectedPotionIndex(prev => {
              if (prev >= maxIndex) return 0;
              return prev + 1;
            });
          }
        } else {
          const maxIndex = clothingItems.length - 1;
          if (e.key === 'ArrowLeft') {
            setSelectedClothingIndex(prev => {
              if (prev <= 0) return maxIndex;
              return prev - 1;
            });
          } else {
            setSelectedClothingIndex(prev => {
              if (prev >= maxIndex) return 0;
              return prev + 1;
            });
          }
        }
      }
      
      // Seleção/compra com a tecla Enter ou Espaço
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (activeTab === 'potions' && selectedPotionIndex >= 0 && selectedPotionIndex < potions.length) {
          const potion = potions[selectedPotionIndex];
          if (gold >= potion.price) {
            handleBuyPotion(potion);
          } else {
            toast.error("Ouro insuficiente para comprar este item!");
          }
        } else if (activeTab === 'clothing' && selectedClothingIndex >= 0 && selectedClothingIndex < clothingItems.length) {
          const clothing = clothingItems[selectedClothingIndex];
          if (character.clothingId === clothing.id) {
            toast.info("Você já está usando esta roupa!");
          } else if (ownsClothing(clothing.id) || gold >= clothing.price) {
            handleBuyClothing(clothing);
          } else {
            toast.error("Ouro insuficiente para comprar este item!");
          }
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, selectedPotionIndex, selectedClothingIndex, potions, clothingItems, gold, character.clothingId, items, mana, maxMana]);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{
        background: "rgba(0,0,0,0.6)",
        fontFamily: PIXEL_FONT,
        imageRendering: "pixelated",
      }}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col"
        style={{
          backgroundImage: `url(${GRASS_TILE})`,
          backgroundSize: "96px 96px",
          backgroundColor: "#7ec850",
          border: "4px solid #111",
          imageRendering: "pixelated",
          overflow: "hidden",
        }}
      >
        {/* Header dialog box */}
        <div style={{ padding: "12px" }}>
          <DialogBox>
            <div className="marketplace-header-row flex justify-between items-center gap-3">
              <h2 style={{ fontSize: "16px", margin: 0, fontFamily: PIXEL_FONT }}>
                Vendinha Mágica
              </h2>
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-2 px-3 py-1"
                  style={{
                    background: "#fff8dc",
                    border: "3px solid #cc9900",
                    borderRadius: "4px",
                  }}
                >
                  <PixelCoinIcon size={18} />
                  <span style={{ fontFamily: PIXEL_FONT, fontSize: "12px" }}>{gold}</span>
                </div>
                <RetroButton onClick={onClose} variant="danger" style={{ padding: "6px 10px", fontSize: "10px" }}>
                  X
                </RetroButton>
              </div>
            </div>
            {message && (
              <div
                style={{
                  marginTop: "10px",
                  padding: "8px",
                  background: "#d4edda",
                  border: "3px solid #28a745",
                  borderRadius: "4px",
                  fontSize: "10px",
                  fontFamily: PIXEL_FONT,
                  color: "#155724",
                }}
              >
                {message}
              </div>
            )}
          </DialogBox>
        </div>

        {/* Tabs */}
        <div style={{ padding: "0 12px", display: "flex", gap: "6px" }}>
          <RetroTab active={activeTab === "potions"} onClick={() => setActiveTab("potions")}>
            🧪 Poções
          </RetroTab>
          <RetroTab active={activeTab === "clothing"} onClick={() => setActiveTab("clothing")}>
            👒 Roupas
          </RetroTab>
        </div>

        {/* Content area */}
        <div style={{ flex: 1, overflowY: "auto", padding: "12px", background: "white", margin: "0 12px 12px", border: "4px solid #6b7280", borderRadius: "0 0 8px 8px" }}>
          {activeTab === "potions" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {potions.map((potion, index) => {
                const owned = potion.effect === 'health' && items.includes(potion.id);
                const manaFull = potion.effect === 'mana' && mana >= maxMana;
                const canBuy = gold >= potion.price && !owned && !manaFull;
                const isSelected = selectedPotionIndex === index;
                return (
                  <div
                    key={potion.id}
                    style={{
                      background: "white",
                      border: isSelected ? "4px solid #ffd700" : "4px solid #6b7280",
                      borderRadius: "8px",
                      padding: "10px",
                      boxShadow: isSelected ? "0 0 12px #ffd700" : "2px 2px 0px rgba(0,0,0,0.3)",
                      fontFamily: PIXEL_FONT,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div dangerouslySetInnerHTML={{ __html: potion.image }} />
                      <div className="flex-1 min-w-0">
                        <div style={{ fontSize: "10px", lineHeight: 1.3 }}>{potion.name}</div>
                        <div className="flex items-center gap-1 mt-1">
                          <PixelCoinIcon size={14} />
                          <span style={{ fontSize: "11px" }}>{potion.price}</span>
                        </div>
                      </div>
                    </div>
                    <RetroButton
                      onClick={() => handleBuyPotion(potion)}
                      disabled={!canBuy}
                      variant={canBuy ? "success" : "default"}
                      style={{ width: "100%", padding: "8px", fontSize: "10px" }}
                    >
                      {owned
                        ? "Já tem!"
                        : manaFull
                          ? "Mana cheia"
                          : gold >= potion.price
                            ? "Comprar"
                            : "Sem ouro"}
                    </RetroButton>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "clothing" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {clothingItems.map((clothing, index) => {
                const isFree = clothing.id === "no_hat";
                const owned = ownsClothing(clothing.id);
                const canBuy = owned || gold >= clothing.price;
                const isWearing = character.clothingId === clothing.id;
                const isSelected = selectedClothingIndex === index;
                return (
                  <div
                    key={clothing.id}
                    style={{
                      background: "white",
                      border: isSelected ? "4px solid #ffd700" : "4px solid #6b7280",
                      borderRadius: "8px",
                      padding: "10px",
                      boxShadow: isSelected ? "0 0 12px #ffd700" : "2px 2px 0px rgba(0,0,0,0.3)",
                      fontFamily: PIXEL_FONT,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div style={{ width: "48px", height: "48px", flexShrink: 0 }} dangerouslySetInnerHTML={{ __html: clothing.svg }} />
                      <div className="flex-1 min-w-0">
                        <div style={{ fontSize: "10px", lineHeight: 1.3 }}>{clothing.name}</div>
                        <div className="flex items-center gap-1 mt-1">
                          {isFree ? (
                            <span style={{ fontSize: "10px", color: "#155724" }}>Grátis</span>
                          ) : owned ? (
                            <span style={{ fontSize: "10px", color: "#155724" }}>Já é seu</span>
                          ) : (
                            <>
                              <PixelCoinIcon size={14} />
                              <span style={{ fontSize: "11px" }}>{clothing.price}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <RetroButton
                      onClick={() => handleBuyClothing(clothing)}
                      disabled={(!isFree && !canBuy) || isWearing}
                      variant={isWearing ? "primary" : canBuy ? "success" : "default"}
                      style={{ width: "100%", padding: "8px", fontSize: "10px" }}
                    >
                      {isWearing ? "✓ Vestindo" : owned ? "Vestir" : canBuy ? "Comprar" : "Sem ouro"}
                    </RetroButton>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
