import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

const imageUrls = [
  "/images/tech_stack/react2.webp",
  "/images/tech_stack/next2.webp",
  "/images/tech_stack/node2.webp",
  "/images/tech_stack/express.webp",
  "/images/tech_stack/mongo.webp",
  "/images/tech_stack/mysql.webp",
  "/images/tech_stack/typescript.webp",
  "/images/tech_stack/javascript.webp",
  "/images/tech_stack/c_sharp.webp",
  "/images/tech_stack/netcore.webp",
  "/images/tech_stack/angular.webp",
  "/images/tech_stack/python.webp",
  "/images/tech_stack/sql.webp",
  "/images/tech_stack/azure.webp",
  "/images/tech_stack/aws.webp",
  "/images/tech_stack/postman.webp",
];

const sphereGeometry = new THREE.SphereGeometry(1, 36, 36);

const spheres = [...Array(30)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;

    delta = Math.min(0.1, delta);

    const impulse = vec
      .copy(api.current.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive || !ref.current) return;

    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );

    ref.current.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const workSection = document.getElementById("work");
      if (!workSection) return;

      const rect = workSection.getBoundingClientRect();
      setIsActive(rect.top < window.innerHeight && rect.bottom > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // IMPORTANT: load textures inside the component
  const loadedTextures = useLoader(THREE.TextureLoader, imageUrls);

  const materials = useMemo(() => {
    return loadedTextures.map((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.needsUpdate = true;

      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 1024;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          color: "#ffffff",
        });
      }

      // Solid white badge so balls are never dark/black
      ctx.clearRect(0, 0, 1024, 1024);

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(512, 512, 500, 0, Math.PI * 2);
      ctx.fill();

      // soft glossy highlight
      const gloss = ctx.createLinearGradient(0, 80, 0, 520);
      gloss.addColorStop(0, "rgba(255,255,255,0.95)");
      gloss.addColorStop(0.35, "rgba(255,255,255,0.28)");
      gloss.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gloss;
      ctx.beginPath();
      ctx.arc(512, 340, 340, Math.PI, 0);
      ctx.fill();

      // subtle badge rim
      ctx.lineWidth = 10;
      ctx.strokeStyle = "rgba(235,235,235,0.95)";
      ctx.beginPath();
      ctx.arc(512, 512, 498, 0, Math.PI * 2);
      ctx.stroke();

      const img = texture.image as HTMLImageElement;
      const maxSize = 620;
      const aspect = img.width / img.height;

      let drawWidth = maxSize;
      let drawHeight = maxSize;

      if (aspect > 1) {
        drawHeight = maxSize / aspect;
      } else {
        drawWidth = maxSize * aspect;
      }

      ctx.drawImage(
        img,
        (1024 - drawWidth) / 2,
        (1024 - drawHeight) / 2,
        drawWidth,
        drawHeight
      );

      const badgeTexture = new THREE.CanvasTexture(canvas);
      badgeTexture.colorSpace = THREE.SRGBColorSpace;
      badgeTexture.wrapS = THREE.ClampToEdgeWrapping;
      badgeTexture.wrapT = THREE.ClampToEdgeWrapping;
      badgeTexture.needsUpdate = true;

      return new THREE.MeshPhysicalMaterial({
        map: badgeTexture,
        color: "#ffffff",
        emissive: "#ffffff",
        emissiveMap: badgeTexture,
        emissiveIntensity: 0.08,
        metalness: 0.08,
        roughness: 0.95,
        clearcoat: 0.03,
        envMapIntensity: 0.15,
      });
    });
  }, [loadedTextures]);

  const assignedMaterials = useMemo(() => {
    const result: THREE.MeshPhysicalMaterial[] = [];

    // show every image at least once
    materials.forEach((mat) => result.push(mat));

    while (result.length < spheres.length) {
      result.push(materials[Math.floor(Math.random() * materials.length)]);
    }

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }, [materials]);

  return (
    <div className="techstack">
      <h2>MY TECHSTACK</h2>

      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => {
          state.gl.toneMappingExposure = 1.5;
        }}
        className="tech-canvas"
      >
        <ambientLight intensity={1.2} />

        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[512, 512]}
        />

        <directionalLight position={[0, 5, -4]} intensity={1.6} />

        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />

          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              {...props}
              material={assignedMaterials[i]}
              isActive={isActive}
            />
          ))}
        </Physics>

        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.35}
          environmentRotation={[0, 4, 2]}
        />

        <EffectComposer enableNormalPass={false}>
          <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;