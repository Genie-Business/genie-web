import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

/**
 * The GenieApps hero scene: a stylised genie made of tapering, glowing
 * smoke rings, rising from a procedural lamp, built entirely from Three.js
 * primitives and shaders — no external model or texture files, so nothing
 * here depends on network access at build or runtime.
 *
 * Deliberately vanilla Three.js rather than react-three-fiber: it follows
 * the patterns in the supplied threejs-skills reference (scene/camera/
 * renderer setup, Lathe/Tube/Torus geometry, fresnel + rim-light shaders,
 * three-point lighting, spring-based procedural animation, and an
 * UnrealBloomPass composer) directly, and keeps this file's only
 * dependency as `three` itself.
 *
 * Usage: const scene = createGenieScene(container); ...; scene.destroy();
 */

const TEAL = new THREE.Color("#40C4DD");
const TEAL_LIGHT = new THREE.Color("#8FE6F2"); // top of the ring stack — bright but still a colour, not near-white
const TEAL_DEEP = new THREE.Color("#0E6B7D"); // base of the stack, close to the lamp
const TEAL_RIM = new THREE.Color("#7FE3EF"); // fresnel rim highlight — bright teal, never white, even where fresnel saturates
const GOLD = new THREE.Color("#E0A855");

export interface GenieSceneHandle {
  destroy: () => void;
  setPointer: (nx: number, ny: number) => void;
}

/** Critically-damped-ish spring used for the emergence "pop". Same pattern
 *  as threejs-animation's Spring class — a lightweight physical spring is a
 *  much more organic curve for "bursting out of a lamp" than a fixed ease. */
class Spring {
  position: number;
  velocity = 0;
  target: number;
  constructor(private stiffness: number, private damping: number, start: number) {
    this.position = start;
    this.target = start;
  }
  update(dt: number) {
    const force = -this.stiffness * (this.position - this.target);
    const dampingForce = -this.damping * this.velocity;
    this.velocity += (force + dampingForce) * dt;
    this.position += this.velocity * dt;
    return this.position;
  }
}

const smokeVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const smokeFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uGlowColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uPhase;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
    float fresnel = pow(1.0 - clamp(dot(viewDirection, normalize(vNormal)), 0.0, 1.0), 4.0);
    float shimmer = 0.85 + 0.15 * sin(uTime * 1.6 + uPhase);
    vec3 color = mix(uColor, uGlowColor, fresnel * 0.6) * shimmer;
    float alpha = uOpacity * (0.72 + 0.28 * fresnel);
    gl_FragColor = vec4(color, alpha);
  }
`;

const particleVertexShader = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  uniform float uTime;
  varying float vAlpha;
  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.5 + aPhase) * 0.09;
    pos.x += cos(uTime * 0.35 + aPhase) * 0.05;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (240.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = aScale;
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.0, d) * vAlpha;
    gl_FragColor = vec4(uColor, alpha * 0.75);
  }
`;

const shadowFragmentShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float alpha = smoothstep(1.0, 0.0, d) * 0.32;
    gl_FragColor = vec4(0.02, 0.06, 0.07, alpha);
  }
