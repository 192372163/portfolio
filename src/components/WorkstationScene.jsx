import { useMemo, useRef, useState } from "react";
import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Html, OrbitControls, Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";
import IntroductionButton from "./IntroductionButton.jsx";

function ScreenTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 560;
    const context = canvas.getContext("2d");
    context.fillStyle = "#10101c";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#1b1a29";
    context.fillRect(0, 0, canvas.width, 42);
    context.fillStyle = "#8f88a7";
    context.font = "16px monospace";
    context.fillText("◉   ◉   ◉          chandra / workspace / app.jsx", 22, 27);
    context.fillStyle = "#b1a9c2";
    context.font = "21px monospace";
    const lines = [
      ["01", "const", " portfolio", " = createExperience();"],
      ["02", "function", " build", "() {"],
      ["03", "  return", " <Ideas", " meetsExecution />;"],
      ["04", "}", ""],
      ["05", ""],
      ["06", "export", " default", " portfolio;"],
    ];
    lines.forEach(([number, first, second, third], index) => {
      const y = 118 + index * 54;
      context.fillStyle = "#5a5569";
      context.fillText(number, 30, y);
      context.fillStyle = index % 2 === 0 ? "#c4b5fd" : "#92d9c2";
      context.fillText(first, 86, y);
      context.fillStyle = "#f4e7b8";
      context.fillText(second, 200, y);
      context.fillStyle = "#d3d0df";
      context.fillText(third, 360, y);
    });
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

function HoverMaterial({ children, color, position, args, geometry = "box", ...props }) {
  const [hovered, setHovered] = useState(false);
  const Geometry = geometry === "sphere" ? "sphereGeometry" : geometry === "cylinder" ? "cylinderGeometry" : "boxGeometry";
  return (
    <mesh
      position={position}
      {...props}
      onPointerOver={(event) => { event.stopPropagation(); setHovered(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = "default"; }}
    >
      <Geometry args={args} />
      {children ?? <meshStandardMaterial color={color} metalness={0.52} roughness={0.33} emissive={hovered ? color : "#000000"} emissiveIntensity={hovered ? 0.34 : 0.04} />}
    </mesh>
  );
}

function Fan({ position, color }) {
  const fanRef = useRef(null);
  useFrame((_, delta) => {
    if (fanRef.current) fanRef.current.rotation.z += delta * 0.8;
  });
  return (
    <group position={position}>
      <mesh ref={fanRef}>
        <torusGeometry args={[0.2, 0.018, 8, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} />
      </mesh>
      <mesh>
        <circleGeometry args={[0.165, 32]} />
        <meshBasicMaterial color="#171426" />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <circleGeometry args={[0.055, 24]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function Speaker({ position }) {
  return (
    <group position={position}>
      <HoverMaterial color="#181722" position={[0, 0.35, 0]} args={[0.42, 0.76, 0.46]} />
      <mesh position={[0, 0.45, 0.24]}>
        <circleGeometry args={[0.13, 32]} />
        <meshStandardMaterial color="#343044" metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.45, 0.248]}>
        <circleGeometry args={[0.075, 32]} />
        <meshStandardMaterial color="#a78bfa" emissive="#8b5cf6" emissiveIntensity={0.65} />
      </mesh>
      <mesh position={[0, 0.14, 0.24]}>
        <circleGeometry args={[0.075, 32]} />
        <meshStandardMaterial color="#342a4f" />
      </mesh>
    </group>
  );
}

function KeyGrid() {
  const keys = [];
  for (let row = 0; row < 4; row += 1) {
    const count = row === 3 ? 8 : 13;
    for (let column = 0; column < count; column += 1) {
      const x = (column - (count - 1) / 2) * 0.16;
      const z = 0.67 + row * 0.14;
      const accent = (column + row) % 7 === 0;
      keys.push(
        <HoverMaterial
          key={`${row}-${column}`}
          position={[x, 0.935, z]}
          args={[0.125, 0.045, 0.105]}
          color={accent ? "#8060be" : "#292735"}
        />,
      );
    }
  }
  return <group>{keys}</group>;
}

const portfolioTags = [
  {
    category: "CORE SKILLS",
    title: "Python · SQL · Flutter · Firebase",
    details: "HTML · CSS · JavaScript · React",
    position: [-2.8, 2.75, 0.15],
    tint: "violet",
  },
  {
    category: "CLOUD TOOLKIT",
    title: "AWS · Lambda · API Gateway",
    details: "DynamoDB · S3 · IAM · CloudWatch · EC2 · CloudFront · Git · GitHub",
    position: [-2.9, 1.5, 0.75],
    tint: "teal",
  },
  {
    category: "PROJECT 01",
    title: "Cloud Storage System",
    details: "Firebase · Cloudinary · AES-256-GCM",
    position: [2.75, 2.75, 0.1],
    tint: "violet",
  },
  {
    category: "PROJECT 02",
    title: "Adaptive BI · 17,000+ transactions",
    details: "Healthcare analytics · Three.js OLAP",
    position: [2.9, 1.5, 0.75],
    tint: "teal",
  },
  {
    category: "MILESTONES",
    title: "100+ SQL · 120+ DSA",
    details: "Oracle Java · Oracle DBMS",
    position: [1.65, 2.8, 1.05],
    tint: "amber",
  },
];

function PortfolioTag({ item }) {
  const categoryClass = item.category.toLowerCase().replace(/\s+/g, "-");

  return (
    <Float speed={1.1} rotationIntensity={0.025} floatIntensity={0.055}>
      <Html center position={item.position} distanceFactor={7.5} style={{ pointerEvents: "none" }}>
        <div className={`scene-data-tag scene-data-tag-${item.tint} scene-data-tag-${categoryClass}`}>
          <span>{item.category}</span>
          <strong>{item.title}</strong>
          <small>{item.details}</small>
        </div>
      </Html>
    </Float>
  );
}

function Chair() {
  return (
    <group position={[0.35, 0, 1.2]}>
      <HoverMaterial position={[0, 0.72, 0]} args={[1.3, 0.14, 0.95]} color="#262330" />
      <HoverMaterial position={[0, 1.24, 0.43]} args={[1.28, 0.98, 0.14]} color="#201d2a" />
      <mesh position={[0, 0.78, 0.06]}>
        <boxGeometry args={[1.02, 0.025, 0.72]} />
        <meshStandardMaterial color="#7155a7" emissive="#67469f" emissiveIntensity={0.28} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 0.68, 16]} />
        <meshStandardMaterial color="#464151" metalness={0.74} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.035, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.07, 24]} />
        <meshStandardMaterial color="#302d38" metalness={0.7} roughness={0.32} />
      </mesh>
    </group>
  );
}

