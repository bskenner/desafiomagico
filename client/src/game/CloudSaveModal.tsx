import React, { useEffect, useState } from "react";
import { saveToCloud, loadFromCloud, getSavedCode, CODE_RE } from "@/lib/cloudSave";

const PIXEL_FONT = "'Press Start 2P', cursive";

interface CloudSaveModalProps {
  onClose: () => void;
}

const actionButton = (bg: string, border: string): React.CSSProperties => ({
  background: bg,
  color: "#fff",
  border: `3px solid ${border}`,
  borderRadius: "6px",
  padding: "10px 14px",
  fontFamily: PIXEL_FONT,
  fontSize: "11px",
  cursor: "pointer",
  boxShadow: "2px 2px 0 rgba(0,0,0,0.5)",
});

const CloudSaveModal: React.FC<CloudSaveModalProps> = ({ onClose }) => {
  const [code, setCode] = useState("");
  const [savedCode, setSavedCode] = useState<string | null>(getSavedCode());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const c = await saveToCloud();
      setSavedCode(c);
      setMessage("Progresso salvo! Anote o código abaixo para usar em outro aparelho.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao salvar. Tente de novo.");
    } finally {
      setBusy(false);
    }
  };

  const handleLoad = async () => {
    const clean = code.trim().toUpperCase();
    if (!CODE_RE.test(clean)) {
      setError("Digite um código válido, por exemplo: GATO-4821.");
      return;
    }
    const ok = window.confirm(
      "Isto vai substituir o progresso deste aparelho pelo do código. Continuar?",
    );
    if (!ok) return;
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      await loadFromCloud(clean); // recarrega a página em caso de sucesso
    } catch (e) {
      const notFound = e instanceof Error && e.message.startsWith("404");
      setError(
        notFound
          ? "Código não encontrado. Confira as letras e os números."
          : "Erro ao carregar. Tente de novo.",
      );
      setBusy(false);
    }
  };

  // ESC fecha o modal — sem precisar do mouse.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        padding: "16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          background: "white",
          border: "6px solid #6b7280",
          borderRadius: "8px",
          boxShadow: "4px 4px 0 rgba(0,0,0,0.5)",
          fontFamily: PIXEL_FONT,
          maxHeight: "94vh",
          overflowY: "auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(180deg, #63b3ed 0%, #3182ce 100%)",
            color: "white",
            padding: "12px 16px",
            borderBottom: "4px solid #2c5282",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={{ fontSize: "12px", textShadow: "2px 2px 0 #000", margin: 0 }}>
            ☁ Salvar na Nuvem
          </h2>
          <button
            onClick={onClose}
            aria-label="Fechar"
            style={{
              background: "white",
              color: "black",
              border: "3px solid #2c5282",
              borderRadius: "4px",
              padding: "6px 10px",
              fontFamily: PIXEL_FONT,
              fontSize: "10px",
              cursor: "pointer",
              boxShadow: "2px 2px 0 rgba(0,0,0,0.5)",
            }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <p style={{ fontSize: "10px", color: "#1a1a1a", lineHeight: 1.7, margin: 0 }}>
            Guarde o progresso na nuvem e use o código para continuar em outro
            aparelho. Sem senha!
          </p>

          {/* Salvar */}
          <div
            style={{
              background: "#f3f4f6",
              border: "4px solid #6b7280",
              borderRadius: "8px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <button
              onClick={handleSave}
              disabled={busy}
              style={{ ...actionButton("#3182ce", "#2c5282"), opacity: busy ? 0.6 : 1 }}
            >
              {busy ? "Salvando..." : "Salvar na nuvem"}
            </button>
            {savedCode && (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "9px", color: "#444", marginBottom: "6px" }}>
                  Seu código (anote!):
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    color: "#1a202c",
                    background: "#fff59d",
                    border: "3px solid #f0c000",
                    borderRadius: "6px",
                    padding: "10px",
                    letterSpacing: "1px",
                  }}
                >
                  {savedCode}
                </div>
              </div>
            )}
          </div>

          {/* Carregar */}
          <div
            style={{
              background: "#f3f4f6",
              border: "4px solid #6b7280",
              borderRadius: "8px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{ fontSize: "10px", color: "#1a1a1a" }}>Já tem um código?</div>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => {
                // ENTER no campo já carrega o progresso
                if (e.key === "Enter" && !busy) {
                  handleLoad();
                  e.preventDefault();
                }
              }}
              placeholder="GATO-4821"
              style={{
                fontFamily: PIXEL_FONT,
                fontSize: "12px",
                padding: "10px",
                border: "3px solid #6b7280",
                borderRadius: "6px",
                textTransform: "uppercase",
                color: "#1a1a1a",
              }}
            />
            <button
              onClick={handleLoad}
              disabled={busy}
              style={{ ...actionButton("#2f9e44", "#1e7e34"), opacity: busy ? 0.6 : 1 }}
            >
              {busy ? "Carregando..." : "Carregar progresso"}
            </button>
          </div>

          {message && (
            <div style={{ fontSize: "9px", color: "#1a7f37", lineHeight: 1.6 }}>
              {message}
            </div>
          )}
          {error && (
            <div style={{ fontSize: "9px", color: "#c92a2a", lineHeight: 1.6 }}>
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CloudSaveModal;
