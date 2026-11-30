import React from "react";

// === SHARED RETRO PIXEL UI PRIMITIVES (Pokémon GBA style) ===

export const PIXEL_FONT = "'Press Start 2P', cursive";
export const DIALOG_BORDER_COLOR = "#6b7280";
export const DIALOG_BORDER = `6px solid ${DIALOG_BORDER_COLOR}`;
export const DIALOG_SHADOW = "4px 4px 0px rgba(0,0,0,0.5)";
export const WHITE_TEXT_SHADOW = "2px 2px 0px #000";
export const GRASS_TILE = "/textures/grass.png";

// Retro white dialog box (thick gray border + hard pixel shadow)
export const DialogBox: React.FC<React.PropsWithChildren<{
  className?: string;
  style?: React.CSSProperties;
}>> = ({ children, className = "", style = {} }) => (
  <div
    className={className}
    style={{
      backgroundColor: "white",
      color: "black",
      border: DIALOG_BORDER,
      borderRadius: "8px",
      boxShadow: DIALOG_SHADOW,
      padding: "16px 20px",
      fontFamily: PIXEL_FONT,
      imageRendering: "pixelated",
      ...style,
    }}
  >
    {children}
  </div>
);

// Retro button (white bg, gray border, hard shadow, scale on hover)
export const RetroButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "primary" | "danger" | "success";
}> = ({ children, variant = "default", style = {}, ...props }) => {
  const colorMap: Record<string, { bg: string; color: string }> = {
    default: { bg: "white", color: "black" },
    primary: { bg: "#4ba6ff", color: "white" },
    danger: { bg: "#ff6b6b", color: "white" },
    success: { bg: "#51cf66", color: "white" },
  };
  const c = colorMap[variant];
  return (
    <button
      {...props}
      style={{
        background: c.bg,
        color: c.color,
        border: DIALOG_BORDER,
        borderRadius: "8px",
        padding: "10px 16px",
        fontFamily: PIXEL_FONT,
        fontSize: "11px",
        cursor: props.disabled ? "not-allowed" : "pointer",
        boxShadow: DIALOG_SHADOW,
        transition: "transform 0.1s, filter 0.1s",
        opacity: props.disabled ? 0.5 : 1,
        imageRendering: "pixelated",
        lineHeight: 1.4,
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!props.disabled) {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.filter = "brightness(1.1)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.filter = "none";
      }}
    >
      {children}
    </button>
  );
};

// Decorative pixel tree
export const PixelTreeDecoration: React.FC<{
  top: string;
  left: string;
  size?: number;
}> = ({ top, left, size = 64 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left,
      transform: "translate(-50%, -50%)",
      pointerEvents: "none",
      filter: "drop-shadow(3px 3px 0 rgba(0,0,0,0.4))",
      zIndex: 0,
    }}
    aria-hidden="true"
  >
    <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: "pixelated" }}>
      <rect x="6" y="2" width="8" height="2" fill="#1a4012" />
      <rect x="4" y="4" width="12" height="2" fill="#1a4012" />
      <rect x="3" y="6" width="14" height="3" fill="#1a4012" />
      <rect x="4" y="9" width="12" height="2" fill="#1a4012" />
      <rect x="6" y="4" width="8" height="1" fill="#2d6a1f" />
      <rect x="5" y="5" width="10" height="3" fill="#2d6a1f" />
      <rect x="6" y="8" width="8" height="2" fill="#2d6a1f" />
      <rect x="7" y="5" width="4" height="2" fill="#4a9c33" />
      <rect x="8" y="4" width="2" height="1" fill="#5fb540" />
      <rect x="9" y="11" width="2" height="5" fill="#5a3410" />
      <rect x="8" y="16" width="4" height="2" fill="#3a2410" />
    </svg>
  </div>
);

