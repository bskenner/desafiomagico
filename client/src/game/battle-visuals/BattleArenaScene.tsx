import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface BattleArenaSceneProps {
  isBoss: boolean;
  spellEffect?: string;
  spellCast?: boolean;
  effectTrigger?: number;
}

interface Burst {
  id: number;
  color: string;
}

const SPELL_COLORS: Record<string, string> = {
  light: "#ffe57b",
  fire: "#ff9b68",
  ice: "#8de5f2",
  water: "#70c8ff",
  wind: "#9be9c7",
  growth: "#a9e98b",
  heal: "#ff9ec8",
  shield: "#c4a5ff",
  arcane: "#c5a1ff",
  rainbow: "#f6a9d7",
  music: "#ffd17c",
  star: "#ffe78c",
  animal: "#b9e896",
};

function supportsWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const probe = document.createElement("canvas");
    return Boolean(
      probe.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
        probe.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ||
        probe.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function SoftShadow({ position, scale, opacity = 0.16 }: {
  position: [number, number, number];
  scale: [number, number, number];
  opacity?: number;
}) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
      <circleGeometry args={[1, 32]} />
      <meshBasicMaterial color="#354c58" transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
}

function Crystal({ position, color, size = 0.38 }: {
  position: [number, number, number];
  color: string;
  size?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const phase = position[0] * 1.7 + position[2];
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.8 + phase) * 0.055;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.34 + phase) * 0.12;
  });

  return (
    <group ref={ref} position={position}>
      <mesh castShadow scale={[size * 0.74, size * 1.55, size * 0.74]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={color} roughness={0.32} metalness={0.12} />
      </mesh>
      <mesh position={[0, size * 0.83, 0]} scale={size * 0.13}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#fff5cb" />
      </mesh>
    </group>
  );
}

function TreeCluster({ position, tone = "#85bd85" }: {
  position: [number, number, number];
  tone?: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 0.9, 7]} />
        <meshStandardMaterial color="#9b846d" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.12, 0]} castShadow scale={[0.62, 0.72, 0.58]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={tone} roughness={0.94} />
      </mesh>
      <mesh position={[-0.29, 0.9, 0.16]} scale={0.35}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={tone} roughness={1} />
      </mesh>
    </group>
  );
}

function MeadowBackdrop() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#93c8a0" roughness={1} />
      </mesh>
      <mesh position={[0, 0.05, -5.2]} scale={[12, 2.4, 0.55]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#bad9ae" roughness={1} />
      </mesh>
      <TreeCluster position={[-4.45, 0, -2.4]} tone="#78b88c" />
      <TreeCluster position={[4.55, 0, -2.15]} tone="#8fc78b" />
      <TreeCluster position={[-5.1, 0, 0.2]} tone="#91c994" />
      <mesh position={[-2.8, 0.16, -2.8]} scale={[0.5, 0.25, 0.42]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#d7a9be" roughness={0.9} />
      </mesh>
      <mesh position={[3.1, 0.17, -3.25]} scale={[0.58, 0.27, 0.45]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#f0cd85" roughness={0.9} />
      </mesh>
    </>
  );
}

function BossBackdrop() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#697991" roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.15, -5.5]} scale={[11, 3.3, 0.65]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#9888b0" roughness={0.96} />
      </mesh>
      <mesh position={[-4.55, 1.05, -2.75]} castShadow>
        <cylinderGeometry args={[0.72, 1.03, 2.7, 8]} />
        <meshStandardMaterial color="#8c83a5" roughness={0.82} />
      </mesh>
      <mesh position={[-4.55, 2.48, -2.75]} rotation={[0, Math.PI / 8, 0]}>
        <coneGeometry args={[0.88, 0.86, 8]} />
        <meshStandardMaterial color="#b5a4c9" roughness={0.82} />
      </mesh>
      <mesh position={[4.55, 1.05, -2.75]} castShadow>
        <cylinderGeometry args={[0.72, 1.03, 2.7, 8]} />
        <meshStandardMaterial color="#8c83a5" roughness={0.82} />
      </mesh>
      <mesh position={[4.55, 2.48, -2.75]} rotation={[0, Math.PI / 8, 0]}>
        <coneGeometry args={[0.88, 0.86, 8]} />
        <meshStandardMaterial color="#b5a4c9" roughness={0.82} />
      </mesh>
    </>
  );
}