function PortraitAtDesk({ reducedMotion }) {
  const portrait = useTexture(`${import.meta.env.BASE_URL}chandra-portrait.png`);
  const figure = useRef(null);
  const bodyRef = useRef(null);

  portrait.colorSpace = THREE.SRGBColorSpace;

  useFrame(({ camera, clock, pointer }, delta) => {
    if (!figure.current || !bodyRef.current) return;

    const targetYaw = Math.atan2(
      camera.position.x - figure.current.position.x,
      camera.position.z - figure.current.position.z,
    );

    if (reducedMotion) {
      bodyRef.current.rotation.set(0, targetYaw, 0);
      bodyRef.current.position.y = 1.72;
      bodyRef.current.scale.set(1, 1, 1);
      return;
    }

    const t = clock.getElapsedTime();
    const gazeYaw = targetYaw + pointer.x * 0.14;
    const gazePitch = -pointer.y * 0.045;
    const damp = 1 - Math.exp(-delta * 5);

    bodyRef.current.rotation.y = THREE.MathUtils.lerp(bodyRef.current.rotation.y, gazeYaw, damp);
    bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, gazePitch, damp);
    bodyRef.current.rotation.z = THREE.MathUtils.lerp(bodyRef.current.rotation.z, -pointer.x * 0.025, damp);

    const breath = Math.sin(t * 1.45);
    bodyRef.current.position.y = 1.72 + breath * 0.014;
    bodyRef.current.scale.set(1, 1 + breath * 0.008, 1);
  });

  return (
    <group ref={figure} position={[0.35, 0, 1.38]}>
      <group ref={bodyRef} position={[0, 1.72, 0]} rotation={[0, 0.62, 0]}>
        <mesh castShadow>
          <planeGeometry args={[2.1, 2.1]} />
          <meshStandardMaterial
            map={portrait}
            emissiveMap={portrait}
            emissive="#ffffff"
            emissiveIntensity={0.48}
            roughness={0.88}
            metalness={0.02}
            transparent
            alphaTest={0.08}
            side={THREE.DoubleSide}
          />
        </mesh>
        <pointLight position={[0, 0.45, 1.25]} color="#f7dfd0" intensity={1.8} distance={3.5} decay={2} />
      </group>
      <Html center position={[0.08, 3.02, 0.04]} distanceFactor={7} style={{ pointerEvents: "auto" }}>
        <div className="scene-greeting-bubble">
          I’m Chandra Shekhar
          <span>FULL-STACK &amp; CLOUD DEVELOPER</span>
          <IntroductionButton className="scene-speech-button" />
        </div>
      </Html>
    </group>
  );
}

