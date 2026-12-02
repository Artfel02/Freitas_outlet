"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { Group } from "three";

function Sneaker() {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  const soleGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.05, 0.02);
    shape.quadraticCurveTo(-2.22, 0.13, -2.02, 0.23);
    shape.lineTo(1.33, 0.23);
    shape.quadraticCurveTo(1.68, 0.21, 1.76, 0.04);
    shape.quadraticCurveTo(1.77, -0.02, 1.58, -0.06);
    shape.lineTo(-1.78, -0.06);
    shape.quadraticCurveTo(-2.02, -0.06, -2.05, 0.02);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.78,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.045,
      bevelThickness: 0.045,
      curveSegments: 12,
    });
  }, []);

  const upperGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2, 0.22);
    shape.quadraticCurveTo(-2.08, 0.62, -1.66, 0.87);
    shape.quadraticCurveTo(-1.22, 1.12, -0.74, 0.91);
    shape.quadraticCurveTo(-0.3, 0.71, 0.04, 0.77);
    shape.quadraticCurveTo(0.64, 0.91, 1.13, 0.51);
    shape.quadraticCurveTo(1.39, 0.36, 1.5, 0.22);
    shape.lineTo(-2, 0.22);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.7,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.075,
      bevelThickness: 0.08,
      curveSegments: 18,
    });
  }, []);

  const panelGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.32, 0.37);
    shape.quadraticCurveTo(-0.92, 0.82, -0.47, 0.69);
    shape.quadraticCurveTo(-0.74, 0.32, -1.27, 0.28);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      curveSegments: 12,
    });
  }, []);

  const markGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.47, 0.37);
    shape.quadraticCurveTo(0.01, 0.49, 0.58, 0.69);
    shape.quadraticCurveTo(0.32, 0.36, -0.08, 0.22);
    shape.quadraticCurveTo(-0.43, 0.1, -0.91, 0.15);
    shape.quadraticCurveTo(-0.61, 0.27, -0.47, 0.37);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.025,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.018,
      bevelThickness: 0.018,
      curveSegments: 16,
    });
  }, []);

  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    group.current.rotation.y = Math.sin(elapsed.current * 0.28) * 0.18 + pointer.x * 0.12;
    group.current.rotation.x = pointer.y * 0.08;
    group.current.position.y = -0.05 + Math.sin(elapsed.current * 0.9) * 0.025;
  });

  return (
    <group
      ref={group}
      rotation={[0.08, -0.28, 0.03]}
      position={[0, -0.05, 0]}
      scale={0.84}
    >
      <mesh geometry={soleGeometry} position={[0, 0, -0.39]} castShadow receiveShadow>
        <meshStandardMaterial color="#111111" roughness={0.54} />
      </mesh>
      <mesh geometry={upperGeometry} position={[0, 0.12, -0.35]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#e7e7e7"
          roughness={0.5}
          clearcoat={0.28}
          clearcoatRoughness={0.5}
        />
      </mesh>
      <mesh geometry={panelGeometry} position={[0, 0.12, 0.37]} castShadow>
        <meshStandardMaterial color="#242424" roughness={0.58} />
      </mesh>
      <mesh geometry={markGeometry} position={[0, 0.12, 0.405]} castShadow>
        <meshStandardMaterial color="#111111" roughness={0.32} />
      </mesh>
      {[-0.65, -0.35, -0.05, 0.25].map((x) => (
        <mesh
          key={x}
          position={[x, 0.78 - Math.max(0, x) * 0.16, 0.05]}
          rotation={[0, 0, -0.22]}
          castShadow
        >
          <boxGeometry args={[0.42, 0.035, 0.045]} />
          <meshStandardMaterial color="#555555" roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[-0.54, 0.81, 0.02]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#222222" metalness={0.18} roughness={0.36} />
      </mesh>
      <mesh position={[-0.88, 0.79, 0.02]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#222222" metalness={0.18} roughness={0.36} />
      </mesh>
    </group>
  );
}

export default function ShoeScene() {
  return (
    <Canvas
      camera={{ position: [0, 1.1, 5.4], fov: 34 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={<div className="shoe-scene-loading" />}
    >
      <ambientLight intensity={1.6} />
      <directionalLight position={[3, 5, 5]} intensity={3.3} />
      <pointLight position={[-3, 1, 2]} intensity={25} color="#ffffff" />
      <pointLight position={[2, -1, -2]} intensity={8} color="#ffffff" />
      <Sneaker />
    </Canvas>
  );
}
