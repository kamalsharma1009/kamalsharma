import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { createCinematicEnvMap, createStoneTextures } from './proceduralMaterials';
import './RoyalMint3D.css';

export default function RoyalMint3D({
  projects,
  activeProject,
  onHoverProject,
  onLeaveProject,
  onSelectProject,
  onResetSelection,
  onWebGLUnsupported,
}) {
  const mountRef = useRef(null);
  const activeProjectRef = useRef(activeProject);
  const focusRoomFnRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);
  const [focusedRoomId, setFocusedRoomId] = useState(null);

  useEffect(() => {
    activeProjectRef.current = activeProject;
    if (activeProject && focusRoomFnRef.current) {
      focusRoomFnRef.current(activeProject.id, false);
    }
  }, [activeProject]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLUnsupported?.();
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.className = 'royal-mint-3d__canvas';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060405);
    scene.fog = new THREE.FogExp2(0x060405, 0.032);

    const envRT = createCinematicEnvMap(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    // Start wide low angle, then settle into 3/4 architectural view
    const heroCamGoal = { x: 4.8, y: 2.25, z: 11.8 };
    camera.position.set(0, 1.1, 14.2);

    const lookGoal = { x: 0, y: 0.25, z: 0 };
    const lookCurrent = new THREE.Vector3(0, 0.25, 0);
    camera.lookAt(lookCurrent);

    // Cinematic Lighting Rig (Starts at 0 for dark-to-lit reveal)
    const ambient = new THREE.AmbientLight(0xd8d0c8, 0);
    const keyLight = new THREE.DirectionalLight(0xf5eadc, 0);
    keyLight.position.set(8, 12, 10);
    keyLight.castShadow = !isMobile;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 35;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;

    const crimsonUplightL = new THREE.SpotLight(0xe31b2d, 0, 22, Math.PI / 4, 0.65, 1.4);
    crimsonUplightL.position.set(-4.5, -2.0, 5.5);

    const crimsonUplightR = new THREE.SpotLight(0xb51220, 0, 22, Math.PI / 4, 0.65, 1.4);
    crimsonUplightR.position.set(4.5, -2.0, 5.5);

    const rimLight = new THREE.DirectionalLight(0xe31b2d, 0);
    rimLight.position.set(-8, 6, -6);

    scene.add(ambient, keyLight, crimsonUplightL, crimsonUplightR, rimLight);

    // Procedural PBR Materials
    const { map: stoneMap, bumpMap: stoneBump } = createStoneTextures();
    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneMap,
      bumpMap: stoneBump,
      bumpScale: 0.04,
      roughness: 0.78,
      metalness: 0.08,
    });

    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x3a3232,
      roughness: 0.55,
      metalness: 0.25,
    });

    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0x2b1e1c,
      roughness: 0.35,
      metalness: 0.82,
    });

    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x161214,
      roughness: 0.65,
      metalness: 0.3,
    });

    const plazaMat = new THREE.MeshStandardMaterial({
      color: 0x0c090a,
      roughness: 0.22,
      metalness: 0.55,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a080a,
      emissive: 0x350609,
      emissiveIntensity: 0.35,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.35,
      transparent: true,
      opacity: 0.72,
    });

    const disposables = [
      envRT,
      stoneMap,
      stoneBump,
      stoneMat,
      trimMat,
      bronzeMat,
      roofMat,
      plazaMat,
      glassMat,
    ];

    const addBox = (parent, w, h, d, x, y, z, mat = stoneMat, shadow = true) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = shadow;
      mesh.receiveShadow = shadow;
      parent.add(mesh);
      disposables.push(geo);
      return mesh;
    };

    // Dark Reflective Architectural Plaza Floor
    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(42, 32), plazaMat);
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.y = -2.18;
    plaza.receiveShadow = true;
    scene.add(plaza);
    disposables.push(plaza.geometry);

    // Subtle Blueprint Grid etched onto Plaza
    const plazaGrid = new THREE.GridHelper(22, 32, 0x6b0b12, 0x1f0a0c);
    plazaGrid.position.y = -2.175;
    plazaGrid.material.transparent = true;
    plazaGrid.material.opacity = 0.45;
    scene.add(plazaGrid);

    const buildingRoot = new THREE.Group();
    scene.add(buildingRoot);

    // Floor Groups for Floor-by-Floor Assembly Animation
    const floorBasement = new THREE.Group();
    const floorGround = new THREE.Group();
    const floorFirst = new THREE.Group();
    const floorSecond = new THREE.Group();
    const floorRoof = new THREE.Group();
    buildingRoot.add(floorBasement, floorGround, floorFirst, floorSecond, floorRoof);

    // 1. BASEMENT VAULT LEVEL
    addBox(floorBasement, 9.2, 0.92, 3.3, 0, -1.7, 0, stoneMat);
    addBox(floorBasement, 9.6, 0.14, 3.6, 0, -1.2, 0, trimMat);
    // Vault Buttress Piers
    [-4.3, -2.1, 2.1, 4.3].forEach((px) => {
      addBox(floorBasement, 0.45, 0.92, 3.45, px, -1.7, 0.05, trimMat);
    });

    // 2. GROUND FLOOR + GRAND STEPPED PLINTH + PORTICO COLUMNS
    // Grand Entrance Steps
    addBox(floorGround, 4.4, 0.14, 1.3, 0, -1.12, 1.85, trimMat);
    addBox(floorGround, 4.0, 0.14, 1.0, 0, -0.98, 1.72, trimMat);
    addBox(floorGround, 3.6, 0.14, 0.7, 0, -0.84, 1.58, trimMat);

    // Main Ground Core & Recessed Structural Piers
    addBox(floorGround, 8.8, 1.15, 2.7, 0, -0.55, -0.15, stoneMat);
    [-4.35, -2.0, -1.5, 1.5, 2.0, 4.35].forEach((px) => {
      addBox(floorGround, 0.42, 1.2, 2.95, px, -0.55, 0, trimMat);
    });

    // Grand Central Bronze Doors
    addBox(floorGround, 1.15, 1.02, 0.14, 0, -0.58, 1.24, bronzeMat);
    addBox(floorGround, 0.06, 1.02, 0.18, 0, -0.58, 1.26, trimMat);

    // 6 Tall Fluted Corinthian/Ionic Columns (Spanning Ground & First Floor Portico)
    const shaftGeo = new THREE.CylinderGeometry(0.13, 0.16, 2.18, 16);
    const baseGeo = new THREE.BoxGeometry(0.42, 0.16, 0.42);
    const capGeo = new THREE.BoxGeometry(0.44, 0.18, 0.44);
    disposables.push(shaftGeo, baseGeo, capGeo);

    [-1.45, -0.9, -0.36, 0.36, 0.9, 1.45].forEach((cx) => {
      const col = new THREE.Group();
      const shaft = new THREE.Mesh(shaftGeo, trimMat);
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      const base = new THREE.Mesh(baseGeo, stoneMat);
      base.position.y = -1.1;
      const cap = new THREE.Mesh(capGeo, trimMat);
      cap.position.y = 1.1;
      col.add(shaft, base, cap);
      col.position.set(cx, 0.06, 1.62);
      floorGround.add(col);
    });

    // 3. FIRST FLOOR
    addBox(floorFirst, 9.0, 0.14, 3.05, 0, 0.06, 0, trimMat);
    addBox(floorFirst, 8.8, 1.04, 2.7, 0, 0.62, -0.15, stoneMat);
    [-4.35, -3.25, -1.65, 1.65, 3.25, 4.35].forEach((px) => {
      addBox(floorFirst, 0.38, 1.04, 2.9, px, 0.62, 0, trimMat);
    });
    // Portico Balcony Architrave
    addBox(floorFirst, 3.6, 0.22, 0.68, 0, 1.24, 1.52, trimMat);

    // 4. SECOND FLOOR
    addBox(floorSecond, 9.0, 0.14, 3.05, 0, 1.22, 0, trimMat);
    addBox(floorSecond, 8.8, 0.96, 2.7, 0, 1.74, -0.15, stoneMat);
    [-4.35, -3.25, -1.65, -0.92, 0.92, 1.65, 3.25, 4.35].forEach((px) => {
      addBox(floorSecond, 0.34, 0.96, 2.9, px, 1.74, 0, trimMat);
    });

    // 5. ROOF, PEDIMENT & CUPOLA
    addBox(floorRoof, 9.25, 0.18, 3.2, 0, 2.28, 0, trimMat);
    // Mansard Roof Wings
    addBox(floorRoof, 2.4, 0.42, 2.4, -3.1, 2.56, -0.1, roofMat);
    addBox(floorRoof, 2.4, 0.42, 2.4, 3.1, 2.56, -0.1, roofMat);

    // Classical Triangular Pediment
    const pedShape = new THREE.Shape();
    pedShape.moveTo(-2.15, 0);
    pedShape.lineTo(0, 0.92);
    pedShape.lineTo(2.15, 0);
    pedShape.closePath();
    const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: 2.9, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04 });
    pedGeo.translate(0, 0, -1.45);
    const pedMesh = new THREE.Mesh(pedGeo, trimMat);
    pedMesh.position.set(0, 2.36, 0.15);
    pedMesh.castShadow = true;
    floorRoof.add(pedMesh);
    disposables.push(pedGeo);

    // Rooftop Cupola Spire
    addBox(floorRoof, 0.72, 0.48, 0.72, 0, 3.38, -0.1, trimMat);
    const domeGeo = new THREE.SphereGeometry(0.32, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const domeMesh = new THREE.Mesh(domeGeo, bronzeMat);
    domeMesh.position.set(0, 3.62, -0.1);
    floorRoof.add(domeMesh);
    disposables.push(domeGeo);

    // 6. EIGHT INTERACTIVE PROJECT ROOMS WITH EXPOSED INTERIORS
    const roomInteractables = [];
    const roomRegistry = new Map();

    const floorMap = {
      basement: floorBasement,
      ground: floorGround,
      first: floorFirst,
      second: floorSecond,
    };

    projects.forEach((project) => {
      if (!project.coords3d || !project.size3d) return;
      const [rw, rh, rd] = project.size3d;
      const [rx, ry, rz] = project.coords3d;
      const targetFloor = floorMap[project.floorId] || floorGround;

      const roomGroup = new THREE.Group();
      roomGroup.position.set(rx, ry, rz);
      targetFloor.add(roomGroup);

      // Recessed Interior Backplate & Miniature Architectural Props
      const interiorMat = new THREE.MeshStandardMaterial({
        color: 0x1e090c,
        emissive: 0xb51220,
        emissiveIntensity: 0.25,
        roughness: 0.6,
      });
      disposables.push(interiorMat);

      addBox(roomGroup, rw * 0.88, rh * 0.84, 0.08, 0, 0, -0.25, interiorMat, false);
      // Interior desk / server rack silhouette
      addBox(roomGroup, rw * 0.52, rh * 0.26, 0.28, 0, -rh * 0.24, -0.05, bronzeMat, false);
      addBox(roomGroup, rw * 0.18, rh * 0.42, 0.16, -rw * 0.22, -rh * 0.12, -0.08, trimMat, false);

      // Articulated Front Window / Shutter (slides upward when opened)
      const doorGeo = new THREE.BoxGeometry(rw * 0.94, rh * 0.88, 0.07);
      const doorMat = glassMat.clone();
      const doorMesh = new THREE.Mesh(doorGeo, doorMat);
      doorMesh.position.set(0, 0, 0.22);
      roomGroup.add(doorMesh);
      disposables.push(doorGeo, doorMat);

      // Bronze Frame Outline around the Room
      const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(rw, rh, 0.55));
      const frameMat = new THREE.LineBasicMaterial({
        color: 0xe31b2d,
        transparent: true,
        opacity: 0.42,
      });
      const frameLine = new THREE.LineSegments(frameGeo, frameMat);
      roomGroup.add(frameLine);
      disposables.push(frameGeo, frameMat);

      // Invisible Raycast Hitbox
      const hitGeo = new THREE.BoxGeometry(rw * 1.05, rh * 1.05, 0.65);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { project };
      roomGroup.add(hitMesh);
      roomInteractables.push(hitMesh);
      disposables.push(hitGeo, hitMat);

      roomRegistry.set(project.id, {
        project,
        roomGroup,
        interiorMat,
        doorMesh,
        frameMat,
        hitMesh,
      });
    });

    // Subtle Atmospheric Dust Motes
    const moteCount = isMobile ? 45 : 95;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 16;
      motePos[i * 3 + 1] = Math.random() * 6 - 2;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xe8ddc6,
      size: 0.045,
      transparent: true,
      opacity: 0.35,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);
    disposables.push(moteGeo, moteMat);

    // Room Focus & Interior Door Open Helper
    let currentOpenedId = null;
    const focusRoom = (projectId, openDoor = true) => {
      roomRegistry.forEach((entry, id) => {
        const shouldOpen = openDoor && id === projectId;
        gsap.to(entry.doorMesh.position, {
          y: shouldOpen ? entry.project.size3d[1] * 0.78 : 0,
          duration: 0.55,
          ease: 'power3.out',
        });
        gsap.to(entry.doorMesh.material, {
          opacity: shouldOpen ? 0.15 : 0.72,
          duration: 0.45,
        });
      });

      const target = roomRegistry.get(projectId);
      if (target) {
        currentOpenedId = openDoor ? projectId : null;
        setFocusedRoomId(openDoor ? projectId : null);
        const [rx, ry, rz] = target.project.coords3d;
        gsap.to(heroCamGoal, {
          x: rx * 0.82 + (rx >= 0 ? 1.4 : -1.4),
          y: ry + 0.7,
          z: rz + 5.6,
          duration: 0.95,
          ease: 'power3.out',
        });
        gsap.to(lookGoal, {
          x: rx * 0.85,
          y: ry,
          z: rz,
          duration: 0.95,
          ease: 'power3.out',
        });
      } else {
        currentOpenedId = null;
        setFocusedRoomId(null);
        gsap.to(heroCamGoal, { x: 4.8, y: 2.25, z: 11.8, duration: 1.0, ease: 'power3.out' });
        gsap.to(lookGoal, { x: 0, y: 0.25, z: 0, duration: 1.0, ease: 'power3.out' });
      }
    };
    focusRoomFnRef.current = focusRoom;

    // Cinematic Entrance Sequence (Dark -> Lighting Sweep -> Floor-by-Floor Assembly -> 3/4 Settle)
    let entered = false;
    const floorOrder = [floorBasement, floorGround, floorFirst, floorSecond, floorRoof];

    if (!prefersReducedMotion) {
      floorOrder.forEach((fg) => {
        fg.position.y = -0.7;
        fg.scale.set(1, 0.01, 1);
      });
    }

    const runEntrance = () => {
      if (entered) return;
      entered = true;

      if (prefersReducedMotion) {
        ambient.intensity = 0.65;
        keyLight.intensity = 2.4;
        crimsonUplightL.intensity = 18;
        crimsonUplightR.intensity = 14;
        rimLight.intensity = 0.9;
        camera.position.set(heroCamGoal.x, heroCamGoal.y, heroCamGoal.z);
        floorOrder.forEach((fg) => {
          fg.position.y = 0;
          fg.scale.set(1, 1, 1);
        });
        return;
      }

      const tl = gsap.timeline();
      tl.to(ambient, { intensity: 0.65, duration: 1.1, ease: 'power2.out' }, 0)
        .to(keyLight, { intensity: 2.5, duration: 1.2, ease: 'power2.out' }, 0.15)
        .to(crimsonUplightL, { intensity: 20, duration: 1.2, ease: 'power2.out' }, 0.2)
        .to(crimsonUplightR, { intensity: 15, duration: 1.2, ease: 'power2.out' }, 0.3)
        .to(rimLight, { intensity: 0.95, duration: 1.0 }, 0.35);

      floorOrder.forEach((fg, idx) => {
        const startAt = 0.18 + idx * 0.16;
        tl.to(fg.position, { y: 0, duration: 0.75, ease: 'power3.out' }, startAt);
        tl.to(fg.scale, { y: 1, duration: 0.75, ease: 'power3.out' }, startAt);
      });

      tl.to(
        camera.position,
        {
          x: heroCamGoal.x,
          y: heroCamGoal.y,
          z: heroCamGoal.z,
          duration: 1.8,
          ease: 'power3.inOut',
        },
        0.2
      );
    };

    // Raycaster & Pointer Interactions
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    const pointerParallax = { x: 0, y: 0 };
    let hoveredRoom = null;
    let isVisible = true;
    let rafId = null;

    const updateTooltip = (entry) => {
      if (!entry) {
        setTooltip(null);
        return;
      }
      const wp = new THREE.Vector3();
      entry.roomGroup.getWorldPosition(wp);
      wp.y += entry.project.size3d[1] * 0.65;
      wp.project(camera);

      const rect = container.getBoundingClientRect();
      setTooltip({
        project: entry.project,
        x: (wp.x * 0.5 + 0.5) * rect.width,
        y: (-wp.y * 0.5 + 0.5) * rect.height,
      });
    };

    const handlePointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      pointerParallax.x = nx * 0.55;
      pointerParallax.y = ny * 0.25;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(roomInteractables, false);
      const hitProject = hits.length > 0 ? hits[0].object.userData.project : null;
      const nextEntry = hitProject ? roomRegistry.get(hitProject.id) : null;

      if (nextEntry !== hoveredRoom) {
        hoveredRoom = nextEntry;
        if (nextEntry) {
          onHoverProject?.(nextEntry.project);
        } else {
          onLeaveProject?.();
        }
      }
      updateTooltip(hoveredRoom);
    };

    const handlePointerLeave = () => {
      hoveredRoom = null;
      setTooltip(null);
      pointerParallax.x = 0;
      pointerParallax.y = 0;
      onLeaveProject?.();
    };

    const handleClick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const hits = raycaster.intersectObjects(roomInteractables, false);
      if (hits.length > 0) {
        const proj = hits[0].object.userData.project;
        focusRoom(proj.id, true);
        onSelectProject?.(proj);
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);
    renderer.domElement.addEventListener('click', handleClick);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          runEntrance();
          startLoop();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(container);

    const clock = new THREE.Clock();

    const renderLoop = () => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      const t = clock.getElapsedTime();
      const currentActive = activeProjectRef.current;

      // Subtle atmospheric orbit & camera interpolation
      if (!prefersReducedMotion) {
        motes.rotation.y = t * 0.025;
        const orbitOffset = currentOpenedId ? 0 : Math.sin(t * 0.3) * 0.45;
        camera.position.x += (heroCamGoal.x + orbitOffset + pointerParallax.x - camera.position.x) * 0.045;
        camera.position.y += (heroCamGoal.y + pointerParallax.y - camera.position.y) * 0.045;
        camera.position.z += (heroCamGoal.z - camera.position.z) * 0.045;
      }

      lookCurrent.x += (lookGoal.x - lookCurrent.x) * 0.06;
      lookCurrent.y += (lookGoal.y - lookCurrent.y) * 0.06;
      lookCurrent.z += (lookGoal.z - lookCurrent.z) * 0.06;
      camera.lookAt(lookCurrent);

      // Update room crimson illumination
      roomRegistry.forEach((entry) => {
        const isLit = currentActive?.id === entry.project.id;
        const targetGlow = isLit ? 1.85 : currentActive ? 0.12 : 0.35 + Math.sin(t * 1.8 + entry.roomGroup.position.x) * 0.08;
        entry.interiorMat.emissiveIntensity += (targetGlow - entry.interiorMat.emissiveIntensity) * 0.12;
        entry.frameMat.opacity = isLit ? 0.95 : 0.35;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };

    const startLoop = () => {
      if (rafId === null && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const handleVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    runEntrance();
    startLoop();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('click', handleClick);
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [projects, onHoverProject, onLeaveProject, onSelectProject, onWebGLUnsupported]);

  const handleResetView = () => {
    setFocusedRoomId(null);
    onResetSelection?.();
    if (focusRoomFnRef.current) {
      // Close doors & return camera to 3/4 overview
      focusRoomFnRef.current('__none__', false);
    }
  };

  return (
    <div ref={mountRef} className="royal-mint-3d">
      <div className="royal-mint-3d__hud" aria-hidden="true">
        <span className="royal-mint-3d__hud-dot" />
        <span>3D ARCHITECTURAL RENDER // ROYAL MINT HQ</span>
      </div>

      {focusedRoomId && (
        <button type="button" className="royal-mint-3d__reset" onClick={handleResetView}>
          &larr; RESET 3/4 VIEW
        </button>
      )}

      {tooltip && (
        <div
          className="royal-mint-3d__tooltip"
          style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
          aria-hidden="true"
        >
          <div className="royal-mint-3d__tooltip-code">{tooltip.project.code}</div>
          <div className="royal-mint-3d__tooltip-title">{tooltip.project.title}</div>
        </div>
      )}
    </div>
  );
}