function ArenaPlatform({ isBoss }: { isBoss: boolean }) {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ringRef.current) ringRef.current.rotation.z = clock.elapsedTime * (isBoss ? 0.055 : 0.025);
  });

  const edge = isBoss ? "#b8a0dc" : "#c6e5b6";
  const top = isBoss ? "#8a83ad" : "#9ccf9b";
  return (
    <group position={[0, 0, 0]}>
      <SoftShadow position={[0, -0.02, 0.08]} scale={[4.55, 2.55, 1]} opacity={0.2} />
      <mesh position={[0, 0.17, 0]} scale={[4.35, 1, 2.4]} castShadow receiveShadow>
        <cylinderGeometry args={[1, 1.08, 0.36, 48]} />
        <meshStandardMaterial color={edge} roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.38, 0]} scale={[4.12, 1, 2.2]} receiveShadow>
        <cylinderGeometry args={[1, 1, 0.09, 48]} />
        <meshStandardMaterial color={top} roughness={0.88} />
      </mesh>
      <mesh
        ref={ringRef}
        position={[0, 0.435, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[3.65, 1.84, 1]}
      >
        <torusGeometry args={[1, 0.025, 5, 64]} />
        <meshBasicMaterial color={isBoss ? "#ead7ff" : "#e6f4c5"} transparent opacity={0.58} />
      </mesh>
      <mesh position={[-2.62, 0.445, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.022, 5, 24]} />
        <meshBasicMaterial color={edge} transparent opacity={0.7} />
      </mesh>
      <mesh position={[2.62, 0.445, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.022, 5, 24]} />
        <meshBasicMaterial color={edge} transparent opacity={0.7} />
      </mesh>
      {isBoss ? (
        <>
          <Crystal position={[-3.48, 0.86, -0.9]} color="#c5a4f2" size={0.49} />
          <Crystal position={[3.5, 0.82, -0.88]} color="#9bd9e6" size={0.43} />
          <Crystal position={[0, 0.73, -1.66]} color="#ecc5e7" size={0.31} />
        </>
      ) : (
        <>
          <Crystal position={[-3.48, 0.75, -0.82]} color="#b7d88e" size={0.31} />
          <Crystal position={[3.48, 0.75, -0.82]} color="#f1c68b" size={0.31} />
        </>
      )}
    </group>
  );
}

