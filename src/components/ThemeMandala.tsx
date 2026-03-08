import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

const MandalaDecoration = () => {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            // Elegant slow rotation
            groupRef.current.rotation.z = state.clock.elapsedTime * 0.08;
            groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
            groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
        }
    });

    const materialProps = {
        color: '#ffb347', // Saffron gold matching the theme
        roughness: 0.2,
        metalness: 1,
        emissive: '#d35400',
        emissiveIntensity: 0.6,
    };

    return (
        <group ref={groupRef} scale={1.8}>
            {/* Center Jewel */}
            <mesh>
                <icosahedronGeometry args={[0.4, 0]} />
                <meshStandardMaterial {...materialProps} />
            </mesh>

            {/* Inner Ring */}
            <mesh>
                <torusGeometry args={[1.2, 0.04, 32, 100]} />
                <meshStandardMaterial {...materialProps} />
            </mesh>

            {/* Inner Petals (using tilted cones to make star/lotus effect) */}
            {Array.from({ length: 8 }).map((_, i) => (
                <group key={`inner-petal-${i}`} rotation={[0, 0, (i * Math.PI) / 4]}>
                    <mesh position={[0, 0.8, 0]} rotation={[0, 0, 0]}>
                        <coneGeometry args={[0.15, 0.8, 4]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                </group>
            ))}

            {/* Middle Ring */}
            <mesh>
                <torusGeometry args={[2.0, 0.02, 32, 100]} />
                <meshStandardMaterial {...materialProps} />
            </mesh>

            {/* Outer Petals / Tips */}
            {Array.from({ length: 16 }).map((_, i) => (
                <group key={`outer-petal-${i}`} rotation={[0, 0, (i * Math.PI) / 8]}>
                    <mesh position={[0, 2.0, 0]} rotation={[0, 0, 0]}>
                        <coneGeometry args={[0.08, 0.4, 16]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                </group>
            ))}

            {/* Outer Dots */}
            {Array.from({ length: 16 }).map((_, i) => (
                <group key={`dot-${i}`} rotation={[0, 0, (i * Math.PI) / 8 + Math.PI / 16]}>
                    <mesh position={[0, 2.3, 0]}>
                        <sphereGeometry args={[0.06, 16, 16]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                </group>
            ))}
        </group>
    );
};

export const ThemeMandala = () => {
    return (
        <div className="absolute inset-y-0 right-[-20%] w-[120%] lg:w-1/2 z-0 pointer-events-none mix-blend-screen opacity-70">
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                <ambientLight intensity={0.8} />
                <directionalLight position={[5, 10, 8]} intensity={2} color="#f39c12" />
                <directionalLight position={[-5, -10, -8]} intensity={1} color="#e74c3c" />
                <Environment preset="night" />
                <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                    {/* Tilt it slightly so it feels like it's glowing behind the restaurant content */}
                    <group rotation={[-0.2, -0.3, 0]} position={[1, 0, 0]}>
                        <MandalaDecoration />
                    </group>
                </Float>
            </Canvas>
        </div>
    );
};

export default ThemeMandala;