`;

const shadowVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/** A soft, shader-based radial-falloff disc standing in for a contact
 *  shadow. On the dark theme the lamp could get away without one — on a
 *  white background a floating 3D object needs some grounding or it reads
 *  as pasted-on rather than placed in a scene. */
function buildContactShadow(): THREE.Mesh {
  const geometry = new THREE.CircleGeometry(1.4, 48);
  const material = new THREE.ShaderMaterial({
    uniforms: {},
    vertexShader: shadowVertexShader,
    fragmentShader: shadowFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -0.02;
  return mesh;
}

function buildLamp(): THREE.Group {
  const group = new THREE.Group();

  const profile = [
    [0.0, 0.0],
    [0.5, 0.015],
    [0.82, 0.1],
    [0.94, 0.26],
    [0.8, 0.46],
    [0.54, 0.565],
    [0.33, 0.585],
    [0.29, 0.66],
    [0.33, 0.75],
  ].map(([x, y]) => new THREE.Vector2(x, y));

  const bodyGeometry = new THREE.LatheGeometry(profile, 48);
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x0f2a2e,
    metalness: 0.6,
    roughness: 0.45,
    emissive: 0x0b3138,
    emissiveIntensity: 0.35,
  });
  const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Neck rim — the gold accent that reads as "genie lamp" at a glance.
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.33, 0.028, 16, 40),
    new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.9, roughness: 0.2, emissive: GOLD, emissiveIntensity: 0.5 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.75;
  group.add(rim);

  // Spout — a curved tube arcing away from the body.
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.78, 0.32, 0),
    new THREE.Vector3(1.18, 0.42, 0.02),
    new THREE.Vector3(1.4, 0.28, 0.02),
    new THREE.Vector3(1.48, 0.16, 0),
  ]);
  const spout = new THREE.Mesh(new THREE.TubeGeometry(spoutCurve, 32, 0.055, 10, false), bodyMaterial);
  spout.castShadow = true;
  group.add(spout);

  // Handle — a partial-arc torus on the opposite side.
  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(0.26, 0.035, 10, 24, Math.PI * 1.35),
    bodyMaterial
  );
  handle.position.set(-0.68, 0.4, 0);
  handle.rotation.z = Math.PI * 0.62;
  handle.rotation.y = Math.PI / 2;
  group.add(handle);

  return group;
}

function makeSmokeMaterial(color: THREE.Color, opacity: number, phase: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: color },
      uGlowColor: { value: TEAL_RIM },
      uOpacity: { value: opacity },
      uTime: { value: 0 },
      uPhase: { value: phase },
    },
    vertexShader: smokeVertexShader,
    fragmentShader: smokeFragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    // Normal (not additive) blending: additive blending "adds light" onto
    // whatever is behind it, which reads as a glow only against a dark
    // backdrop. Against the site's white background the canvas behind this
    // geometry is transparent, so additive-blended semi-transparent shapes
    // barely register. Normal blending with genuinely saturated colours
    // (see the TEAL_DEEP/TEAL_LIGHT ramp above) reads as a solid, glossy,
    // coloured figure instead — the right look for a light theme.
    blending: THREE.NormalBlending,
  });
}

interface RingRig {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  baseY: number;
  baseRotSpeed: number;
  wobblePhase: number;
}

function buildGenieFigure() {
  const group = new THREE.Group();
  const rings: RingRig[] = [];
  const ringCount = 11;

  for (let i = 0; i < ringCount; i++) {
    const t = i / (ringCount - 1); // 0 at base, 1 near head
    const radius = THREE.MathUtils.lerp(0.86, 0.14, Math.pow(t, 0.85));
    const tube = radius * 0.24;
    const y = THREE.MathUtils.lerp(0.05, 2.55, t);
    const opacity = THREE.MathUtils.lerp(0.62, 0.97, t);
    const color = TEAL_DEEP.clone().lerp(TEAL_LIGHT, t);

    const geometry = new THREE.TorusGeometry(radius, Math.max(tube, 0.02), 16, 40);
    const material = makeSmokeMaterial(color, opacity, i * 0.7);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.y = y;
    group.add(mesh);

    rings.push({
      mesh,
      material,
      baseY: y,
      baseRotSpeed: 0.15 + (i % 3) * 0.08,
      wobblePhase: i * 1.1,
    });
  }

  // Head — smooth sphere with a small emissive "third eye" seam echoing the
  // wordmark's rounded letterforms, plus the small curl + tip from the icon.
  const headMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xeafbff,
    roughness: 0.25,
    metalness: 0,
    transmission: 0.25,
    thickness: 0.4,
    emissive: TEAL,
    emissiveIntensity: 0.18,
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 32, 32), headMaterial);
  head.position.y = 2.85;
  group.add(head);

  const curlCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.04, 3.14, 0),
    new THREE.Vector3(0.16, 3.3, 0),
    new THREE.Vector3(0.26, 3.5, 0),
  ]);
  const curl = new THREE.Mesh(
    new THREE.TubeGeometry(curlCurve, 16, 0.02, 8, false),
    new THREE.MeshStandardMaterial({ color: TEAL, emissive: TEAL, emissiveIntensity: 0.6, metalness: 0.3, roughness: 0.3 })
  );
  group.add(curl);

  const tip = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 16, 16),
    new THREE.MeshStandardMaterial({ color: TEAL, emissive: TEAL, emissiveIntensity: 1 })
  );
  tip.position.set(0.28, 3.53, 0);
  group.add(tip);

  // A point light living inside the figure sells the "glowing from within"
  // read far more than emissive materials alone.
  const innerLight = new THREE.PointLight(TEAL, 1.1, 5, 2);
  innerLight.position.y = 1.6;
  group.add(innerLight);

  return { group, rings, headMaterial };
}

function buildParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.3 + Math.random() * 1.3;
    const height = Math.random() * 3.1;
    positions[i * 3] = Math.cos(angle) * radius * (1 - height / 4.5);
    positions[i * 3 + 1] = height;
    positions[i * 3 + 2] = Math.sin(angle) * radius * (1 - height / 4.5);
    scales[i] = 2 + Math.random() * 4;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: GOLD.clone().lerp(TEAL_LIGHT, 0.4) },
      uTime: { value: 0 },
    },
    vertexShader: particleVertexShader,
    fragmentShader: particleFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geometry, material);
}

export function createGenieScene(container: HTMLElement): GenieSceneHandle {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(38, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0.6, 2.0, 7.2);
  camera.lookAt(0, 1.6, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const handleContextLost = (event: Event) => event.preventDefault();
  renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

  // --- lighting: three-point setup + a cool ambient fill -----------------
  scene.add(new THREE.AmbientLight(0x2a5a63, 0.55));

  const keyLight = new THREE.DirectionalLight(TEAL_RIM, 1.4);
  keyLight.position.set(3, 5, 4);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(GOLD, 0.5);
  fillLight.position.set(-4, 2, 2);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 0.6);
  rimLight.position.set(0, 3, -5);
  scene.add(rimLight);

  const lampGlow = new THREE.PointLight(GOLD, 0.9, 4, 2);
  lampGlow.position.set(0, 0.6, 0.6);
  scene.add(lampGlow);

  // --- content -------------------------------------------------------------
  const rootGroup = new THREE.Group();
  rootGroup.position.set(0, -1.35, 0);
  scene.add(rootGroup);

  rootGroup.add(buildContactShadow());

  const lamp = buildLamp();
  rootGroup.add(lamp);

  const { group: genieGroup, rings } = buildGenieFigure();
  rootGroup.add(genieGroup);

  const particles = buildParticles(prefersReducedMotion ? 0 : 140);
  rootGroup.add(particles);

  // Emergence hidden state: collapsed into the lamp opening.
  genieGroup.scale.setScalar(prefersReducedMotion ? 1 : 0.05);
  genieGroup.position.y = prefersReducedMotion ? 0 : -0.3;

  // --- postprocessing: additive glow sells the "magic" -------------------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(container.clientWidth, container.clientHeight),
    0.22,
    0.4,
    0.94
  );
  composer.addPass(bloomPass);

  // --- animation state -----------------------------------------------------
  const emergenceSpring = new Spring(4.2, 2.6, prefersReducedMotion ? 1 : 0);
  let hasEmerged = prefersReducedMotion;
  const pointerTarget = { x: 0, y: 0 };
  const pointerCurrent = { x: 0, y: 0 };

  const emergenceTimer = window.setTimeout(() => {
    emergenceSpring.target = 1;
  }, 450);

  const clock = new THREE.Clock();
  let frameId = 0;

  function animate() {
    frameId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 1 / 30);
    const elapsed = clock.getElapsedTime();

    if (!prefersReducedMotion) {
      const e = emergenceSpring.update(dt);
      const clampedScale = Math.max(e, 0.001);
      genieGroup.scale.setScalar(clampedScale);
      genieGroup.position.y = THREE.MathUtils.lerp(-0.3, 0, Math.min(e, 1));

      if (!hasEmerged && Math.abs(emergenceSpring.target - emergenceSpring.position) < 0.01) {
        hasEmerged = true;
      }

      rings.forEach((ring, i) => {
        ring.material.uniforms.uTime!.value = elapsed;
        ring.mesh.rotation.z += dt * ring.baseRotSpeed * (i % 2 === 0 ? 1 : -1);
        ring.mesh.position.x = Math.sin(elapsed * 0.6 + ring.wobblePhase) * 0.05 * (1 - i / rings.length);
        ring.mesh.position.z = Math.cos(elapsed * 0.5 + ring.wobblePhase) * 0.05 * (1 - i / rings.length);
      });

      genieGroup.position.y += Math.sin(elapsed * 0.8) * 0.03;

      (particles.material as THREE.ShaderMaterial).uniforms.uTime!.value = elapsed;

      if (hasEmerged) {
        pointerCurrent.x = THREE.MathUtils.lerp(pointerCurrent.x, pointerTarget.x, dt * 2.4);
        pointerCurrent.y = THREE.MathUtils.lerp(pointerCurrent.y, pointerTarget.y, dt * 2.4);
        genieGroup.rotation.y = pointerCurrent.x * 0.35;
        genieGroup.rotation.x = -pointerCurrent.y * 0.15;
      }

      lampGlow.intensity = 2.6 + Math.sin(elapsed * 2.2) * 0.6;
    }

    composer.render();
  }
  animate();

  // --- resize --------------------------------------------------------------
  function handleResize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    composer.setSize(width, height);
    bloomPass.resolution.set(width, height);
  }
  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(container);

  return {
    destroy() {
      window.clearTimeout(emergenceTimer);
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const material = obj.material;
          if (Array.isArray(material)) material.forEach((m) => m.dispose());
          else material.dispose();
        }
      });
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    },
    setPointer(nx: number, ny: number) {
      pointerTarget.x = nx;
      pointerTarget.y = ny;
    },
  };
}
