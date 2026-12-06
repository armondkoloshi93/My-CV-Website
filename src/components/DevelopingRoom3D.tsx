import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowDownRight, Compass, Moon, RotateCcw, Sun } from 'lucide-react';
import { ROOM_STATIONS, type RoomStation } from '../data/cvData';
import {
  createPhoneTexture,
  createPrimaryMonitorTexture,
  createQaTabletTexture,
  createSecurityLaptopTexture,
  createVerticalMonitorTexture,
  createWallPosterTexture,
  createWoodFloorTexture,
} from '../three/roomTextures';

type LightingMode = 'night' | 'day';

const OVERVIEW_CAMERA: [number, number, number] = [3.65, 2.85, 3.85];
const OVERVIEW_TARGET: [number, number, number] = [-0.15, 1.0, -0.35];

function tagStation(object: THREE.Object3D, stationId: RoomStation['id']) {
  object.traverse((child) => {
    child.userData.stationId = stationId;
  });
}

export function DevelopingRoom3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeStationId, setActiveStationId] = useState<RoomStation['id']>('monitors');
  const [viewMode, setViewMode] = useState<'overview' | RoomStation['id']>('overview');
  const [hoveredStationId, setHoveredStationId] = useState<RoomStation['id'] | null>(null);
  const [lightingMode, setLightingMode] = useState<LightingMode>('night');
  const [webglError, setWebglError] = useState(false);

  // Refs synced to animation loop via effects
  const lightingRef = useRef<LightingMode>(lightingMode);
  const activeStationRef = useRef<RoomStation['id']>(activeStationId);
  const hoveredStationRef = useRef<RoomStation['id'] | null>(hoveredStationId);

  useEffect(() => {
    lightingRef.current = lightingMode;
  }, [lightingMode]);

  useEffect(() => {
    activeStationRef.current = activeStationId;
  }, [activeStationId]);

  useEffect(() => {
    hoveredStationRef.current = hoveredStationId;
  }, [hoveredStationId]);

  const targetCamRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    transitioning: boolean;
  }>({
    pos: new THREE.Vector3(...OVERVIEW_CAMERA),
    target: new THREE.Vector3(...OVERVIEW_TARGET),
    transitioning: false,
  });

  const activeStation =
    ROOM_STATIONS.find((s) => s.id === activeStationId) ?? ROOM_STATIONS[0];
  const hoveredStation = ROOM_STATIONS.find((s) => s.id === hoveredStationId) ?? null;

  const focusPreset = (mode: 'overview' | RoomStation['id']) => {
    setViewMode(mode);
    if (mode === 'overview') {
      targetCamRef.current.pos.set(...OVERVIEW_CAMERA);
      targetCamRef.current.target.set(...OVERVIEW_TARGET);
      targetCamRef.current.transitioning = true;
      return;
    }
    const station = ROOM_STATIONS.find((s) => s.id === mode);
    if (station) {
      setActiveStationId(station.id);
      targetCamRef.current.pos.set(...station.cameraPos);
      targetCamRef.current.target.set(...station.targetPos);
      targetCamRef.current.transitioning = true;
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      queueMicrotask(() => setWebglError(true));
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#131210');

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    camera.position.set(...OVERVIEW_CAMERA);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...OVERVIEW_TARGET);
    controls.enableDamping = !prefersReducedMotion;
    controls.dampingFactor = 0.065;
    controls.minDistance = 1.65;
    controls.maxDistance = 7.2;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minPolarAngle = 0.25;
    controls.minAzimuthAngle = -0.35;
    controls.maxAzimuthAngle = Math.PI * 0.62;
    controls.update();

    const stopCamTransition = () => {
      targetCamRef.current.transitioning = false;
    };
    controls.addEventListener('start', stopCamTransition);

    // Track disposable resources
    const textures: THREE.Texture[] = [];
    const registerTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    // Lights
    const hemiLight = new THREE.HemisphereLight('#ffe9cc', '#272420', 0.48);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff5e6', 0.65);
    sunLight.position.set(-4.5, 5.5, 3.2);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 16;
    sunLight.shadow.camera.left = -4;
    sunLight.shadow.camera.right = 4;
    sunLight.shadow.camera.top = 4;
    sunLight.shadow.camera.bottom = -4;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const deskLampLight = new THREE.SpotLight('#ffbe7b', 3.4, 6.5, Math.PI / 3.4, 0.55, 1.5);
    deskLampLight.position.set(1.22, 1.48, -0.82);
    deskLampLight.target.position.set(0.35, 0.76, -0.62);
    deskLampLight.castShadow = true;
    deskLampLight.shadow.mapSize.set(1024, 1024);
    deskLampLight.shadow.bias = -0.0008;
    scene.add(deskLampLight);
    scene.add(deskLampLight.target);

    const monitorGlowLight = new THREE.PointLight('#90b8d8', 0.75, 3.2, 2);
    monitorGlowLight.position.set(-0.05, 1.32, -0.75);
    scene.add(monitorGlowLight);

    // Materials
    const woodFloorTex = registerTex(createWoodFloorTexture());
    const primaryScreenTex = registerTex(createPrimaryMonitorTexture());
    const verticalScreenTex = registerTex(createVerticalMonitorTexture());
    const securityScreenTex = registerTex(createSecurityLaptopTexture());
    const qaTabletTex = registerTex(createQaTabletTexture());
    const phoneTex = registerTex(createPhoneTexture());
    const posterTex = registerTex(createWallPosterTexture());

    const floorMat = new THREE.MeshStandardMaterial({
      map: woodFloorTex,
      roughness: 0.74,
      metalness: 0.04,
    });
    const plasterWallMat = new THREE.MeshStandardMaterial({
      color: '#e6dfd2',
      roughness: 0.92,
      metalness: 0.0,
    });
    const slabEdgeMat = new THREE.MeshStandardMaterial({
      color: '#262420',
      roughness: 0.85,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: '#5a3d28',
      roughness: 0.62,
      metalness: 0.05,
    });
    const walnutDarkMat = new THREE.MeshStandardMaterial({
      color: '#3f2a1b',
      roughness: 0.68,
    });
    const matteBlackMat = new THREE.MeshStandardMaterial({
      color: '#1f1e1c',
      roughness: 0.52,
      metalness: 0.25,
    });
    const brushedAluminumMat = new THREE.MeshStandardMaterial({
      color: '#b8b4ab',
      roughness: 0.35,
      metalness: 0.78,
    });
    const deskPadMat = new THREE.MeshStandardMaterial({
      color: '#252422',
      roughness: 0.9,
    });
    const terracottaMat = new THREE.MeshStandardMaterial({
      color: '#b85a3a',
      roughness: 0.78,
    });
    const foliageMat = new THREE.MeshStandardMaterial({
      color: '#2d5a43',
      roughness: 0.68,
    });
    const signalAccentMat = new THREE.MeshStandardMaterial({
      color: '#c94a29',
      roughness: 0.45,
    });
    const creamMat = new THREE.MeshStandardMaterial({
      color: '#f2ece0',
      roughness: 0.55,
    });
    const rugMat = new THREE.MeshStandardMaterial({
      color: '#2c2a26',
      roughness: 0.96,
    });

    const addBox = (
      parent: THREE.Object3D,
      w: number,
      h: number,
      d: number,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      castShadow = true,
      receiveShadow = true
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = receiveShadow;
      parent.add(mesh);
      return mesh;
    };

    // --- 1. ROOM SHELL ---
    const roomGroup = new THREE.Group();
    scene.add(roomGroup);

    // Floor slab + wood top
    addBox(roomGroup, 5.4, 0.16, 4.6, slabEdgeMat, 0, -0.08, 0, false, true);
    const floorTop = addBox(roomGroup, 5.36, 0.02, 4.56, floorMat, 0, 0.01, 0, false, true);
    floorTop.receiveShadow = true;

    // Back wall & left wall
    addBox(roomGroup, 5.4, 3.1, 0.14, plasterWallMat, 0, 1.55, -2.23, true, true);
    addBox(roomGroup, 0.14, 3.1, 4.6, plasterWallMat, -2.63, 1.55, 0, true, true);

    // Baseboards
    addBox(roomGroup, 5.26, 0.1, 0.03, slabEdgeMat, 0.05, 0.06, -2.15, false, true);
    addBox(roomGroup, 0.03, 0.1, 4.46, slabEdgeMat, -2.55, 0.06, 0.05, false, true);

    // Acoustic wood slat feature panel behind the desk
    const slatPanel = new THREE.Group();
    addBox(slatPanel, 2.75, 1.95, 0.025, matteBlackMat, 0, 1.55, -2.14, false, true);
    for (let i = 0; i < 27; i++) {
      const xPos = -1.3 + i * 0.1;
      addBox(slatPanel, 0.045, 1.92, 0.035, walnutMat, xPos, 1.55, -2.12, true, true);
    }
    roomGroup.add(slatPanel);

    // Studio window on left wall
    const windowFrame = new THREE.Group();
    const winZ = -0.35;
    const winY = 1.65;
    addBox(windowFrame, 0.08, 1.38, 1.55, matteBlackMat, -2.54, winY, winZ, true, false);
    const windowGlassMat = new THREE.MeshStandardMaterial({
      color: '#223042',
      emissive: '#172334',
      emissiveIntensity: 0.75,
      roughness: 0.15,
      metalness: 0.1,
    });
    addBox(windowFrame, 0.03, 1.24, 1.4, windowGlassMat, -2.54, winY, winZ, false, false);
    // Horizontal venetian blind slats
    for (let s = 0; s < 9; s++) {
      addBox(
        windowFrame,
        0.04,
        0.015,
        1.38,
        walnutDarkMat,
        -2.51,
        winY + 0.52 - s * 0.125,
        winZ,
        true,
        false
      );
    }
    roomGroup.add(windowFrame);

    // Area rug
    addBox(roomGroup, 2.75, 0.018, 2.05, rugMat, 0.1, 0.025, 0.25, false, true);

    // --- 2. L-SHAPED STUDIO DESK ---
    const deskGroup = new THREE.Group();
    scene.add(deskGroup);

    // Main desk tabletop
    addBox(deskGroup, 2.95, 0.055, 0.96, walnutMat, 0.05, 0.76, -1.02);
    // Left return tabletop
    addBox(deskGroup, 0.88, 0.055, 1.75, walnutMat, -1.85, 0.76, -0.62);
    // Desk legs
    addBox(deskGroup, 0.05, 0.73, 0.8, matteBlackMat, 1.38, 0.365, -1.02);
    addBox(deskGroup, 0.05, 0.73, 0.8, matteBlackMat, -1.32, 0.365, -1.02);
    addBox(deskGroup, 0.74, 0.73, 0.05, matteBlackMat, -1.85, 0.365, 0.18);
    // Under-desk cable tray
    addBox(deskGroup, 1.85, 0.08, 0.14, matteBlackMat, 0, 0.64, -1.36);

    // Stitched desk mat
    addBox(deskGroup, 1.48, 0.008, 0.52, deskPadMat, 0.02, 0.792, -0.84, false, true);

    // --- 3. STATION: MONITORS (React + Oracle Responsys) ---
    const monitorsGroup = new THREE.Group();
    scene.add(monitorsGroup);

    // Dual VESA stand base & pole
    addBox(monitorsGroup, 0.26, 0.02, 0.22, matteBlackMat, -0.15, 0.798, -1.32);
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.58, 16),
      matteBlackMat
    );
    pole.position.set(-0.15, 1.08, -1.34);
    pole.castShadow = true;
    monitorsGroup.add(pole);

    // Main horizontal monitor
    const mainMonitor = new THREE.Group();
    mainMonitor.position.set(0.12, 1.24, -1.24);
    addBox(mainMonitor, 1.24, 0.71, 0.036, matteBlackMat, 0, 0, 0);
    const mainScreenMat = new THREE.MeshStandardMaterial({
      map: primaryScreenTex,
      emissiveMap: primaryScreenTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.48,
      roughness: 0.25,
    });
    const mainScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.65), mainScreenMat);
    mainScreen.position.set(0, 0, 0.02);
    mainMonitor.add(mainScreen);
    monitorsGroup.add(mainMonitor);

    // Vertical secondary monitor (Oracle Responsys RPL / SQL)
    const vertMonitor = new THREE.Group();
    vertMonitor.position.set(-0.84, 1.25, -1.16);
    vertMonitor.rotation.y = 0.28;
    addBox(vertMonitor, 0.46, 0.74, 0.036, matteBlackMat, 0, 0, 0);
    const vertScreenMat = new THREE.MeshStandardMaterial({
      map: verticalScreenTex,
      emissiveMap: verticalScreenTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    const vertScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.69), vertScreenMat);
    vertScreen.position.set(0, 0, 0.02);
    vertMonitor.add(vertScreen);
    monitorsGroup.add(vertMonitor);

    // Monitor lightbar
    addBox(monitorsGroup, 0.56, 0.028, 0.04, matteBlackMat, 0.12, 1.61, -1.22);

    tagStation(monitorsGroup, 'monitors');

    // --- 4. STATION: KEYBOARD & DESK WORKBENCH ---
    const keyboardGroup = new THREE.Group();
    scene.add(keyboardGroup);

    // 75% mechanical keyboard chassis
    addBox(keyboardGroup, 0.48, 0.024, 0.17, brushedAluminumMat, -0.05, 0.806, -0.78);
    // Keycap grid
    for (let row = 0; row < 5; row++) {
      const cols = row === 4 ? 8 : 13;
      for (let col = 0; col < cols; col++) {
        const isEsc = row === 0 && col === 0;
        const isEnter = row === 2 && col === 12;
        const isSpace = row === 4 && col === 4;
        const keyW = isSpace ? 0.13 : 0.026;
        const xOffset = isSpace ? 0.01 : -0.25 + col * 0.033 + (row === 4 && col > 4 ? 0.095 : 0);
        if (xOffset > 0.16) continue;
        addBox(
          keyboardGroup,
          keyW,
          0.012,
          0.024,
          isEsc || isEnter ? signalAccentMat : creamMat,
          xOffset,
          0.823,
          -0.835 + row * 0.029,
          false,
          true
        );
      }
    }

    // Wireless mouse
    const mouseMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.068, 0.03, 0.115),
      matteBlackMat
    );
    mouseMesh.position.set(0.36, 0.81, -0.78);
    mouseMesh.castShadow = true;
    keyboardGroup.add(mouseMesh);

    // Espresso mug on cork coaster
    const coaster = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 0.008, 20),
      walnutDarkMat
    );
    coaster.position.set(0.58, 0.798, -0.74);
    keyboardGroup.add(coaster);

    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.038, 0.085, 20),
      creamMat
    );
    mug.position.set(0.58, 0.842, -0.74);
    mug.castShadow = true;
    keyboardGroup.add(mug);

    const coffeeTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.037, 0.037, 0.005, 16),
      walnutDarkMat
    );
    coffeeTop.position.set(0.58, 0.882, -0.74);
    keyboardGroup.add(coffeeTop);

    tagStation(keyboardGroup, 'keyboard');

    // --- 5. STATION: QA TEST RIG (Tablet + Mobile Phone) ---
    const qaGroup = new THREE.Group();
    scene.add(qaGroup);

    // Aluminum tablet stand
    addBox(qaGroup, 0.22, 0.014, 0.18, brushedAluminumMat, 0.96, 0.794, -0.86);
    const tabletHolder = new THREE.Group();
    tabletHolder.position.set(0.96, 0.95, -0.9);
    tabletHolder.rotation.x = -0.32;
    tabletHolder.rotation.y = -0.34;
    addBox(tabletHolder, 0.3, 0.38, 0.016, matteBlackMat, 0, 0, 0);
    const tabletScreenMat = new THREE.MeshStandardMaterial({
      map: qaTabletTex,
      emissiveMap: qaTabletTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.4,
      roughness: 0.25,
    });
    const tabletScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.34), tabletScreenMat);
    tabletScreen.position.set(0, 0, 0.01);
    tabletHolder.add(tabletScreen);
    qaGroup.add(tabletHolder);

    // Mobile QA phone stand
    const phoneHolder = new THREE.Group();
    phoneHolder.position.set(1.24, 0.89, -0.74);
    phoneHolder.rotation.x = -0.35;
    phoneHolder.rotation.y = -0.45;
    addBox(phoneHolder, 0.11, 0.21, 0.014, matteBlackMat, 0, 0, 0);
    const phoneScreenMat = new THREE.MeshStandardMaterial({
      map: phoneTex,
      emissiveMap: phoneTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.42,
      roughness: 0.25,
    });
    const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.095, 0.19), phoneScreenMat);
    phoneScreen.position.set(0, 0, 0.009);
    phoneHolder.add(phoneScreen);
    qaGroup.add(phoneHolder);

    // Small sticky note pad next to rig
    addBox(qaGroup, 0.11, 0.012, 0.11, new THREE.MeshStandardMaterial({ color: '#e8c468', roughness: 0.85 }), 0.78, 0.794, -0.72);

    tagStation(qaGroup, 'qa-rig');

    // --- 6. STATION: SECURITY & IT LAB (Laptop + Network Switch) ---
    const securityGroup = new THREE.Group();
    scene.add(securityGroup);

    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(-1.78, 0.795, -0.25);
    laptopGroup.rotation.y = 1.28;
    // Laptop base
    addBox(laptopGroup, 0.44, 0.018, 0.3, matteBlackMat, 0, 0, 0);
    // Laptop keyboard recess
    addBox(laptopGroup, 0.38, 0.004, 0.14, slabEdgeMat, 0, 0.011, -0.04);
    // Laptop lid
    const laptopLid = new THREE.Group();
    laptopLid.position.set(0, 0.01, -0.15);
    laptopLid.rotation.x = -0.28;
    addBox(laptopLid, 0.44, 0.29, 0.012, matteBlackMat, 0, 0.145, 0);
    const laptopScreenMat = new THREE.MeshStandardMaterial({
      map: securityScreenTex,
      emissiveMap: securityScreenTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.55,
      roughness: 0.22,
    });
    const laptopScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.26), laptopScreenMat);
    laptopScreen.position.set(0, 0.145, 0.008);
    laptopLid.add(laptopScreen);
    laptopGroup.add(laptopLid);
    securityGroup.add(laptopGroup);

    // Network router / switch unit behind laptop
    const routerGroup = new THREE.Group();
    routerGroup.position.set(-1.95, 0.82, -0.92);
    addBox(routerGroup, 0.28, 0.065, 0.2, matteBlackMat, 0, 0, 0);
    // Antennas
    addBox(routerGroup, 0.012, 0.22, 0.012, matteBlackMat, -0.1, 0.12, -0.07);
    addBox(routerGroup, 0.012, 0.22, 0.012, matteBlackMat, 0.1, 0.12, -0.07);
    // Status LEDs
    const ledGreenMat = new THREE.MeshStandardMaterial({
      color: '#4ade80',
      emissive: '#4ade80',
      emissiveIntensity: 1.8,
    });
    const ledAmberMat = new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      emissive: '#f59e0b',
      emissiveIntensity: 1.5,
    });
    const led1 = addBox(routerGroup, 0.014, 0.012, 0.01, ledGreenMat, -0.08, 0, 0.102, false, false);
    const led2 = addBox(routerGroup, 0.014, 0.012, 0.01, ledGreenMat, -0.04, 0, 0.102, false, false);
    const led3 = addBox(routerGroup, 0.014, 0.012, 0.01, ledAmberMat, 0.0, 0, 0.102, false, false);
    securityGroup.add(routerGroup);

    tagStation(securityGroup, 'security-lab');

    // --- 7. STATION: BOOKSHELF & WALL POSTER ---
    const bookshelfGroup = new THREE.Group();
    scene.add(bookshelfGroup);

    // Floating shelf
    addBox(bookshelfGroup, 1.25, 0.045, 0.28, walnutMat, -1.88, 1.82, -2.02);
    // Shelf brackets
    addBox(bookshelfGroup, 0.03, 0.14, 0.22, matteBlackMat, -2.35, 1.73, -2.04);
    addBox(bookshelfGroup, 0.03, 0.14, 0.22, matteBlackMat, -1.42, 1.73, -2.04);

    // Books
    const bookSpecs = [
      { w: 0.055, h: 0.29, c: '#c94a29' },
      { w: 0.048, h: 0.26, c: '#234d3c' },
      { w: 0.06, h: 0.3, c: '#2c3e50' },
      { w: 0.045, h: 0.25, c: '#d4a359' },
      { w: 0.052, h: 0.28, c: '#1f1e1c' },
      { w: 0.044, h: 0.24, c: '#7a4e38' },
    ];
    let bx = -2.36;
    bookSpecs.forEach((b) => {
      addBox(
        bookshelfGroup,
        b.w,
        b.h,
        0.2,
        new THREE.MeshStandardMaterial({ color: b.c, roughness: 0.72 }),
        bx + b.w / 2,
        1.845 + b.h / 2,
        -2.02
      );
      bx += b.w + 0.008;
    });

    // Small shelf plant
    const miniPot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.05, 0.11, 14),
      terracottaMat
    );
    miniPot.position.set(-1.46, 1.9, -2.0);
    miniPot.castShadow = true;
    bookshelfGroup.add(miniPot);
    for (let l = 0; l < 5; l++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.12, 6), foliageMat);
      const ang = (l / 5) * Math.PI * 2;
      leaf.position.set(-1.46 + Math.cos(ang) * 0.035, 1.99, -2.0 + Math.sin(ang) * 0.035);
      leaf.rotation.z = Math.cos(ang) * 0.45;
      leaf.rotation.x = Math.sin(ang) * 0.45;
      bookshelfGroup.add(leaf);
    }

    // Framed Tirana Studio Poster on back-right wall
    const posterFrame = new THREE.Group();
    posterFrame.position.set(1.88, 1.82, -2.14);
    addBox(posterFrame, 0.68, 0.9, 0.03, matteBlackMat, 0, 0, 0);
    const posterMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.6, 0.82),
      new THREE.MeshStandardMaterial({ map: posterTex, roughness: 0.65 })
    );
    posterMesh.position.set(0, 0, 0.018);
    posterFrame.add(posterMesh);
    bookshelfGroup.add(posterFrame);

    tagStation(bookshelfGroup, 'bookshelf');

    // --- 8. DESK LAMP, ERGONOMIC CHAIR & FLOOR PLANT (Atmospheric Props) ---
    const propsGroup = new THREE.Group();
    scene.add(propsGroup);

    // Articulated Desk Lamp
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.1, 0.025, 20),
      matteBlackMat
    );
    lampBase.position.set(1.34, 0.8, -1.22);
    lampBase.castShadow = true;
    propsGroup.add(lampBase);

    const lampArm1 = addBox(propsGroup, 0.022, 0.42, 0.022, brushedAluminumMat, 1.34, 1.01, -1.22);
    lampArm1.rotation.z = 0.14;
    const lampArm2 = addBox(propsGroup, 0.022, 0.34, 0.022, matteBlackMat, 1.24, 1.32, -1.04);
    lampArm2.rotation.x = 0.65;
    lampArm2.rotation.z = 0.3;

    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.14, 20, 1, false),
      matteBlackMat
    );
    lampShade.position.set(1.18, 1.44, -0.88);
    lampShade.rotation.z = 0.45;
    lampShade.rotation.x = 0.35;
    lampShade.castShadow = true;
    propsGroup.add(lampShade);

    const lampBulbMat = new THREE.MeshStandardMaterial({
      color: '#ffdfaa',
      emissive: '#ffbe6b',
      emissiveIntensity: 2.2,
    });
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), lampBulbMat);
    lampBulb.position.set(1.16, 1.4, -0.85);
    propsGroup.add(lampBulb);

    // Ergonomic Chair
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0.12, 0, -0.05);
    chairGroup.rotation.y = 0.24;

    // 5-star base
    for (let leg = 0; leg < 5; leg++) {
      const a = (leg / 5) * Math.PI * 2;
      const spoke = addBox(chairGroup, 0.04, 0.03, 0.3, matteBlackMat, Math.sin(a) * 0.16, 0.06, Math.cos(a) * 0.16);
      spoke.rotation.y = a;
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 12), matteBlackMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(Math.sin(a) * 0.28, 0.026, Math.cos(a) * 0.28);
      chairGroup.add(wheel);
    }
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.38, 16), brushedAluminumMat);
    piston.position.set(0, 0.26, 0);
    chairGroup.add(piston);

    // Seat cushion
    addBox(chairGroup, 0.5, 0.07, 0.48, matteBlackMat, 0, 0.46, 0);
    // Backrest spine & frame
    addBox(chairGroup, 0.06, 0.52, 0.04, matteBlackMat, 0, 0.72, 0.24);
    addBox(chairGroup, 0.46, 0.54, 0.045, slabEdgeMat, 0, 0.82, 0.22);
    // Armrests
    addBox(chairGroup, 0.045, 0.2, 0.045, matteBlackMat, -0.26, 0.58, 0.02);
    addBox(chairGroup, 0.045, 0.2, 0.045, matteBlackMat, 0.26, 0.58, 0.02);
    addBox(chairGroup, 0.06, 0.028, 0.24, matteBlackMat, -0.26, 0.68, -0.02);
    addBox(chairGroup, 0.06, 0.028, 0.24, matteBlackMat, 0.26, 0.68, -0.02);
    scene.add(chairGroup);

    // Tall corner indoor plant
    const plantGroup = new THREE.Group();
    plantGroup.position.set(-2.15, 0, 1.38);
    const bigPot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.34, 20), terracottaMat);
    bigPot.position.set(0, 0.18, 0);
    bigPot.castShadow = true;
    bigPot.receiveShadow = true;
    plantGroup.add(bigPot);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.75, 10), walnutDarkMat);
    stem.position.set(0, 0.62, 0);
    stem.castShadow = true;
    plantGroup.add(stem);

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + 0.4;
      const h = 0.52 + (i % 3) * 0.18;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), foliageMat);
      leaf.scale.set(1.1, 0.18, 1.7);
      leaf.position.set(Math.cos(angle) * 0.2, h, Math.sin(angle) * 0.2);
      leaf.rotation.y = -angle;
      leaf.rotation.x = 0.4;
      leaf.castShadow = true;
      plantGroup.add(leaf);
    }
    scene.add(plantGroup);

    // --- 9. SELECTION INDICATOR RING ---
    const ringGeo = new THREE.RingGeometry(0.24, 0.28, 36);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#c94a29',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const indicatorRing = new THREE.Mesh(ringGeo, ringMat);
    indicatorRing.rotation.x = -Math.PI / 2;
    indicatorRing.position.set(0, 0.81, -1.15);
    scene.add(indicatorRing);

    // Raycaster for hover + click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const getHitStation = (clientX: number, clientY: number): RoomStation['id'] | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(scene.children, true);
      for (const hit of hits) {
        const sid = hit.object.userData.stationId as RoomStation['id'] | undefined;
        if (sid) return sid;
      }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const hit = getHitStation(e.clientX, e.clientY);
      if (hit !== hoveredStationRef.current) {
        setHoveredStationId(hit);
      }
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Dragging orbit, not clicking
      const hit = getHitStation(e.clientX, e.clientY);
      if (hit) {
        focusPreset(hit);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();
    const bgNight = new THREE.Color('#131210');
    const bgDay = new THREE.Color('#d8d2c5');

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Lighting mode interpolation
      const isDay = lightingRef.current === 'day';
      const targetBg = isDay ? bgDay : bgNight;
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(targetBg, 0.08);
      }
      hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, isDay ? 1.15 : 0.45, 0.08);
      sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, isDay ? 2.1 : 0.5, 0.08);
      deskLampLight.intensity = THREE.MathUtils.lerp(deskLampLight.intensity, isDay ? 0.6 : 3.6, 0.08);
      lampBulbMat.emissiveIntensity = THREE.MathUtils.lerp(
        lampBulbMat.emissiveIntensity,
        isDay ? 0.2 : 2.3,
        0.08
      );
      windowGlassMat.emissive.lerp(
        new THREE.Color(isDay ? '#cde2f5' : '#172334'),
        0.08
      );
      windowGlassMat.emissiveIntensity = THREE.MathUtils.lerp(
        windowGlassMat.emissiveIntensity,
        isDay ? 1.1 : 0.75,
        0.08
      );

      // Subtle router LED pulse (disabled under reduced motion)
      if (!prefersReducedMotion) {
        const pulse = 0.9 + Math.sin(elapsed * 4.2) * 0.6;
        led1.material = ledGreenMat;
        led2.visible = Math.sin(elapsed * 7.5) > -0.3;
        led3.visible = Math.sin(elapsed * 3.1) > -0.4;
        ledGreenMat.emissiveIntensity = pulse;
      }

      // Position active station marker ring
      const stationMeta = ROOM_STATIONS.find((s) => s.id === activeStationRef.current);
      if (stationMeta) {
        const ringPositions: Record<RoomStation['id'], [number, number, number]> = {
          monitors: [-0.08, 0.805, -1.2],
          keyboard: [-0.05, 0.802, -0.78],
          'qa-rig': [1.05, 0.802, -0.84],
          'security-lab': [-1.82, 0.802, -0.45],
          bookshelf: [-1.88, 1.83, -2.0],
        };
        const [rx, ry, rz] = ringPositions[stationMeta.id];
        indicatorRing.position.lerp(new THREE.Vector3(rx, ry, rz), 0.14);
        const s = prefersReducedMotion ? 1 : 1 + Math.sin(elapsed * 3) * 0.06;
        indicatorRing.scale.set(s, s, 1);
      }

      // Smooth camera transition
      if (targetCamRef.current.transitioning) {
        if (prefersReducedMotion) {
          camera.position.copy(targetCamRef.current.pos);
          controls.target.copy(targetCamRef.current.target);
          targetCamRef.current.transitioning = false;
        } else {
          camera.position.lerp(targetCamRef.current.pos, 0.085);
          controls.target.lerp(targetCamRef.current.target, 0.085);
          if (
            camera.position.distanceTo(targetCamRef.current.pos) < 0.025 &&
            controls.target.distanceTo(targetCamRef.current.target) < 0.025
          ) {
            targetCamRef.current.transitioning = false;
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', stopCamTransition);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="developing-room" className="room-section" aria-labelledby="room-heading">
      <div className="site-container">
        <div className="room-header-bar">
          <div>
            <p className="room-eyebrow">02 / Interactive 3D Developing Room</p>
            <h2 id="room-heading" className="room-title">
              Inside the Tirana Workspace
            </h2>
            <p className="room-subtitle">
              Orbit the studio, toggle desk lighting, or click any workstation to inspect how my
              frontend, QA testing, Odoo, and cybersecurity work come together.
            </p>
          </div>

          <div className="room-controls-group" role="group" aria-label="Room controls">
            <button
              type="button"
              className="room-toggle-btn"
              aria-pressed={lightingMode === 'night'}
              onClick={() => setLightingMode((m) => (m === 'night' ? 'day' : 'night'))}
            >
              {lightingMode === 'night' ? <Moon size={15} /> : <Sun size={15} />}
              {lightingMode === 'night' ? 'Night Lamp' : 'Daylight Studio'}
            </button>
            <button
              type="button"
              className="room-toggle-btn"
              onClick={() => focusPreset('overview')}
            >
              <RotateCcw size={15} />
              Reset Camera
            </button>
          </div>
        </div>

        <div className="room-stage-grid">
          <div className="room-canvas-shell">
            {webglError ? (
              <div
                style={{
                  padding: '2.5rem',
                  color: '#d6d0c4',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.875rem',
                }}
              >
                WebGL is unavailable in this browser context. Use the interactive station tabs on
                the right to explore each part of the developing room.
              </div>
            ) : (
              <div
                ref={mountRef}
                className="room-canvas-mount"
                aria-label="Interactive 3D model of Armond Koloshi's developing room"
              />
            )}

            <div className="room-hud-top">
              <span className="room-hint-pill">
                <Compass size={14} />
                Drag to orbit • Scroll to zoom • Click any desk object
              </span>
              {hoveredStation && (
                <span className="room-hover-badge">Inspect: {hoveredStation.label}</span>
              )}
            </div>

            <div className="room-presets-bar" role="group" aria-label="Camera presets">
              <button
                type="button"
                className={`room-preset-chip ${viewMode === 'overview' ? 'is-active' : ''}`}
                onClick={() => focusPreset('overview')}
              >
                Overview
              </button>
              {ROOM_STATIONS.map((station) => (
                <button
                  key={station.id}
                  type="button"
                  className={`room-preset-chip ${viewMode === station.id ? 'is-active' : ''}`}
                  onClick={() => focusPreset(station.id)}
                >
                  {station.label}
                </button>
              ))}
            </div>
          </div>

          <aside className="room-inspector" aria-label="Selected workstation details">
            <div>
              <div className="room-station-tabs" role="tablist" aria-label="Workstation index">
                {ROOM_STATIONS.map((station) => (
                  <button
                    key={station.id}
                    type="button"
                    role="tab"
                    aria-selected={activeStation.id === station.id}
                    className="room-station-tab"
                    onClick={() => focusPreset(station.id)}
                  >
                    {station.label}
                  </button>
                ))}
              </div>

              <p className="inspector-kicker">Station Details</p>
              <h3 className="inspector-title">{activeStation.shortTitle}</h3>
              <p className="inspector-sub">{activeStation.subtitle}</p>
              <p className="inspector-desc">{activeStation.description}</p>

              <ul className="inspector-bullets">
                {activeStation.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="inspector-footer">
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#9b9588',
                }}
              >

              </span>
              <a className="inspector-jump-link" href={`#${activeStation.linkedSectionId}`}>
                {activeStation.linkedSectionLabel}
                <ArrowDownRight size={15} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
