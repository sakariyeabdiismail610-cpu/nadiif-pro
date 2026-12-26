"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Environment, RoundedBox, Text } from "@react-three/drei";

function Bottle() {
  return (
    <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.3}>
      <group rotation={[0.05, -0.25, -0.05]}>

        {/* Main bottle */}
        <RoundedBox
          args={[1.65, 2.5, 0.8]}
          radius={0.22}
          smoothness={5}
          position={[0, -0.15, 0]}
        >
          <meshPhysicalMaterial
            color="#a8c58b"
            roughness={0.2}
            metalness={0.05}
            clearcoat={1}
          />
        </RoundedBox>

        {/* Bottle neck */}
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[0.3, 0.4, 0.35, 32]} />
          <meshStandardMaterial color="#e8eddf" />
        </mesh>

        {/* Spray head */}
        <RoundedBox
          args={[0.85, 0.35, 0.45]}
          radius={0.1}
          position={[0.12, 1.55, 0]}
        >
          <meshStandardMaterial color="#183b2c" roughness={0.25} />
        </RoundedBox>

        {/* Spray nozzle */}
        <mesh position={[0.58, 1.55, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.35, 24]} />
          <meshStandardMaterial color="#e8eddf" />
        </mesh>

        {/* Front label */}
        <RoundedBox
          args={[1.35, 1.05, 0.035]}
          radius={0.08}
          position={[0, -0.1, 0.42]}
        >
          <meshStandardMaterial color="#f7f7f0" />
        </RoundedBox>

        {/* Brand name */}
        <Text
          position={[0, 0.13, 0.45]}
          fontSize={0.2}
          color="#183b2c"
          anchorX="center"
          anchorY="middle"
        >
          NADIIF PRO
        </Text>

        <Text
          position={[0, -0.18, 0.45]}
          fontSize={0.09}
          color="#55734b"
          anchorX="center"
          anchorY="middle"
        >
          PREMIUM CLEANING
        </Text>

        <Text
          position={[0, -0.43, 0.45]}
          fontSize={0.07}
          color="#55734b"
          anchorX="center"
          anchorY="middle"
        >
          PURE. FRESH. CLEAN.
        </Text>

        {/* Floating bubbles */}
        {[[-1.3, 1.2, 0], [1.35, 0.8, 0.2], [1.2, -1.3, 0], [-1.2, -1, 0.2]].map(
          (position, index) => (
            <mesh key={index} position={position as [number, number, number]}>
              <sphereGeometry args={[0.12, 20, 20]} />
              <meshPhysicalMaterial
                color="#e8eddf"
                roughness={0.05}
                metalness={0.1}
                transparent
                opacity={0.8}
              />
            </mesh>
          )
        )}
      </group>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={1}
        gl={{ antialias: false, alpha: true }}
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[4, 5, 5]} intensity={2.5} />
        <pointLight position={[-4, -2, 3]} intensity={1.5} />

        <Bottle />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}