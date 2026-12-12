import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, ContactShadows, Environment, useGLTF } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { Box3, type Group, MathUtils, MeshStandardMaterial, Vector3 } from 'three';

function Logo({ onReady }: { onReady: () => void }) {
    const { scene } = useGLTF('/base_basic_pbr.glb', '/draco/');
    const rig = useRef<Group>(null);
    const elapsed = useRef(0);
    const modelHeight = useMemo(() => new Box3().setFromObject(scene).getSize(new Vector3()).y, [scene]);
    const scale = 1.8;

    useEffect(() => onReady(), [onReady]);

    useFrame(({ pointer }, delta) => {
        if (!rig.current) return;
        const dt = Math.min(delta, 0.05);
        elapsed.current += dt;
        const t = elapsed.current;
        rig.current.position.y = Math.sin(t * 1.2) * 0.11;
        rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, Math.sin(t * 0.65) * 0.55 + pointer.x * 0.42, 4, dt);
        rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, Math.sin(t * 0.95) * 0.1 - pointer.y * 0.28, 4, dt);
    });

    useEffect(() => {
        scene.traverse((child) => {
            if (!('material' in child)) return;
            const mesh = child as unknown as { material: MeshStandardMaterial | MeshStandardMaterial[] };
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const mat of materials) {
                if (mat instanceof MeshStandardMaterial) {
                    mat.onBeforeCompile = (shader) => {
                        if (shader.fragmentShader.includes('glowMask')) return;
                        shader.fragmentShader = shader.fragmentShader.replace(
                            '#include <emissivemap_fragment>',
                            `#include <emissivemap_fragment>
                    float warmth = clamp(diffuseColor.r - diffuseColor.b, 0.0, 1.0);
                    float glowMask = smoothstep(0.12, 0.8, warmth);
                    totalEmissiveRadiance += diffuseColor.rgb * glowMask * 0.9;`
                        );
                    };
                    mat.needsUpdate = true;
                }
            }
        });
    }, [scene]);

    // Ground the floating mark with a soft contact shadow just below its lowest point.
    const shadowY = -(modelHeight * scale) / 2 - 0.35;

    return (
        <>
            <group ref={rig}>
                <Center>
                    <primitive object={scene} scale={scale} />
                </Center>
            </group>
            <ContactShadows position={[0, shadowY, 0]} opacity={0.35} scale={6} blur={2.8} far={3} frames={1} resolution={256} color="#000000" />
        </>
    );
}

export default function HeroLogo3D() {
    const container = useRef<HTMLDivElement>(null);
    const [light, setLight] = useState(false);
    useEffect(() => {
        const syncTheme = () => setLight(document.documentElement.dataset.theme === 'light');
        syncTheme();
        const observer = new MutationObserver(syncTheme);
        observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
        return () => observer.disconnect();
    }, []);

    const [running, setRunning] = useState(false);
    useEffect(() => {
        const element = container.current;
        if (!element) return;
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let visible = false;
        const update = () => setRunning(visible && !motion.matches && !document.hidden);
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        });
        observer.observe(element);
        motion.addEventListener('change', update);
        document.addEventListener('visibilitychange', update);
        return () => {
            observer.disconnect();
            motion.removeEventListener('change', update);
            document.removeEventListener('visibilitychange', update);
        };
    }, []);

    const [ready, setReady] = useState(false);
    const handleReady = useCallback(() => setReady(true), []);

    return (
        <div
            ref={container}
            data-ready={ready}
            style={{
                width: '100%',
                height: '100%',
                opacity: ready ? 1 : 0,
                transition: 'opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
        >
            <Canvas frameloop={running ? "always" : "demand"} camera={{ position: [0, 0, 6.4], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[0, 6, 2]} intensity={1.8} />
                <directionalLight position={[3, 4, 3]} intensity={0.7} />
                <directionalLight position={[-3, -2, -3]} intensity={0.3} />
                <Suspense fallback={null}>
                    <Logo onReady={handleReady} />
                    {/* Self-hosted copy of drei's "city" preset
                        (potsdamer_platz_1k), downscaled to 512x256. Using the
                        `preset` prop instead would fetch 1.5 MB from
                        raw.githack.com on every visit, putting the hero's
                        lighting behind a third-party CDN. */}
                    <Environment
                        files="/hdr/potsdamer-platz-512.hdr"
                        environmentIntensity={0.8}
                    />
                </Suspense>
                {!light && <EffectComposer>
                    <Bloom mipmapBlur intensity={1.3} luminanceThreshold={0.35} luminanceSmoothing={0.25} radius={0.6} />
                </EffectComposer>}
            </Canvas>
        </div>
    );
}

useGLTF.preload('/base_basic_pbr.glb', '/draco/');