// Full-scene grass background wrapper (with optional decorative trees)
export const GrassScene: React.FC<React.PropsWithChildren<{
  className?: string;
  style?: React.CSSProperties;
  showTrees?: boolean;
}>> = ({ children, className = "", style = {}, showTrees = true }) => (
  <div
    className={className}
    style={{
      backgroundImage: `url(${GRASS_TILE})`,
      backgroundSize: "96px 96px",
      backgroundRepeat: "repeat",
      backgroundColor: "#7ec850",
      imageRendering: "pixelated",
      fontFamily: PIXEL_FONT,
      position: "relative",
      ...style,
    }}
  >
    {showTrees && (
      <>
        <PixelTreeDecoration top="8%" left="3%" size={56} />
        <PixelTreeDecoration top="45%" left="2%" size={64} />
        <PixelTreeDecoration top="88%" left="10%" size={56} />
        <PixelTreeDecoration top="8%" left="97%" size={56} />
        <PixelTreeDecoration top="55%" left="98%" size={64} />
        <PixelTreeDecoration top="92%" left="88%" size={56} />
      </>
    )}
    {children}
  </div>
);

// Animal sprite image with graceful fallback if PNG not uploaded yet.
// Tries /sprites/{animalId}_sprite.png — if missing, shows pixel-art alt text.
export const SpriteImage: React.FC<{
  animalId: string;
  animalName: string;
  size: number;
  fallbackSvg?: string; // optional inline SVG to show while no sprite uploaded
}> = ({ animalId, animalName, size, fallbackSvg }) => {
  const [failed, setFailed] = React.useState(false);
  const cls = size >= 100 ? "sprite-large" : "sprite-small";
  const px = `${size}px`;

  if (failed) {
    // Fallback — show alt label inside a pixel-art frame (with optional legacy SVG behind it)
    return (
      <div
        className={cls}
        role="img"
        aria-label={animalName}
        style={{
          width: px,
          height: px,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: PIXEL_FONT,
          fontSize: size >= 100 ? "12px" : "9px",
          color: "#222",
          background: "rgba(255,255,255,0.6)",
          border: "3px dashed #6b7280",
          borderRadius: "6px",
          imageRendering: "pixelated",
          textAlign: "center",
          padding: "4px",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {fallbackSvg ? (
          <div
            style={{ width: "70%", height: "70%" }}
            dangerouslySetInnerHTML={{ __html: fallbackSvg }}
          />
        ) : null}
        <span style={{ marginTop: "2px" }}>{animalName}</span>
      </div>
    );
  }

  return (
    <img
      className={cls}
      src={`/sprites/${animalId}_sprite.png`}
      alt={animalName}
      onError={() => setFailed(true)}
      style={{
        width: px,
        height: px,
        imageRendering: "pixelated",
        objectFit: "contain",
        display: "block",
      }}
    />
  );
};

// Pixel coin icon (reusable)
export const PixelCoinIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: "pixelated" }}>
    <rect x="6" y="2" width="8" height="2" fill="#ffd700" />
    <rect x="4" y="4" width="12" height="2" fill="#ffaa00" />
    <rect x="2" y="6" width="16" height="8" fill="#ffd700" />
    <rect x="4" y="14" width="12" height="2" fill="#ffaa00" />
    <rect x="6" y="16" width="8" height="2" fill="#cd7f32" />
    <rect x="8" y="8" width="4" height="4" fill="#fff8dc" />
  </svg>
);

// Retro tab button (used in tabs UI)
export const RetroTab: React.FC<{
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      flex: 1,
      background: active ? "white" : "#d0d0d0",
      color: "black",
      border: `4px solid ${DIALOG_BORDER_COLOR}`,
      borderBottom: active ? "4px solid white" : `4px solid ${DIALOG_BORDER_COLOR}`,
      borderTopLeftRadius: "8px",
      borderTopRightRadius: "8px",
      padding: "10px 12px",
      fontFamily: PIXEL_FONT,
      fontSize: "11px",
      cursor: "pointer",
      boxShadow: active ? "none" : "inset 0 -3px 0 0 rgba(0,0,0,0.15)",
      imageRendering: "pixelated",
    }}
  >
    {children}
  </button>
);
