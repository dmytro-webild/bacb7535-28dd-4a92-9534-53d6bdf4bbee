import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function BookItem({
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  title = "SST & HUMANITIES",
  subtitle = "Amit Kilaniya Guidance",
  coverColor = "#1a2e22",
  goldAccent = true,
  scale = 1,
}) {
  const coverTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 768;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Gradient background
    const grad = ctx.createLinearGradient(0, 0, 512, 768);
    grad.addColorStop(0, coverColor);
    grad.addColorStop(0.6, coverColor);
    grad.addColorStop(1, "#09120c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 768);

    // Decorative frame
    if (goldAccent) {
      ctx.strokeStyle = "#d4af37";
      ctx.lineWidth = 10;
      ctx.strokeRect(24, 24, 464, 720);
      ctx.lineWidth = 2;
      ctx.strokeRect(34, 34, 444, 700);
      ctx.fillStyle = "#d4af37";
      ctx.font = "18px serif";
      ctx.textAlign = "center";
      ctx.fillText("✦ ACADEMIC GUIDE ✦", 256, 120);
    }

    // Title text
    ctx.font = "bold 32px serif";
    ctx.fillStyle = goldAccent ? "#f3e5ab" : "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(title, 256, 320);

    // Subtitle
    ctx.font = "italic 20px Georgia, serif";
    ctx.fillStyle = "#c5a059";
    ctx.fillText(subtitle, 256, 390);

    // Line divider
    ctx.beginPath();
    ctx.moveTo(140, 440);
    ctx.lineTo(372, 440);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Author
    ctx.font = "bold 24px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("AMIT KILANIYA", 256, 600);

    ctx.font = "14px sans-serif";
    ctx.fillStyle = "#a0aec0";
    ctx.fillText("TUITION & MENTORSHIP", 256, 640);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, [coverColor, goldAccent, subtitle, title]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Front Cover */}
      <mesh position={[0, 0, 0.14]}>
        <boxGeometry args={[2.2, 3.1, 0.04]} />
        {coverTexture ? (
          <meshStandardMaterial map={coverTexture} roughness={0.3} metalness={0.2} />
        ) : (
          <meshStandardMaterial color={coverColor} roughness={0.3} />
        )}
      </mesh>

      {/* Back Cover */}
      <mesh position={[0, 0, -0.14]}>
        <boxGeometry args={[2.2, 3.1, 0.04]} />
        <meshStandardMaterial color="#0b130e" roughness={0.4} />
      </mesh>

      {/* Spine */}
      <mesh position={[-1.08, 0, 0]}>
        <boxGeometry args={[0.04, 3.1, 0.3]} />
        <meshStandardMaterial color="#09120c" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* Pages block */}
      <mesh position={[0.04, 0, 0]}>
        <boxGeometry args={[2.1, 3.0, 0.25]} />
        <meshStandardMaterial color="#f7f5ed" roughness={0.8} />
      </mesh>
    </group>
  );
}

function FloatingPencil({ position = [0, 0, 0] as [number, number, number], rotation = [0, 0, 0] as [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Pencil Shaft */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1.8, 6]} />
        <meshStandardMaterial color="#eab308" roughness={0.4} />
      </mesh>
      {/* Pencil Tip (Wood) */}
      <mesh position={[0, 1.0, 0]}>
        <coneGeometry args={[0.08, 0.2, 6]} />
        <meshStandardMaterial color="#d4a373" roughness={0.6} />
      </mesh>
      {/* Graphite Tip */}
      <mesh position={[0, 1.12, 0]}>
        <coneGeometry args={[0.03, 0.06, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.2} />
      </mesh>
      {/* Eraser Band */}
      <mesh position={[0, -0.93, 0]}>
        <cylinderGeometry args={[0.082, 0.082, 0.06, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Eraser */}
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.12, 12]} />
        <meshStandardMaterial color="#f43f5e" roughness={0.5} />
      </mesh>
    </group>
  );
}

function FloatingDiploma({ position = [0, 0, 0] as [number, number, number], rotation = [0, 0, 0] as [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Scroll Cylinder */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 1.6, 16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
      {/* Ribbon Ring */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[0.16, 0.03, 16, 32]} />
        <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
      </mesh>
    </group>
  );
}

function FloatingOrb({ position = [0, 0, 0] as [number, number, number], color = "#38bdf8", scale = 0.2 }) {
  return (
    <mesh position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} roughness={0.2} metalness={0.8} />
    </mesh>
  );
}

function StackedBooksScene() {
  const sceneGroup = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (sceneGroup.current) {
      sceneGroup.current.rotation.y += delta * 0.25;
      sceneGroup.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.7) * 0.05;
    }
  });

  return (
    <group ref={sceneGroup}>
      {/* Base Book 1 (Bottom of stack) */}
      <BookItem
        position={[0, -0.6, 0]}
        rotation={[-Math.PI / 2 + 0.1, 0.2, -0.4]}
        title="SOCIAL SCIENCE"
        subtitle="Class 8 - 11 Mastery"
        coverColor="#14281d"
        scale={1.1}
      />

      {/* Book 2 (Middle) */}
      <BookItem
        position={[0.1, -0.1, 0.1]}
        rotation={[-Math.PI / 2 + 0.05, -0.3, 0.2]}
        title="ACADEMIC GUIDANCE"
        subtitle="Personalised Learning"
        coverColor="#261c38"
        scale={1.05}
      />

      {/* Book 3 (Top floating open/tilted book) */}
      <BookItem
        position={[-0.15, 0.55, 0.2]}
        rotation={[-Math.PI / 2 + 0.25, 0.1, -0.1]}
        title="HUMANITIES & SST"
        subtitle="Mentorship by Amit"
        coverColor="#3d1e28"
        scale={1.0}
      />

      {/* Floating Educational Props */}
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.5}>
        <FloatingPencil position={[1.6, 0.8, -0.3]} rotation={[0.4, 0.2, 0.8]} />
      </Float>

      <Float speed={2.0} rotationIntensity={1.0} floatIntensity={1.2}>
        <FloatingDiploma position={[-1.7, 0.4, 0.2]} rotation={[0.6, -0.3, -0.5]} />
      </Float>

      <Float speed={3.0} rotationIntensity={2.0} floatIntensity={1.8}>
        <FloatingOrb position={[1.4, -0.8, 0.5]} color="#f59e0b" scale={0.15} />
        <FloatingOrb position={[-1.3, -0.7, -0.4]} color="#10b981" scale={0.12} />
        <FloatingOrb position={[0.8, 1.3, -0.2]} color="#6366f1" scale={0.14} />
      </Float>
    </group>
  );
}

export default function Tuition3DBooksCanvas({ className = "h-[360px] md:h-[440px] w-full" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-radial from-accent/15 via-transparent to-transparent opacity-80" />

      <Canvas
        camera={{ position: [0, 0.5, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full"
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[6, 8, 5]} intensity={2.2} castShadow />
        <directionalLight position={[-6, -4, -3]} intensity={0.8} color="#93c5fd" />
        <pointLight position={[0, 2, 2]} intensity={1.0} color="#fef08a" />

        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
            <StackedBooksScene />
          </Float>
          <ContactShadows position={[0, -1.8, 0]} opacity={0.5} scale={8} blur={2.5} far={4} />
        </Suspense>
      </Canvas>
    </div>
  );
}
