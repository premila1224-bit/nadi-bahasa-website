import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SPEECH_ORGANS } from '../data/phonology';
import { audioEngine } from '../lib/audioEngine';
import type { SpeechOrgan } from '../types';

interface VocalTract3DProps {
  selectedOrganId: string | null;
  onSelectOrgan: (organ: SpeechOrgan) => void;
  tongueTarget: { x: number; y: number };
  jawOpen: number;
  nasalOpen: boolean;
  voicedActive: boolean;
}

const isSoftwareGl = (() => {
  if (typeof document === 'undefined') return false;
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
})();

export const VocalTract3D: React.FC<VocalTract3DProps> = ({
  selectedOrganId,
  onSelectOrgan,
  tongueTarget,
  jawOpen,
  nasalOpen,
  voicedActive,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    selectedOrganId,
    tongueTarget,
    jawOpen,
    nasalOpen,
    voicedActive,
    onSelectOrgan,
  });

  stateRef.current = {
    selectedOrganId,
    tongueTarget,
    jawOpen,
    nasalOpen,
    voicedActive,
    onSelectOrgan,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0E2547');
    scene.fog = new THREE.Fog('#0E2547', 10, 22);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 440;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(1.2, 0.8, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Warm key + cool sky fill + rim light
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0x8cc4e8, 0x162d4e, 1.0);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0x6fb3e0, 1.4);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 10.5;
    controls.target.set(0.25, 0.05, 0);
    controls.update();

    // Subtle royal heritage plinth ring below head profile
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.35, 0.14, 48),
      new THREE.MeshStandardMaterial({
        color: '#173A68',
        roughness: 0.45,
        metalness: 0.55,
      }),
    );
    plinth.position.set(0.15, -2.02, 0);
    scene.add(plinth);

    const goldRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.03, 16, 64),
      new THREE.MeshStandardMaterial({
        color: '#D4AF37',
        roughness: 0.25,
        metalness: 0.88,
      }),
    );
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.set(0.15, -1.94, 0);
    scene.add(goldRing);

    // Translucent sculpted head sagittal silhouette shell
    const headShape = new THREE.Shape();
    headShape.moveTo(-1.1, -1.95);
    headShape.lineTo(-1.45, -1.95);
    headShape.quadraticCurveTo(-1.85, -0.4, -1.65, 1.1);
    headShape.quadraticCurveTo(-1.3, 2.25, 0.1, 2.35);
    headShape.quadraticCurveTo(1.25, 2.32, 1.62, 1.45);
    // Nose profile
    headShape.lineTo(1.98, 0.88);
    headShape.quadraticCurveTo(2.05, 0.72, 1.72, 0.62);
    // Upper lip & mouth opening
    headShape.lineTo(1.92, 0.42);
    headShape.lineTo(1.68, 0.24);
    headShape.lineTo(1.92, 0.02);
    // Chin & neck
    headShape.quadraticCurveTo(1.9, -0.58, 1.25, -0.82);
    headShape.lineTo(0.05, -0.92);
    headShape.lineTo(-0.18, -1.95);
    headShape.closePath();

    const headGeo = new THREE.ExtrudeGeometry(headShape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.18,
      bevelSize: 0.14,
      bevelSegments: 5,
    });
    headGeo.translate(0, 0, -0.36);
    const headShell = new THREE.Mesh(
      headGeo,
      new THREE.MeshPhysicalMaterial({
        color: '#6CA8D6',
        roughness: 0.35,
        metalness: 0.1,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      }),
    );
    headShell.renderOrder = 2;
    scene.add(headShell);

    // Subtle glowing sagittal rim outline
    const outlinePoints = headShape.getPoints(80).map((p) => new THREE.Vector3(p.x, p.y, 0));
    const outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePoints);
    const outlineLine = new THREE.Line(
      outlineGeo,
      new THREE.LineBasicMaterial({ color: '#8CC4E8', transparent: true, opacity: 0.6 }),
    );
    outlineLine.position.z = 0.02;
    scene.add(outlineLine);

    // Organ clickable meshes
    const organMeshes = new Map<string, THREE.Mesh>();
    const clickableMeshes: THREE.Mesh[] = [];
    const tongueGroup = new THREE.Group();
    const jawGroup = new THREE.Group();
    scene.add(tongueGroup);
    scene.add(jawGroup);

    const tongueIds = new Set(['hujung-lidah', 'depan-lidah', 'tengah-lidah', 'belakang-lidah']);
    const jawIds = new Set(['bibir-bawah', 'gigi-bawah', 'rahang']);

    SPEECH_ORGANS.forEach((organ) => {
      const geo = new THREE.SphereGeometry(0.5, 22, 18);
      geo.scale(organ.size[0], organ.size[1], organ.size[2]);

      const mat = new THREE.MeshStandardMaterial({
        color: organ.color,
        roughness: organ.category === 'cavity' ? 0.65 : 0.42,
        metalness: 0.08,
        transparent: organ.category === 'cavity',
        opacity: organ.category === 'cavity' ? 0.42 : 0.96,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(organ.position[0], organ.position[1], organ.position[2]);
      mesh.userData.organ = organ;
      mesh.userData.baseY = organ.position[1];
      mesh.userData.baseX = organ.position[0];
      mesh.userData.baseColor = organ.color;

      if (tongueIds.has(organ.id)) {
        tongueGroup.add(mesh);
      } else if (jawIds.has(organ.id)) {
        jawGroup.add(mesh);
      } else {
        scene.add(mesh);
      }

      organMeshes.set(organ.id, mesh);
      clickableMeshes.push(mesh);
    });

    // Airflow particles flowing up from throat through oral (and optionally nasal) cavity
    const particleCount = 36;
    const pPositions = new Float32Array(particleCount * 3);
    const pPhases = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pPhases[i] = i / particleCount;
      pPositions[i * 3] = -0.88;
      pPositions[i * 3 + 1] = -1.6 + pPhases[i] * 2.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.14;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: '#E0F4FF',
      size: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    const airflowPoints = new THREE.Points(pGeo, pMat);
    airflowPoints.renderOrder = 3;
    scene.add(airflowPoints);

    // Raycaster for clicking/hovering any of the 20 organs
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const organ = hits[0].object.userData.organ as SpeechOrgan;
        if (organ) {
          audioEngine.playClick();
          stateRef.current.onSelectOrgan(organ);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop with smooth damping and software WebGL pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    const vocalMesh = organMeshes.get('pita-suara');
    const velumMesh = organMeshes.get('lelangit-lembut');

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;

      // Smoothly move tongue group and jaw group
      tongueGroup.position.x = THREE.MathUtils.damp(
        tongueGroup.position.x,
        -st.tongueTarget.x * 0.42,
        6,
        dt,
      );
      tongueGroup.position.y = THREE.MathUtils.damp(
        tongueGroup.position.y,
        st.tongueTarget.y * 0.34,
        6,
        dt,
      );
      jawGroup.position.y = THREE.MathUtils.damp(jawGroup.position.y, -st.jawOpen * 0.32, 6, dt);

      // Soft palate lowers when nasalOpen
      if (velumMesh) {
        const targetY = st.nasalOpen ? velumMesh.userData.baseY - 0.16 : velumMesh.userData.baseY;
        velumMesh.position.y = THREE.MathUtils.damp(velumMesh.position.y, targetY, 6, dt);
      }

      // Highlight selected organ cleanly with gold emissive glow
      organMeshes.forEach((mesh, id) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (id === st.selectedOrganId) {
          mat.emissive.set('#E0BF5A');
          mat.emissiveIntensity = 0.45 + Math.sin(elapsed * 4) * 0.15;
          mesh.scale.setScalar(1.12);
        } else {
          mat.emissive.set('#000000');
          mat.emissiveIntensity = 0;
          mesh.scale.setScalar(1.0);
        }
      });

      // Vocal fold subtle vibration indicator when voicedActive
      if (vocalMesh) {
        if (st.voicedActive) {
          vocalMesh.position.y = vocalMesh.userData.baseY + Math.sin(elapsed * 32) * 0.035;
        } else {
          vocalMesh.position.y = THREE.MathUtils.damp(
            vocalMesh.position.y,
            vocalMesh.userData.baseY,
            8,
            dt,
          );
        }
      }

      // Update airflow particle paths
      const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        pPhases[i] = (pPhases[i] + dt * 0.55) % 1;
        const t = pPhases[i];
        const useNasal = st.nasalOpen && i % 2 === 0;
        if (t < 0.42) {
          // Rising up throat/pharynx
          const u = t / 0.42;
          arr[i * 3] = -0.88;
          arr[i * 3 + 1] = THREE.MathUtils.lerp(-1.65, useNasal ? 1.2 : 0.48, u);
        } else {
          // Exiting mouth or nose
          const u = (t - 0.42) / 0.58;
          if (useNasal) {
            arr[i * 3] = THREE.MathUtils.lerp(-0.88, 2.25, u);
            arr[i * 3 + 1] = THREE.MathUtils.lerp(1.2, 0.72, u) + Math.sin(u * Math.PI) * 0.25;
          } else {
            arr[i * 3] = THREE.MathUtils.lerp(-0.88, 2.45, u);
            arr[i * 3 + 1] = THREE.MathUtils.lerp(0.48, 0.18, u) + Math.sin(u * Math.PI) * 0.16;
          }
        }
        arr[i * 3 + 2] = Math.sin(elapsed * 2 + i) * 0.08;
      }
      posAttr.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" />;
};
