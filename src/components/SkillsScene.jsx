import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Html, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const planets = [
  { name: "Python", position: [-1.4, 0.55, 0.4], color: "#f1c75b", scale: 0.55, shape: "sphere" },
  { name: "SQL", position: [0, 1.05, 0.1], color: "#a98aff", scale: 0.68, shape: "octahedron" },
  { name: "Flutter", position: [1.45, 0.48, -0.1], color: "#54c8ed", scale: 0.5, shape: "icosahedron" },
  { name: "Firebase", position: [0.72, -0.65, 0.6], color: "#f29d49", scale: 0.48, shape: "tetrahedron" },
  { name: "React", position: [-0.94, -0.78, -0.6], color: "#61d8f0", scale: 0.38, shape: "icosahedron" },
  { name: "AWS", position: [1.7, -0.52, -0.55], color: "#f2a94b", scale: 0.34, shape: "octahedron" },
  { name: "JavaScript", position: [-1.98, -0.35, -0.5], color: "#e9d264", scale: 0.32, shape: "box" },
];

function Planet({ item, onFocus }) {
  const Geometry = item.shape === "box" ? "boxGeometry" : `${item.shape}Geometry`;
  return (
    <Float speed={1.5} rotationIntensity={0.38} floatIntensity={0.34}>
      <group position={item.position}>
        <mesh
          onPointerOver={(event) => { event.stopPropagation(); onFocus(item.name); document.body.style.cursor = "pointer"; }}
          onPointerOut={() => { onFocus(""); document.body.style.cursor = "default"; }}
        >
          <Geometry args={item.shape === "box" ? [item.scale * 1.6, item.scale * 1.6, item.scale * 1.6] : [item.scale, 1]} />
          <meshStandardMaterial color={item.color} metalness={0.35} roughness={0.23} emissive={item.color} emissiveIntensity={0.18} />
        </mesh>
        <mesh rotation={[0.5, 0, 0.3]} scale={item.scale * 1.34}>
          <torusGeometry args={[1, 0.012, 6, 48]} />
          <meshBasicMaterial color={item.color} transparent opacity={0.48} />
        </mesh>
        <Html center distanceFactor={8} position={[0, -item.scale - 0.18, 0]}>
          <span className="planet-label">{item.name}</span>
        </Html>
      </group>
    </Float>
  );
}

export default function SkillsScene({ onFocus, reducedMotion = false }) {
  const [hovered, setHovered] = useState("");
  const setFocus = (name) => {
    setHovered(name);
    onFocus(name);
  };

  return (
    <div className={`skills-canvas ${hovered ? "is-interacting" : ""}`} aria-label="Interactive 3D skill constellation. Hover over a shape or drag to rotate it.">
      <Canvas
        dpr={[1, 1.4]}
        frameloop={reducedMotion ? "demand" : "always"}
        camera={{ position: [0, 0, 7], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.7} />
        <pointLight position={[3, 3, 4]} intensity={22} color="#b8a4ff" />
        <Sparkles count={46} scale={5} size={2.1} speed={0.22} color="#c4b5fd" />
        <mesh rotation={[Math.PI / 2.4, 0, 0]} position={[0, 0, -1]}>
          <torusGeometry args={[2.5, 0.006, 4, 120]} />
          <meshBasicMaterial color="#9276d5" transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
        {planets.map((item) => <Planet key={item.name} item={item} onFocus={setFocus} />)}
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 2.7} maxPolarAngle={Math.PI / 1.65} />
      </Canvas>
    </div>
  );
}
