import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type GalleryArtifactId = 'batu' | 'manuskrip' | 'rumah' | 'keris';

interface Gallery3DProps {
  activeArtifact: GalleryArtifactId;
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

function createStoneTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#6A6E72';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(40,44,48,0.18)' : 'rgba(180,185,180,0.12)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 8 + Math.random() * 24, 3 + Math.random() * 8);
  }
  // Subtle Pallava-inspired carved inscription lines
  ctx.strokeStyle = 'rgba(220, 198, 130, 0.75)';
  ctx.lineWidth = 3;
  for (let row = 0; row < 10; row++) {
    const y = 78 + row * 38;
    ctx.beginPath();
    for (let x = 74; x < 438; x += 22) {
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 8, y - 9 + (row % 2) * 14, x + 16, y + 3);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createManuscriptTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#F2E5C6';
  ctx.fillRect(0, 0, 512, 512);
  // Gold ornamental border
  ctx.strokeStyle = '#B8922E';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 464, 464);
  ctx.strokeStyle = '#123261';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 428, 428);
  // Calligraphy lines
  ctx.strokeStyle = '#2B2118';
  ctx.lineWidth = 3.5;
  for (let r = 0; r < 11; r++) {
    const y = 92 + r * 32;
    ctx.beginPath();
    ctx.moveTo(430, y);
    for (let x = 420; x > 80; x -= 18) {
      ctx.quadraticCurveTo(x - 6, y + (r % 2 === 0 ? -7 : 7), x - 14, y);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const Gallery3D: React.FC<Gallery3DProps> = ({ activeArtifact }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const artifactRef = useRef<GalleryArtifactId>(activeArtifact);
  artifactRef.current = activeArtifact;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0E2547');
    scene.fog = new THREE.Fog('#0E2547', 8, 20);

    const w = container.clientWidth || 640;
    const h = container.clientHeight || 420;
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 1.8, 5.4);

    const renderer = new THREE.WebGLRenderer({ antialias: !isSoftwareGl });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const key = new THREE.DirectionalLight(0xfff0d0, 2.3);
    key.position.set(4, 6, 5);
    scene.add(key);

    const hemi = new THREE.HemisphereLight(0x8cc4e8, 0x162d4e, 1.1);
    scene.add(hemi);

    const rim = new THREE.DirectionalLight(0xd4af37, 1.2);
    rim.position.set(-4, 2, -4);
    scene.add(rim);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.minDistance = 2.8;
    controls.maxDistance = 9;
    controls.target.set(0, 0.5, 0);
    controls.update();

    // Shared display pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.7, 1.9, 0.25, 48),
      new THREE.MeshStandardMaterial({ color: '#143563', roughness: 0.4, metalness: 0.55 }),
    );
    pedestal.position.y = -0.85;
    scene.add(pedestal);
    const pedGold = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.03, 14, 64),
      new THREE.MeshStandardMaterial({ color: '#E0BF5A', roughness: 0.22, metalness: 0.9 }),
    );
    pedGold.rotation.x = Math.PI / 2;
    pedGold.position.y = -0.72;
    scene.add(pedGold);

    // 1. Batu Bersurat Group
    const batuGroup = new THREE.Group();
    const stoneTex = createStoneTexture();
    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneTex,
      roughness: 0.85,
      metalness: 0.05,
    });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.1, 0.36), stoneMat);
    slab.position.y = 0.55;
    batuGroup.add(slab);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.78, 0.36, 24), stoneMat);
    crown.rotation.x = Math.PI / 2;
    crown.scale.set(1, 1, 0.65);
    crown.position.y = 1.55;
    batuGroup.add(crown);
    const mossBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.28, 0.75),
      new THREE.MeshStandardMaterial({ color: '#4B5B4A', roughness: 0.92 }),
    );
    mossBase.position.y = -0.5;
    batuGroup.add(mossBase);
    scene.add(batuGroup);

    // 2. Manuskrip Jawi Diraja Group
    const manuGroup = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: '#6E4728', roughness: 0.65, metalness: 0.1 });
    const rehalL = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 1.0), woodMat);
    rehalL.rotation.z = 0.32;
    rehalL.position.set(-0.48, 0.2, 0);
    manuGroup.add(rehalL);
    const rehalR = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 1.0), woodMat);
    rehalR.rotation.z = -0.32;
    rehalR.position.set(0.48, 0.2, 0);
    manuGroup.add(rehalR);
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.12), woodMat);
    legL.rotation.z = -0.7;
    legL.position.set(0, -0.18, 0);
    manuGroup.add(legL);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.12), woodMat);
    legR.rotation.z = 0.7;
    legR.position.set(0, -0.18, 0);
    manuGroup.add(legR);

    const pageTex = createManuscriptTexture();
    const pageMat = new THREE.MeshStandardMaterial({ map: pageTex, roughness: 0.8 });
    const pageL = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.06, 0.86), pageMat);
    pageL.rotation.z = 0.22;
    pageL.position.set(-0.52, 0.42, 0);
    manuGroup.add(pageL);
    const pageR = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.06, 0.86), pageMat);
    pageR.rotation.z = -0.22;
    pageR.position.set(0.52, 0.42, 0);
    manuGroup.add(pageR);
    // Brass inkpot
    const inkpot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.18, 0.24, 24),
      new THREE.MeshStandardMaterial({ color: '#D4AF37', roughness: 0.25, metalness: 0.9 }),
    );
    inkpot.position.set(1.18, -0.45, 0.35);
    manuGroup.add(inkpot);
    scene.add(manuGroup);

    // 3. Rumah Kutai / Tradisional Melayu Group
    const rumahGroup = new THREE.Group();
    const timberMat = new THREE.MeshStandardMaterial({ color: '#7D512D', roughness: 0.72 });
    const roofMat = new THREE.MeshStandardMaterial({ color: '#3E2718', roughness: 0.68 });
    const goldMat = new THREE.MeshStandardMaterial({ color: '#E0BF5A', roughness: 0.25, metalness: 0.88 });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.9, 1.3), timberMat);
    wall.position.y = 0.48;
    rumahGroup.add(wall);
    // Stilts
    [
      [-0.8, -0.5],
      [0.8, -0.5],
      [-0.8, 0.5],
      [0.8, 0.5],
    ].forEach(([x, z]) => {
      const stilt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.68, 12), timberMat);
      stilt.position.set(x, -0.26, z);
      rumahGroup.add(stilt);
    });
    // Sweeping pitched roof
    const roofGeo = new THREE.ConeGeometry(1.62, 1.05, 4);
    roofGeo.rotateY(Math.PI / 4);
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.scale.set(1.22, 1, 0.92);
    roof.position.y = 1.4;
    rumahGroup.add(roof);
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.32, 12), goldMat);
    finial.position.y = 2.02;
    rumahGroup.add(finial);
    // Wooden stairs
    const stair = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.7), timberMat);
    stair.rotation.x = 0.58;
    stair.position.set(0, -0.15, 0.86);
    rumahGroup.add(stair);
    scene.add(rumahGroup);

    // 4. Keris & Tepak Sirih Group
    const kerisGroup = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.22, metalness: 0.92 });
    // Wavy keris blade crafted with segmented curve
    const waveShape = new THREE.Shape();
    waveShape.moveTo(0, 0);
    waveShape.lineTo(0.28, 0.14);
    waveShape.quadraticCurveTo(0.18, 0.55, 0.02, 0.95);
    waveShape.quadraticCurveTo(-0.14, 1.32, 0.06, 1.7);
    waveShape.quadraticCurveTo(0.16, 1.98, 0, 2.25);
    waveShape.quadraticCurveTo(-0.08, 1.98, -0.02, 1.7);
    waveShape.quadraticCurveTo(-0.22, 1.32, -0.08, 0.95);
    waveShape.quadraticCurveTo(0.08, 0.55, -0.18, 0.14);
    waveShape.closePath();
    const bladeGeo = new THREE.ExtrudeGeometry(waveShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    const blade = new THREE.Mesh(bladeGeo, steelMat);
    blade.position.set(0, -0.25, -0.03);
    kerisGroup.add(blade);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.14, 0.18), goldMat);
    guard.position.set(0.03, -0.22, 0);
    kerisGroup.add(guard);
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.58, 18), woodMat);
    hilt.rotation.z = -0.35;
    hilt.position.set(0.12, -0.52, 0);
    kerisGroup.add(hilt);
    // Royal brass tepak sirih beside keris
    const tepak = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.3, 0.55), goldMat);
    tepak.position.set(-0.92, -0.52, 0.35);
    kerisGroup.add(tepak);
    scene.add(kerisGroup);

    const groups: Record<GalleryArtifactId, THREE.Group> = {
      batu: batuGroup,
      manuskrip: manuGroup,
      rumah: rumahGroup,
      keris: kerisGroup,
    };

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const onResize = () => {
      if (!container) return;
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 420;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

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
        if (state === gl.UNSIGNALED) frameId = window.setTimeout(poll, 6);
        else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;
      const t = clock.getElapsedTime();
      const active = artifactRef.current;

      (Object.keys(groups) as GalleryArtifactId[]).forEach((id) => {
        const g = groups[id];
        g.visible = id === active;
        if (g.visible) {
          g.position.y = Math.sin(t * 1.45) * 0.14;
          g.rotation.y = Math.sin(t * 0.55) * 0.45;
        }
      });

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      stoneTex.dispose();
      pageTex.dispose();
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" />;
};