function BurstParticles({ burst }: { burst: Burst }) {
  const group = useRef<THREE.Group>(null);
  const startedAt = useRef<number | null>(null);
  const pieces = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => {
        const angle = (index / 14) * Math.PI * 2;
        return {
          angle,
          rise: 0.42 + ((index * 7) % 5) * 0.12,
          radius: 0.72 + ((index * 3) % 4) * 0.17,
          size: 0.045 + (index % 3) * 0.012,
        };
      }),
    [burst.id],
  );

  useFrame(({ clock }) => {
    if (!group.current) return;
    if (startedAt.current === null) startedAt.current = clock.elapsedTime;
    const elapsed = clock.elapsedTime - startedAt.current;
    group.current.children.forEach((child, index) => {
      const piece = pieces[index];
      const progress = Math.min(elapsed / 1.2, 1);
      child.position.set(
        Math.cos(piece.angle) * piece.radius * progress,
        0.85 + piece.rise * progress - progress * progress * 0.22,
        Math.sin(piece.angle) * piece.radius * progress,
      );
      const fade = Math.max(0, 1 - progress);
      child.scale.setScalar(piece.size * (0.8 + fade * 0.45));
      const material = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      material.opacity = fade;
    });
  });

  return (
    <group ref={group}>
      {pieces.map((piece, index) => (
        <mesh key={`${burst.id}-${index}`}>
          <sphereGeometry args={[1, 7, 7]} />
          <meshBasicMaterial color={index % 4 === 0 ? "#fff4bd" : burst.color} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingMotes({ isBoss }: { isBoss: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const motes = useMemo(
    () =>
      Array.from({ length: 9 }, (_, index) => ({
        x: ((index * 29) % 74) / 10 - 3.7,
        y: 0.95 + ((index * 17) % 22) / 10,
        z: -1.5 - ((index * 13) % 23) / 10,
        phase: index * 0.8,
        size: 0.025 + (index % 3) * 0.012,
      })),
    [],
  );
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.children.forEach((child, index) => {
      const mote = motes[index];
      child.position.y = mote.y + Math.sin(clock.elapsedTime * 0.58 + mote.phase) * 0.11;
      child.position.x = mote.x + Math.sin(clock.elapsedTime * 0.25 + mote.phase) * 0.08;
    });
  });
  return (
    <group ref={ref}>
      {motes.map((mote, index) => (
        <mesh key={index} position={[mote.x, mote.y, mote.z]} scale={mote.size}>
          <sphereGeometry args={[1, 7, 7]} />
          <meshBasicMaterial color={isBoss ? "#f2d6ff" : "#fff0b1"} transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  );
}

function ArenaContents({ isBoss, burst }: { isBoss: boolean; burst: Burst | null }) {
  return (
    <>
      <color attach="background" args={[isBoss ? "#b7a8c8" : "#c2e3ec"]} />
      <fog attach="fog" args={[isBoss ? "#b7a8c8" : "#c2e3ec", 11, 25]} />
      <ambientLight intensity={isBoss ? 1.25 : 1.45} />
      <directionalLight
        position={[-4, 8, 5]}
        intensity={2.05}
        color={isBoss ? "#fff0d9" : "#fff8df"}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-6}
        shadow-radius={5}
      />
      <hemisphereLight color="#eff8ff" groundColor={isBoss ? "#76728e" : "#6d9e77"} intensity={0.65} />
      {isBoss ? <BossBackdrop /> : <MeadowBackdrop />}
      <ArenaPlatform isBoss={isBoss} />
      <FloatingMotes isBoss={isBoss} />
      {burst && <BurstParticles key={burst.id} burst={burst} />}
    </>
  );
}

function makeFallback(isBoss: boolean, color: string) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        background: isBoss
          ? "linear-gradient(180deg,#c9bfd9 0%,#b6a8c7 52%,#8991a5 100%)"
          : "linear-gradient(180deg,#c8e9ef 0%,#d9efd2 54%,#a5d3a0 100%)",
      }}
    >
      <div style={{
        position: "absolute", left: "-10%", right: "-10%", bottom: "22%", height: "38%",
        borderRadius: "50%", background: isBoss ? "rgba(132,126,161,.28)" : "rgba(119,177,135,.25)",
        transform: "scaleX(1.1)",
      }} />
      {!isBoss && (
        <>
          <div style={{ position: "absolute", left: "5%", top: "13%", width: 48, height: 76, borderRadius: "48% 48% 30% 30%", background: "rgba(111,173,130,.28)" }} />
          <div style={{ position: "absolute", right: "7%", top: "8%", width: 60, height: 91, borderRadius: "48% 48% 30% 30%", background: "rgba(127,184,133,.3)" }} />
        </>
      )}
      <div style={{
        position: "absolute", width: "112%", height: "49%", left: "-6%", bottom: "-17%",
        borderRadius: "50%", background: isBoss ? "#9e96b8" : "#b0d8a1",
        border: `7px solid ${isBoss ? "#b9a8d3" : "#d1e8b5"}`,
        boxShadow: "0 -5px 0 rgba(255,255,255,.2), 0 9px 16px rgba(57,70,75,.18)",
      }} />
      <div style={{
        position: "absolute", width: "84%", height: "36%", left: "8%", bottom: "-11%",
        borderRadius: "50%", border: `2px solid ${isBoss ? "rgba(238,220,255,.65)" : "rgba(244,255,213,.75)"}`,
      }} />
      {[0, 1, 2].map((index) => (
        <div key={index} style={{
          position: "absolute", width: 13 + index * 3, height: 29 + index * 7,
          bottom: `${30 + index * 2}%`, left: index === 0 ? "14%" : index === 1 ? "79%" : "49%",
          background: color, opacity: 0.42, clipPath: "polygon(50% 0,100% 72%,55% 100%,0 70%)",
        }} />
      ))}
    </div>
  );
}

const BattleArenaScene: React.FC<BattleArenaSceneProps> = ({
  isBoss,
  spellEffect,
  spellCast = false,
  effectTrigger = 0,
}) => {
  const [webglAvailable] = useState(supportsWebGL);
  const [burst, setBurst] = useState<Burst | null>(null);
  const sequence = useRef(0);
  const previous = useRef<{ effect?: string; trigger?: number; cast: boolean } | null>(null);
  const fallbackColor = SPELL_COLORS[spellEffect ?? ""] ?? (isBoss ? "#c5a4f2" : "#b7d88e");
  const fallback = useMemo(() => makeFallback(isBoss, fallbackColor), [isBoss, fallbackColor]);

  useEffect(() => {
    const was = previous.current;
    const changed = !was || was.effect !== spellEffect || was.trigger !== effectTrigger || (!was.cast && spellCast);
    if (spellCast && changed) {
      sequence.current += 1;
      setBurst({ id: sequence.current, color: SPELL_COLORS[spellEffect ?? ""] ?? "#c5a1ff" });
    }
    previous.current = { effect: spellEffect, trigger: effectTrigger, cast: spellCast };
  }, [spellEffect, spellCast, effectTrigger]);

  const dpr: [number, number] = [1, 1.5];

  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}
    >
      {webglAvailable ? (
        <SceneErrorBoundary fallback={fallback}>
          <Canvas
            dpr={dpr}
            shadows
            camera={{ position: [0, 5.7, 9.5], fov: 39, near: 0.1, far: 40 }}
            gl={{ alpha: false, antialias: true, powerPreference: "low-power" }}
            style={{ width: "100%", height: "100%", pointerEvents: "none" }}
            onCreated={({ camera, gl }) => {
              camera.lookAt(0, 1.25, 0);
              gl.setClearColor(isBoss ? "#b7a8c8" : "#c2e3ec", 1);
            }}
          >
            <ArenaContents isBoss={isBoss} burst={burst} />
          </Canvas>
        </SceneErrorBoundary>
      ) : fallback}
    </div>
  );
};

export default BattleArenaScene;