function StudioLamp({ lampOn, onToggle }) {
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={[-2.15, 0.9, 0.28]}
      rotation={[0, 0.45, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
    >
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.24, 0.26, 0.06, 24]} />
        <meshStandardMaterial color="#232030" metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[-0.06, 0.42, -0.02]} rotation={[0, 0, -0.18]}>
        <cylinderGeometry args={[0.025, 0.03, 0.8, 12]} />
        <meshStandardMaterial color="#373248" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0.12, 0.84, 0.04]} rotation={[0, 0, 0.55]}>
        <cylinderGeometry args={[0.022, 0.025, 0.52, 12]} />
        <meshStandardMaterial color="#373248" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0.3, 0.9, 0.06]} rotation={[0, 0, -0.45]}>
        <coneGeometry args={[0.2, 0.26, 24, 1, true]} />
        <meshStandardMaterial
          color={hovered ? "#494061" : "#2d283c"}
          metalness={0.5}
          roughness={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0.33, 0.83, 0.06]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial
          color={lampOn ? "#ffd27d" : "#443d54"}
          emissive={lampOn ? "#f59e0b" : "#000000"}
          emissiveIntensity={lampOn ? 2.4 : 0}
        />
      </mesh>
      {lampOn && (
        <pointLight
          position={[0.35, 0.75, 0.12]}
          color="#ffb347"
          intensity={14}
          distance={5.2}
          decay={2}
        />
      )}
    </group>
  );
}

function DeskPlant() {
  return (
    <group position={[1.95, 0.9, 0.35]}>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.18, 0.13, 0.28, 18]} />
        <meshStandardMaterial color="#2c2839" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.16, 16]} />
        <meshStandardMaterial color="#2d201c" roughness={0.95} />
      </mesh>
      {[
        [0, 0.42, 0, 0.12, 0],
        [-0.08, 0.39, 0.06, -0.35, 0.4],
        [0.09, 0.4, -0.05, 0.38, -0.3],
        [0.04, 0.44, 0.08, 0.22, 0.45],
      ].map(([x, y, z, rx, rz], idx) => (
        <mesh key={idx} position={[x, y, z]} rotation={[rx, 0, rz]}>
          <capsuleGeometry args={[0.032, 0.22, 4, 8]} />
          <meshStandardMaterial color="#2ea87e" roughness={0.65} />
        </mesh>
      ))}
    </group>
  );
}

