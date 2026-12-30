import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, RoundedBox } from '@react-three/drei';

function ESP32Board({ isRunning }) {
  const [activeLed, setActiveLed] = useState(0);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setActiveLed((prev) => (prev === 0 ? 1 : 0));
    }, 500);
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <group position={[0, -0.2, 0]}>
      {/* Breadboard Base */}
      <RoundedBox args={[5.5, 0.25, 3.2]} radius={0.05} position={[0, 0, 0]}>
        <meshStandardMaterial color="#e2e8f0" />
      </RoundedBox>

      {/* ESP32 PCB */}
      <RoundedBox args={[2.2, 0.12, 1.3]} radius={0.03} position={[-1.1, 0.25, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </RoundedBox>

      {/* ESP32 Metal RF Shield */}
      <RoundedBox args={[0.9, 0.15, 0.85]} radius={0.02} position={[-1.5, 0.35, 0]}>
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </RoundedBox>
      <Text position={[-1.5, 0.44, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.14} color="#0f172a">
        ESP32
      </Text>

      {/* Red LED */}
      <mesh position={[1.2, 0.35, -0.4]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={isRunning && activeLed === 0 ? 2.5 : 0.1}
        />
      </mesh>

      {/* Cyan LED */}
      <mesh position={[1.2, 0.35, 0.4]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={isRunning && activeLed === 1 ? 2.5 : 0.1}
        />
      </mesh>
    </group>
  );
}

export default function CircuitViewer3D({ isRunning }) {
  return (
    <div className="h-72 w-full rounded-lg overflow-hidden bg-slate-950 border border-slate-800">
      <Canvas camera={{ position: [0, 3.5, 4.2], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} />
        <ESP32Board isRunning={isRunning} />
        <OrbitControls enablePan={true} enableZoom={true} />
      </Canvas>
    </div>
  );
}
