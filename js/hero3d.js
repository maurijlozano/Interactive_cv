import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function initHero3D(canvas) {
  if (!canvas) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 100);
  camera.position.set(0, 0.4, 11.5);

  const rootGroup = new THREE.Group();
  rootGroup.position.set(2.1, 0, 0);
  scene.add(rootGroup);

  // Ambient + point lights
  scene.add(new THREE.AmbientLight(0x88ccff, 0.8));
  const keyLight = new THREE.PointLight(0x22d3ee, 2.5, 30);
  keyLight.position.set(5, 6, 8);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x10b981, 2.0, 30);
  rimLight.position.set(-6, -4, 5);
  scene.add(rimLight);

  // 1. Multipartite Genome Rings (Chromosome + pSymA + pSymB + Cryptic Plasmids)
  const genomeGroup = new THREE.Group();
  rootGroup.add(genomeGroup);

  const plasmidSpecs = [
    { radius: 3.35, tube: 0.045, color: 0x22d3ee, tiltX: 1.05, tiltY: 0.35, speed: 0.22, nodes: 14 }, // Chromosome
    { radius: 2.45, tube: 0.036, color: 0x10b981, tiltX: -0.75, tiltY: 0.8, speed: -0.32, nodes: 10 }, // pSymA
    { radius: 1.75, tube: 0.03, color: 0x8b5cf6, tiltX: 0.45, tiltY: -0.95, speed: 0.42, nodes: 8 },  // pSymB
    { radius: 1.05, tube: 0.022, color: 0x38bdf8, tiltX: -1.1, tiltY: -0.3, speed: -0.55, nodes: 5 }  // Cryptic plasmid
  ];

  const plasmidMeshes = [];
  const nodeGeo = new THREE.SphereGeometry(0.085, 12, 12);

  plasmidSpecs.forEach((spec) => {
    const ringGroup = new THREE.Group();
    ringGroup.rotation.set(spec.tiltX, spec.tiltY, 0);

    const torusGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 16, 110);
    const torusMat = new THREE.MeshStandardMaterial({
      color: spec.color,
      emissive: spec.color,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.6,
      transparent: true,
      opacity: 0.88
    });
    const ring = new THREE.Mesh(torusGeo, torusMat);
    ringGroup.add(ring);

    // Glowing gene / smORF / IS nodes on the plasmid ring
    for (let i = 0; i < spec.nodes; i++) {
      const angle = (i / spec.nodes) * Math.PI * 2;
      const nodeMat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xfef08a : spec.color
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(Math.cos(angle) * spec.radius, Math.sin(angle) * spec.radius, 0);
      if (i % 3 === 0) node.scale.setScalar(1.35);
      ringGroup.add(node);
    }

    genomeGroup.add(ringGroup);
    plasmidMeshes.push({ group: ringGroup, speed: spec.speed });
  });

  // 2. DNA Double Helix (Codon Usage & Molecular Evolution)
  const helixGroup = new THREE.Group();
  helixGroup.rotation.z = -0.32;
  rootGroup.add(helixGroup);

  const pairs = 28;
  const helixHeight = 7.2;
  const helixRadius = 0.72;
  const strandMatA = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 0.6 });
  const strandMatB = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.6 });
  const rungMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 });
  const bpGeo = new THREE.SphereGeometry(0.07, 10, 10);

  for (let i = 0; i < pairs; i++) {
    const t = i / (pairs - 1);
    const y = (t - 0.5) * helixHeight;
    const angle = t * Math.PI * 4.2;

    const x1 = Math.cos(angle) * helixRadius;
    const z1 = Math.sin(angle) * helixRadius;
    const x2 = -x1;
    const z2 = -z1;

    const b1 = new THREE.Mesh(bpGeo, strandMatA);
    b1.position.set(x1, y, z1);
    helixGroup.add(b1);

    const b2 = new THREE.Mesh(bpGeo, strandMatB);
    b2.position.set(x2, y, z2);
    helixGroup.add(b2);

    const rungLen = Math.hypot(x2 - x1, z2 - z1);
    const rungGeo = new THREE.CylinderGeometry(0.015, 0.015, rungLen, 6);
    const rung = new THREE.Mesh(rungGeo, rungMat);
    rung.position.set(0, y, 0);
    rung.rotation.z = Math.PI / 2;
    rung.rotation.y = -angle;
    helixGroup.add(rung);
  }

  // 3. Bioluminescent Symbiotic Particle Field
  const particleCount = 260;
  const pPositions = new Float32Array(particleCount * 3);
  const pColors = new Float32Array(particleCount * 3);
  const c1 = new THREE.Color(0x22d3ee);
  const c2 = new THREE.Color(0x10b981);
  const c3 = new THREE.Color(0x8b5cf6);

  for (let i = 0; i < particleCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 18;
    pPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    const col = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
    pColors[i * 3] = col.r;
    pColors[i * 3 + 1] = col.g;
    pColors[i * 3 + 2] = col.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.075,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Mouse parallax + Mode switching
  let mouseX = 0;
  let mouseY = 0;
  let mode = 'all'; // 'all' | 'genome' | 'helix'

  const onPointerMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    mouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    const w = canvas.clientWidth;
    const h = Math.max(1, canvas.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    rootGroup.position.x = w < 900 ? 0 : 2.2;
  };
  window.addEventListener('resize', onResize);
  onResize();

  const clock = new THREE.Clock();
  let animId = null;

  const animate = () => {
    const dt = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    if (!prefersReducedMotion) {
      plasmidMeshes.forEach((p) => {
        p.group.rotation.z += p.speed * dt;
        p.group.rotation.y += p.speed * 0.25 * dt;
      });
      helixGroup.rotation.y += 0.35 * dt;
      particles.rotation.y = elapsed * 0.025;

      // Smooth mouse parallax
      rootGroup.rotation.y += (mouseX * 0.35 - rootGroup.rotation.y) * 0.04;
      rootGroup.rotation.x += (-mouseY * 0.22 - rootGroup.rotation.x) * 0.04;
    }

    // Mode emphasis
    const targetGenomeScale = mode === 'helix' ? 0.55 : 1.0;
    const targetHelixScale = mode === 'genome' ? 0.5 : 1.0;
    genomeGroup.scale.lerp(new THREE.Vector3(targetGenomeScale, targetGenomeScale, targetGenomeScale), 0.06);
    helixGroup.scale.lerp(new THREE.Vector3(targetHelixScale, targetHelixScale, targetHelixScale), 0.06);

    renderer.render(scene, camera);
    animId = requestAnimationFrame(animate);
  };
  animate();

  return {
    setMode(newMode) {
      mode = newMode;
    },
    destroy() {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    }
  };
}
