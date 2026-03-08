import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

// Represents a golden/saffron glowing particle or spice flake
const SpiceParticle = ({ position, scale, speed, color }: any) => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += speed * 0.01;
            meshRef.current.rotation.y += speed * 0.012;
            meshRef.current.position.y += Math.sin(state.clock.elapsedTime * speed) * 0.005;
        }
    });

    return (
        <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
            <mesh ref={meshRef} position={position} scale={scale}>
                <icosahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.2}
                    metalness={0.8}
                    emissive={color}
                    emissiveIntensity={0.2}
                />
            </mesh>
        </Float>
    );
};

const SpicesScene = () => {
    // Generate random particles
    const particles = useMemo(() => {
        const temp = [];
        const colors = ['#e67e22', '#d35400', '#f39c12', '#c0392b']; // Saffron, gold, reddish colors

        for (let i = 0; i < 40; i++) {
            const position = [
                (Math.random() - 0.5) * 20, // Spread nicely horizontally
                (Math.random() - 0.5) * 15, // Spread vertically
                (Math.random() - 0.5) * 10 - 5 // Depth
            ];
            const scale = Math.random() * 0.3 + 0.1;
            const speed = Math.random() * 1.5 + 0.5;
            const color = colors[Math.floor(Math.random() * colors.length)];

            temp.push({ position, scale, speed, color });
        }
        return temp;
    }, []);

    return (
        <>
            <ambientLight intensity={0.4} />
            <directionalLight position={[10, 10, 5]} intensity={1} color="#f39c12" />
            <Environment preset="city" />

            <PresentationControls
                global={false}
                cursor={true}
                snap={true}
                speed={1}
                zoom={1}
                rotation={[0, 0, 0]}
                polar={[-Math.PI / 4, Math.PI / 4]}
                azimuth={[-Math.PI / 4, Math.PI / 4]}
            >
                <group rotation={[0.2, 0.4, 0]}>
                    {particles.map((props, i) => (
                        <SpiceParticle key={i} {...props} />
                    ))}
                </group>
            </PresentationControls>
        </>
    );
};

export const FloatingSpices = () => {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen opacity-60">
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                <SpicesScene />
            </Canvas>
        </div>
    );
};

export default FloatingSpices;
