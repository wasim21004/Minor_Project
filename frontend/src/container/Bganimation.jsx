import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useLoader, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, useEnvironment, SpotLight } from '@react-three/drei';
import * as THREE from 'three';
import { TextureLoader } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, NoiseEffect } from 'postprocessing';
import { Mesh } from 'three';

function Models() {
  const gltf = useLoader(GLTFLoader, 'src/assets/final.gltf');
  return <primitive object={gltf.scene} />;
}

function usePointer() {
  const [pointer, setPointer] = useState(new THREE.Vector2());
  useEffect(() => {
    const onPointerMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPointer(new THREE.Vector2(x, y));
    };
    window.addEventListener('pointermove', onPointerMove);
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);
  return pointer;
}

function Spear({ spearRef }) {
  const { viewport } = useThree();
  const mouse = usePointer();
  useFrame(() => {
    const x = (mouse.x * viewport.width) / 2;
    const y = (mouse.y * viewport.height) / 2;
    if (spearRef.current) {
      spearRef.current.position.x = x;
      spearRef.current.position.z = -1*y; // updated for clarity
    }
  });
  return <mesh ref={spearRef} position={[0, -3.2, 0]} />;
}

function Instances({ count = 2000, spearRef }) {
  const { scene } = useGLTF('src/assets/final.gltf');
  const [colorMap, roughnessMap, normalMap] = useLoader(TextureLoader, [
    'src/assets/Untitled.png',
    'src/assets/roughness.png',
    'src/assets/normal.png',
  ]);
  const instancedMeshRef = useRef();
  const temp = new THREE.Object3D();
  const [geometry, setGeometry] = useState(null);
  const originalYPositions = useRef([]);

  // Extract geometry from the loaded scene
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh && !geometry) {
        setGeometry(child.geometry);
      }
    });
  }, [scene, geometry]);

  // Configure texture maps
  useEffect(() => {
    if (normalMap && colorMap && roughnessMap) {
      [normalMap, colorMap, roughnessMap].forEach((map) => {
        map.flipY = false;
        map.wrapS = map.wrapT = THREE.RepeatWrapping;
        map.offset.set(0, 0);
        map.repeat.set(1, 1);
        map.rotation = 0;
      });
    }
  }, [normalMap, colorMap, roughnessMap]);

  // Initialize instanced mesh positions
  useEffect(() => {
    if (instancedMeshRef.current && geometry) {
      const columns = Math.ceil(Math.sqrt(count));
      let index = 0;
      const gap = 2.02;
      const offset = ((columns - 1) * gap) / 2;

      for (let i = 0; i < columns; i++) {
        for (let j = 0; j < columns; j++) {
          if (index >= count) break;
          const y = -6;
          temp.position.set(i * gap - offset, y, j * gap - offset);
          temp.updateMatrix();
          instancedMeshRef.current.setMatrixAt(index, temp.matrix);
          originalYPositions.current[index] = y;
          index++;
        }
      }
      instancedMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [count, geometry]);
  // Animate each instance based on proximity to the spear
  useFrame(() => {
    if (instancedMeshRef.current && geometry && spearRef.current) {
      const tempMatrix = new THREE.Matrix4();
      const instancePos = new THREE.Vector3();
      const instanceQuat = new THREE.Quaternion();
      const instanceScale = new THREE.Vector3();
      const targetQuat = new THREE.Quaternion();
      const spearPos = spearRef.current.position;
      const spearRadius = 4.0;
      const maxRaise = 3.0;
      const lerpFactor = 0.2;
  

      for (let i = 0; i < count; i++) {
        instancedMeshRef.current.getMatrixAt(i, tempMatrix);
        tempMatrix.decompose(instancePos, instanceQuat, instanceScale);
        const originalY = originalYPositions.current[i];
        const dx = instancePos.x - spearPos.x;
        const dz = instancePos.z - spearPos.z;
        const horizontalDistance = Math.sqrt(dx * dx + dz * dz);
        let targetY = originalY;
        if (horizontalDistance < spearRadius) {
          // Compute a factor based on the horizontal distance from the spear
          const factor = 1 - horizontalDistance / spearRadius;
          // Compute the direction from the instance to the spear
          const direction = new THREE.Vector3().subVectors(spearPos, instancePos).normalize();
          // Assume the default forward direction is along the z-axis
          targetQuat.setFromUnitVectors(new THREE.Vector3(0, 0, 1), direction);
          targetY = originalY + factor * maxRaise;
          instanceScale.setScalar(1 - factor * 0.25);
          instanceQuat.slerp(targetQuat, factor * lerpFactor);
        } else {
          // Optionally, slowly revert to the default rotation (identity)
          instanceQuat.slerp(new THREE.Quaternion(), lerpFactor);
        }

        instancePos.y = THREE.MathUtils.lerp(instancePos.y, targetY, lerpFactor);
        tempMatrix.compose(instancePos, instanceQuat, instanceScale);
        instancedMeshRef.current.setMatrixAt(i, tempMatrix);
      }
      instancedMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  if (!geometry) return null;

  return (
    <>
    <instancedMesh ref={instancedMeshRef} rotation={[Math.PI / 2,0,0]} args={[geometry, null, count]}>
      <meshStandardMaterial map={colorMap} metalness={1} roughness={0.3} emissive={10} bloom={1}/>
    </instancedMesh>
    </>
  );
}

function Scene() {
  const spearRef = useRef();
  const env = useEnvironment({ files: 'src/assets/studio_small_02_4k.exr' });
  const spotlightRef = useRef();
  const spotLightsecondRef = useRef();
  const mouse = usePointer();

  useFrame(() => {
    if (spotlightRef.current) {
      spotlightRef.current.position.set(mouse.x * 10, mouse.y * 1, -10);
    }
    if(spotLightsecondRef.current){
      spotLightsecondRef.current.position.set((mouse.x * 10, mouse.y * 10, 0));
    }
  });

  return (
    <>
      <OrbitControls enableDamping enableZoom={false} enableRotate={false} enablePan={false} />
      <Instances spearRef={spearRef} />
      <Spear spearRef={spearRef} />
      {/* Uncomment to add environment mapping */}
      <Environment map={env} background={false} environmentIntensity={0.1} />
      <spotLight
        ref={spotlightRef}
        color="#805ad5"
        position={[Math.PI / 2, 0, 0]}
        angle={10}
        penumbra={10}
        intensity={300}
        castShadow
      />
          <SpotLight
        ref={spotLightsecondRef}
        color="#805ad5"
        position={[Math.PI, 0, 0]}
        angle={10}
        penumbra={10}
        intensity={300}
        castShadow
      />
    </>
  );
}

export const Bganimation = () => {
  const [composer, setComposer] = useState(null);

  return (
    <Canvas
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
      onCreated={({ gl, scene, camera }) => {
        gl.shadowMap.enabled = true;
        const effectComposer = new EffectComposer(gl);
        effectComposer.addPass(new RenderPass(scene, camera));

        const bloom = new BloomEffect({
          intensity: 1.5,
          radius: 0.6,
          luminanceThreshold: 0.8,
        });

        const noiseEffect = new NoiseEffect({
          blendFunction: 7,
          premultiply: true,
          opacity: 0.35,
        });

        effectComposer.addPass(new EffectPass(camera, bloom, noiseEffect));
        setComposer(effectComposer);

        const handleResize = () => {
          effectComposer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        gl.setAnimationLoop(() => {
          effectComposer.render();
        });
      }}
    >
      <Scene />
    </Canvas>
  );
};
