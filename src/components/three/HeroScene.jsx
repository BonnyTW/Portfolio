import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { skillCategories } from '../../data/portfolioData';
import {
  SiReact,
  SiJavascript,
  SiThreedotjs,
  SiHtml5,
  SiSpringboot,
  SiFastapi,
  SiGo,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiLinux,
  SiArduino,
  SiCplusplus,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';

const skillIconMap = {
  react: SiReact,
  javascript: SiJavascript,
  css: FaCss3Alt,
  threejs: SiThreedotjs,
  html: SiHtml5,
  springboot: SiSpringboot,
  fastapi: SiFastapi,
  go: SiGo,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  git: SiGit,
  docker: SiDocker,
  linux: SiLinux,
  iot: SiArduino,
  cpp: SiCplusplus,
};

function FloatingIcosahedron() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        position={[0, 0, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.1 : 1}
      >
        <icosahedronGeometry args={[1.8, 1]} />
        <MeshDistortMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={hovered ? 0.35 : 0.15}
          roughness={0.2}
          metalness={0.8}
          distort={hovered ? 0.4 : 0.25}
          speed={hovered ? 4 : 2}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function FloatingRing({ position, rotation, scale = 1, color = '#06b6d4' }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 + rotation[0];
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.15 + rotation[2];
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <torusGeometry args={[1, 0.02, 16, 100]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </mesh>
    </Float>
  );
}

/* Tech icon sprite orbiting the main shape */
function OrbitingIcon({ radius, speed, offset, iconKey, color, tiltFactor = 0.4 }) {
  const groupRef = useRef();
  const IconComponent = skillIconMap[iconKey] || SiReact;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    groupRef.current.position.x = Math.cos(t) * radius;
    groupRef.current.position.y = Math.sin(t * 0.7) * radius * tiltFactor;
    groupRef.current.position.z = Math.sin(t) * radius;
  });

  return (
    <group ref={groupRef}>
      <Html center distanceFactor={10}>
        <div 
          className="flex items-center justify-center p-2 rounded-full backdrop-blur-md transition-all duration-300 hover:scale-125 cursor-pointer pointer-events-auto"
          style={{ 
            color: color, 
            backgroundColor: 'rgba(15, 23, 42, 0.8)', 
            border: `1.5px solid color-mix(in srgb, ${color} 50%, transparent)`,
            boxShadow: `0 0 15px color-mix(in srgb, ${color} 30%, transparent)`
          }}
        >
          <IconComponent size={20} />
        </div>
      </Html>
    </group>
  );
}

/* Collect skills from data and assign orbit params */
function useOrbitingSkills() {
  return useMemo(() => {
    const allSkills = skillCategories.flatMap((cat) =>
      cat.skills.map((s) => ({ name: s.name, color: cat.color, icon: s.icon }))
    );
    // Distribute evenly around the orbits
    return allSkills.map((skill, i) => {
      const total = allSkills.length;
      const angle = (i / total) * Math.PI * 2;
      const ring = i % 3; // 3 orbit bands
      const radii = [2.8, 3.3, 3.8];
      const speeds = [0.35, 0.28, 0.22];
      const tilts = [0.4, 0.55, 0.3];
      return {
        label: skill.name,
        iconKey: skill.icon,
        color: skill.color,
        radius: radii[ring],
        speed: speeds[ring],
        offset: angle,
        tilt: tilts[ring],
      };
    });
  }, []);
}

export default function HeroScene() {
  const orbitingSkills = useOrbitingSkills();

  return (
    <group>
      {/* OrbitControls for mouse-based 3D rotation */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 1.3}
        dampingFactor={0.08}
        rotateSpeed={0.8}
      />

      {/* Main object */}
      <FloatingIcosahedron />

      {/* Orbiting rings */}
      <FloatingRing position={[0, 0, 0]} rotation={[0.5, 0, 0.3]} scale={1.8} color="#6366f1" />
      <FloatingRing position={[0, 0, 0]} rotation={[1.2, 0.5, 0.8]} scale={2.4} color="#06b6d4" />
      <FloatingRing position={[0, 0, 0]} rotation={[0.8, 1, 0.2]} scale={3} color="#a78bfa" />

      {/* Orbiting tech icons */}
      {orbitingSkills.map((skill, i) => (
        <OrbitingIcon
          key={skill.label}
          radius={skill.radius}
          speed={skill.speed}
          offset={skill.offset}
          iconKey={skill.iconKey}
          color={skill.color}
          tiltFactor={skill.tilt}
        />
      ))}

      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#6366f1" />
      <pointLight position={[-5, -3, 3]} intensity={0.5} color="#06b6d4" />
      <pointLight position={[0, -5, -5]} intensity={0.3} color="#f472b6" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        color="#818cf8"
      />
    </group>
  );
}