function Workstation({ reducedMotion }) {
  const screen = ScreenTexture();
  const [lampOn, setLampOn] = useState(true);

  return (
    <>
      <color attach="background" args={["#0b0a12"]} />
      <fog attach="fog" args={["#0b0a12", 12, 24]} />
      <ambientLight intensity={1.2} />
      <spotLight position={[-3, 7, 5]} angle={0.52} penumbra={0.7} intensity={60} color="#c4b5fd" />
      <pointLight position={[2.4, 1.7, 0.3]} intensity={28} color="#9059ff" distance={4} />
      <pointLight position={[-2.5, 1.2, -0.4]} intensity={10} color="#45d8c3" distance={4} />
      <Stars radius={45} depth={18} count={520} factor={1.5} saturation={0.2} fade speed={0.2} />

      <mesh position={[0, -0.18, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#11101a" roughness={0.92} />
      </mesh>

      <HoverMaterial position={[0, 0.81, 0]} args={[6.3, 0.17, 2.8]} color="#25212d" />
      {[[-2.55, 0.36, -1.12], [2.55, 0.36, -1.12], [-2.55, 0.36, 1.12], [2.55, 0.36, 1.12]].map((position) => (
        <HoverMaterial key={position.join(",")} position={position} args={[0.14, 0.76, 0.14]} color="#17161f" />
      ))}
      <mesh position={[0, 0.715, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.8, 0.08]} />
        <meshBasicMaterial color="#8b5cf6" />
      </mesh>

      <HoverMaterial position={[-0.25, 2.1, -0.82]} args={[3.5, 2.05, 0.16]} color="#22202b" />
      <mesh position={[-0.25, 2.1, -0.729]}>
        <planeGeometry args={[3.25, 1.78]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
      <mesh position={[-0.25, 1.025, -0.82]}>
        <cylinderGeometry args={[0.09, 0.1, 0.12, 20]} />
        <meshStandardMaterial color="#4a4557" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[-0.25, 1.34, -0.82]}>
        <cylinderGeometry args={[0.065, 0.08, 0.52, 16]} />
        <meshStandardMaterial color="#373342" metalness={0.78} roughness={0.25} />
      </mesh>
      <mesh position={[-0.25, 0.927, -0.82]}>
        <cylinderGeometry args={[0.48, 0.48, 0.045, 32]} />
        <meshStandardMaterial color="#33303c" metalness={0.7} roughness={0.3} />
      </mesh>

      <Speaker position={[-2.43, 0.93, -0.6]} />
      <Speaker position={[1.42, 0.93, -0.6]} />
      <StudioLamp lampOn={lampOn} onToggle={() => setLampOn((prev) => !prev)} />
      <DeskPlant />

      {/* Sticky notes on monitor bezel */}
      <mesh position={[-1.88, 2.88, -0.725]} rotation={[0, 0, -0.06]}>
        <planeGeometry args={[0.26, 0.26]} />
        <meshStandardMaterial color="#f5c96b" roughness={0.85} />
      </mesh>
      <mesh position={[1.38, 2.74, -0.725]} rotation={[0, 0, 0.08]}>
        <planeGeometry args={[0.24, 0.24]} />
        <meshStandardMaterial color="#87e8d8" roughness={0.85} />
      </mesh>

      {/* Desk notebook */}
      <group position={[-1.48, 0.915, 0.72]} rotation={[0, 0.14, 0]}>
        <mesh>
          <boxGeometry args={[0.62, 0.045, 0.82]} />
          <meshStandardMaterial color="#27243b" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.025, 0]}>
          <boxGeometry args={[0.56, 0.01, 0.76]} />
          <meshStandardMaterial color="#ebe5d8" roughness={0.9} />
        </mesh>
      </group>

      <HoverMaterial position={[2.18, 1.55, -0.48]} args={[0.95, 1.45, 1.05]} color="#191823" />
      <mesh position={[2.18, 1.55, 0.055]}>
        <boxGeometry args={[0.79, 1.29, 0.018]} />
        <meshPhysicalMaterial color="#2b243d" transparent opacity={0.48} metalness={0.62} roughness={0.15} />
      </mesh>
      <Fan position={[2.18, 1.88, 0.08]} color="#b37cff" />
      <Fan position={[2.18, 1.25, 0.08]} color="#58dbc7" />
      <mesh position={[2.18, 2.32, -0.48]}>
        <boxGeometry args={[0.7, 0.03, 0.035]} />
        <meshStandardMaterial color="#b37cff" emissive="#9654ff" emissiveIntensity={2} />
      </mesh>

      <HoverMaterial position={[0, 0.93, 0.83]} args={[2.3, 0.09, 0.78]} color="#1a1923" />
      <KeyGrid />
      <mesh position={[0.04, 0.966, 0.84]}>
        <boxGeometry args={[0.58, 0.025, 0.11]} />
        <meshStandardMaterial color="#605277" metalness={0.3} roughness={0.5} />
      </mesh>
      <HoverMaterial position={[1.62, 1.04, 0.84]} args={[0.36, 0.16, 0.53]} color="#292735" geometry="sphere" />
      <mesh position={[1.62, 1.11, 0.8]}>
        <boxGeometry args={[0.035, 0.06, 0.04]} />
        <meshStandardMaterial color="#8e82a9" />
      </mesh>

      <Chair />
      <Suspense fallback={null}>
        <PortraitAtDesk reducedMotion={reducedMotion} />
        {portfolioTags.map((item) => <PortfolioTag key={item.category} item={item} />)}
      </Suspense>
      <ContactShadows position={[0, -0.15, 0]} opacity={0.42} scale={12} blur={2.5} far={5} />
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={7.3}
        maxDistance={11}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.15}
        target={[0, 1.38, 0]}
        enableDamping
        dampingFactor={0.06}
      />
    </>
  );
}

export default function WorkstationScene({ reducedMotion = false }) {
  return (
    <Canvas
      shadows
      frameloop={reducedMotion ? "demand" : "always"}
      dpr={[1, 1.5]}
      camera={{ position: [7.4, 5.7, 9.8], fov: 42 }}
      gl={{ antialias: true, alpha: false, powerPreference: "low-power" }}
      aria-label="Interactive 3D developer workstation. Drag to rotate the scene."
    >
      <Workstation reducedMotion={reducedMotion} />
    </Canvas>
  );
}
