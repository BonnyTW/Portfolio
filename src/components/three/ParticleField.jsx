import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField({ count = 2000, color = '#6366f1', size = 0.015 }) {
  const meshRef = useRef();

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const opacities = new Float32Array(count);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Spread particles in a sphere
      const radius = 4 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      velocities[i3] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;

      opacities[i] = Math.random() * 0.5 + 0.2;
      sizes[i] = Math.random() * size + size * 0.5;
    }

    return { positions, velocities, opacities, sizes };
  }, [count, size]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const geometry = meshRef.current.geometry;
    const positionAttr = geometry.getAttribute('position');
    const time = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positionAttr.array[i3] += particles.velocities[i3];
      positionAttr.array[i3 + 1] += particles.velocities[i3 + 1];
      positionAttr.array[i3 + 2] += particles.velocities[i3 + 2];

      // Add subtle wave motion
      positionAttr.array[i3 + 1] += Math.sin(time * 0.3 + i * 0.01) * 0.001;

      // Reset if too far
      const dist = Math.sqrt(
        positionAttr.array[i3] ** 2 +
        positionAttr.array[i3 + 1] ** 2 +
        positionAttr.array[i3 + 2] ** 2
      );
      if (dist > 14) {
        const radius = 3 + Math.random() * 2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positionAttr.array[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positionAttr.array[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positionAttr.array[i3 + 2] = radius * Math.cos(phi);
      }
    }
    positionAttr.needsUpdate = true;

    // Subtle rotation
    meshRef.current.rotation.y = time * 0.02;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
