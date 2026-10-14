import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Beyond3DItem, BeyondModelParams } from '../../types.js';
import { BeyondProceduralSculptor, SculptResult } from '../../utils/beyondProceduralSculptor.js';
import { Maximize2, Minimize2, RotateCcw, Camera, Eye, Zap, Compass } from 'lucide-react';

interface Beyond3DViewportProps {
  item: Beyond3DItem;
  params: BeyondModelParams;
  onModelGenerated?: (group: THREE.Group) => void;
}

export const Beyond3DViewport: React.FC<Beyond3DViewportProps> = ({ item, params, onModelGenerated }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [stats, setStats] = useState({ vertices: 0, triangles: 0, fps: 60 });

  // Refs for 3D state to avoid recreation on every render
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const currentModelGroupRef = useRef<THREE.Group | null>(null);
  const animatablesRef = useRef<SculptResult['animatables']>([]);
  const frameIdRef = useRef<number>(0);

  // Initialize Three.js Scene
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 600;
    const height = containerRef.current.clientHeight || 450;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc); // Light slate canvas from Certified chart
    scene.fog = new THREE.FogExp2(0xf8fafc, 0.035);
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(4.5, 3.2, 5.5);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    rendererRef.current = renderer;

    // 4. OrbitControls
    const controls = new OrbitControls(camera, canvasRef.current);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 25;
    controls.minDistance = 1.2;
    controls.target.set(0, 0, 0);
    controlsRef.current = controls;

    // 5. Studio Lighting (Clinical, crisp, high-contrast)
    // Key Light
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    // Cold Rim Light (Certified Royal Blue accent reflection)
    const rimLight = new THREE.DirectionalLight(0x2563eb, 0.9);
    rimLight.position.set(-6, 3, -6);
    scene.add(rimLight);

    // Soft Ambient Fill Light
    const ambientLight = new THREE.HemisphereLight(0xffffff, 0xe2e8f0, 0.85);
    scene.add(ambientLight);

    // Ground Grid & Pedestal
    const gridHelper = new THREE.GridHelper(16, 32, 0x2563eb, 0xe2e8f0);
    gridHelper.position.y = -1.5;
    scene.add(gridHelper);

    // Floor Shadow Receiver Disc
    const floorGeo = new THREE.CircleGeometry(6, 64);
    const floorMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.51;
    scene.add(floor);

    // 6. Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w > 0 && h > 0 && cameraRef.current && rendererRef.current) {
          cameraRef.current.aspect = w / h;
          cameraRef.current.updateProjectionMatrix();
          rendererRef.current.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(containerRef.current);

    // 7. Render Loop
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsTimer = performance.now();

    const animate = (time: number) => {
      frameIdRef.current = requestAnimationFrame(animate);

      const delta = (time - lastTime) * 0.001;
      lastTime = time;

      // FPS Tracker
      frameCount++;
      if (time - fpsTimer > 1000) {
        setStats((prev) => ({ ...prev, fps: Math.round((frameCount * 1000) / (time - fpsTimer)) }));
        frameCount = 0;
        fpsTimer = time;
      }

      // Auto Rotation
      if (controlsRef.current) {
        controlsRef.current.autoRotate = autoRotate;
        controlsRef.current.autoRotateSpeed = 1.2;
        controlsRef.current.update();
      }

      // Animate Model Components (floating, pulsing, ring rotation)
      const t = time * 0.001;
      animatablesRef.current.forEach((anim) => {
        if (!anim.object) return;
        switch (anim.type) {
          case 'rotate_z':
            anim.object.rotation.z += anim.speed * delta;
            break;
          case 'rotate_y':
            anim.object.rotation.y += anim.speed * delta;
            break;
          case 'rotate_x':
            anim.object.rotation.x += anim.speed * delta;
            break;
          case 'float_y': {
            const baseY = anim.baseY || 0;
            anim.object.position.y = baseY + Math.sin(t * anim.speed) * 0.18;
            break;
          }
          case 'pulse_core': {
            const scale = 1 + Math.sin(t * anim.speed) * 0.12;
            anim.object.scale.set(scale, scale, scale);
            break;
          }
        }
      });

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    frameIdRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameIdRef.current);
      resizeObserver.disconnect();
      renderer.dispose();
    };
  }, [autoRotate]);

  // Sculpt Model When Item or Params Change
  useEffect(() => {
    if (!sceneRef.current) return;

    // Remove previous model group
    if (currentModelGroupRef.current) {
      sceneRef.current.remove(currentModelGroupRef.current);
      currentModelGroupRef.current.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
          if (mesh.material) {
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach((m) => m.dispose());
            } else {
              mesh.material.dispose();
            }
          }
        }
      });
    }

    // Sculpt New Procedural Model
    const sculptResult = BeyondProceduralSculptor.sculpt(item, params);
    currentModelGroupRef.current = sculptResult.group;
    animatablesRef.current = sculptResult.animatables;

    sceneRef.current.add(sculptResult.group);

    // Calculate Geometrical Stats
    let totalVertices = 0;
    let totalTriangles = 0;
    sculptResult.group.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const geo = (child as THREE.Mesh).geometry;
        if (geo) {
          const pos = geo.getAttribute('position');
          if (pos) totalVertices += pos.count;
          if (geo.index) {
            totalTriangles += geo.index.count / 3;
          } else if (pos) {
            totalTriangles += pos.count / 3;
          }
        }
      }
    });

    setStats((prev) => ({
      ...prev,
      vertices: totalVertices,
      triangles: Math.floor(totalTriangles)
    }));

    if (onModelGenerated) {
      onModelGenerated(sculptResult.group);
    }
  }, [item, params, onModelGenerated]);

  // Actions
  const handleResetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(4.5, 3.2, 5.5);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const handleCaptureSnapshot = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `Certified_3D_${item.modelCode}_Snapshot.png`;
    link.href = dataUrl;
    link.click();
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      id="beyond-3d-viewport-container"
      className={`relative bg-[#F8FAFC] border border-[#E2E8F0] overflow-hidden select-none transition-all ${
        isFullscreen ? 'fixed inset-0 z-50 w-screen h-screen' : 'w-full h-[480px] sm:h-[540px]'
      }`}
    >
      {/* Three.js Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />

      {/* Top Left: Technical Identifiers & Geometry Metrics */}
      <div className="absolute top-3 left-3 flex flex-col gap-1 pointer-events-none">
        <div className="flex items-center gap-1.5 px-2 py-1 bg-white/95 border border-[#CBD5E1] text-[#0F172A] shadow-xs">
          <Zap className="w-3.5 h-3.5 text-[#2563EB]" />
          <span className="font-mono font-black text-xs tracking-wider">{item.modelCode}</span>
          <span className="px-1 bg-[#2563EB] text-white text-[9px] font-mono font-bold uppercase">
            {item.statusTag}
          </span>
        </div>

        <div className="flex items-center gap-2 px-2 py-0.5 bg-white/90 border border-[#E2E8F0] text-[10px] font-mono text-[#64748B]">
          <span>VERTICES: <strong className="text-[#0F172A]">{stats.vertices.toLocaleString()}</strong></span>
          <span>•</span>
          <span>FACES: <strong className="text-[#0F172A]">{stats.triangles.toLocaleString()}</strong></span>
          <span>•</span>
          <span>FPS: <strong className="text-purple-600">{stats.fps}</strong></span>
        </div>
      </div>

      {/* Top Right: Viewport Controls */}
      <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/95 p-1 border border-[#CBD5E1] shadow-xs">
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`px-2 py-1 text-[10px] font-mono font-bold uppercase transition-all cursor-pointer ${
            autoRotate
              ? 'bg-[#2563EB] text-white'
              : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A]'
          }`}
          title="Activer/Désactiver la rotation automatique"
        >
          <Compass className="w-3 h-3 inline mr-1" />
          {autoRotate ? 'ROTATE ON' : 'ROTATE OFF'}
        </button>

        <button
          onClick={handleResetCamera}
          className="p-1.5 text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] border-l border-[#E2E8F0] cursor-pointer"
          title="Réinitialiser la caméra"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={handleCaptureSnapshot}
          className="p-1.5 text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] border-l border-[#E2E8F0] cursor-pointer"
          title="Capturer un aperçu HD (PNG)"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={toggleFullscreen}
          className="p-1.5 text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] border-l border-[#E2E8F0] cursor-pointer"
          title="Plein écran"
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Bottom Center: Navigation Hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="px-3 py-1 bg-white/80 backdrop-blur-xs border border-[#E2E8F0] text-[10px] font-mono text-[#64748B] flex items-center gap-2 shadow-xs">
          <Eye className="w-3 h-3 text-[#2563EB]" />
          <span>Glisser pour pivoter • Molette pour zoomer • Clic droit pour déplacer</span>
        </div>
      </div>
    </div>
  );
};
