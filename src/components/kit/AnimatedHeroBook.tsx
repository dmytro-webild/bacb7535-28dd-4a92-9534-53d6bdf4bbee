import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function Book3DModel() {
  const groupRef = useRef<THREE.Group>(null);
  const coverRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.08;
    }
  });

  // Create cover texture cleanly with useMemo
  const coverTexture = useMemo(() => {
    if (typeof document === "undefined") return null;

    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 768;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Dark emerald gradient background
    const grad = ctx.createLinearGradient(0, 0, 512, 768);
    grad.addColorStop(0, "#0c1f17");
    grad.addColorStop(0.5, "#143326");
    grad.addColorStop(1, "#091711");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 768);

    // Gold border frame
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 12;
    ctx.strokeRect(24, 24, 464, 720);
    ctx.lineWidth = 3;
    ctx.strokeRect(34, 34, 444, 700);

    // Leaf / Nature motif ornament
    ctx.fillStyle = "#d4af37";
    ctx.font = "italic 28px serif";
    ctx.textAlign = "center";
    ctx.fillText("✦  LITERARY WORK  ✦", 256, 120);

    // Main Title
    ctx.font = "bold 38px serif";
    ctx.fillStyle = "#f3e5ab";
    ctx.fillText("BENEATH THE", 256, 280);
    ctx.fillText("BREATH OF", 256, 330);
    ctx.fillText("EARTH", 256, 380);

    // Decorative line
    ctx.beginPath();
    ctx.moveTo(150, 420);
    ctx.lineTo(362, 420);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Subtitle
    ctx.font = "italic 22px Georgia, serif";
    ctx.fillStyle = "#c5a059";
    ctx.fillText("A Celebration of Nature", 256, 470);

    // Author Name
    ctx.font = "bold 30px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("AMIT KILANIYA", 256, 615);

    ctx.font = "italic 17px Georgia, serif";
    ctx.fillStyle = "#d4af37";
    ctx.fillText("(✍🏽 Pen name: Naksh Kilaniya)", 256, 648);

    ctx.font = "15px sans-serif";
    ctx.fillStyle = "#a0aec0";
    ctx.fillText("2025 EDITION", 256, 680);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);

  return (
    <group ref={groupRef} rotation={[0.2, -0.4, 0]}>
      {/* Book Cover Container */}
      <group>
        {/* Front Cover */}
        <mesh ref={coverRef} position={[0, 0, 0.18]}>
          <boxGeometry args={[2.3, 3.3, 0.04]} />
          {coverTexture ? (
            <meshStandardMaterial
              map={coverTexture}
              roughness={0.3}
              metalness={0.2}
            />
          ) : (
            <meshStandardMaterial color="#143326" roughness={0.3} />
          )}
        </mesh>

        {/* Back Cover */}
        <mesh position={[0, 0, -0.18]}>
          <boxGeometry args={[2.3, 3.3, 0.04]} />
          <meshStandardMaterial color="#0c1f17" roughness={0.4} />
        </mesh>

        {/* Spine */}
        <mesh position={[-1.13, 0, 0]}>
          <boxGeometry args={[0.04, 3.3, 0.38]} />
          <meshStandardMaterial color="#091711" roughness={0.3} metalness={0.4} />
        </mesh>

        {/* Pages (Off-white block inset) */}
        <mesh position={[0.04, 0, 0]}>
          <boxGeometry args={[2.18, 3.18, 0.32]} />
          <meshStandardMaterial color="#f7f5ed" roughness={0.7} />
        </mesh>

        {/* Gold Corner Trim details */}
        <mesh position={[1.1, 1.6, 0.18]}>
          <boxGeometry args={[0.1, 0.1, 0.05]} />
          <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[1.1, -1.6, 0.18]}>
          <boxGeometry args={[0.1, 0.1, 0.05]} />
          <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

type AnimatedHeroBookProps = {
  className?: string;
};

export default function AnimatedHeroBook({ className }: AnimatedHeroBookProps) {
  return (
    <div className={className ?? "relative h-full w-full"}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2.0} color="#fff8e7" />
        <pointLight position={[-5, -2, -2]} intensity={0.8} color="#90cdf4" />

        <Suspense fallback={null}>
          <Float
            speed={2}
            rotationIntensity={0.4}
            floatIntensity={0.6}
            floatingRange={[-0.1, 0.1]}
          >
            <Book3DModel />
          </Float>
          <ContactShadows
            position={[0, -2.2, 0]}
            opacity={0.4}
            scale={6}
            blur={2}
            far={4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
