/**
 * PixelCraft 3D Background Engine
 * Custom lightweight real-time 3D projection renderer on HTML5 Canvas:
 * - Mouse-reactive camera yaw/pitch & scroll-linked depth parallax
 * - Rotating 3D wireframe polyhedra (icosahedron, octahedron, torus knot ring)
 * - Depth-sorted glowing particle field with subtle constellation links
 * - Theme-aware lighting (Dark cosmic violet/cyan vs Light airy indigo/sky)
 */
export function initScene3D(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return () => {};

  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let theme = document.documentElement.getAttribute('data-theme') || 'dark';

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollY = window.scrollY;
  let targetScrollY = window.scrollY;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Geometry builders
  function createIcosahedron(radius) {
    const t = (1 + Math.sqrt(5)) / 2;
    const raw = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]
    ];
    const verts = raw.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: (x / len) * radius, y: (y / len) * radius, z: (z / len) * radius };
    });
    const edges = [];
    const threshold = radius * 1.15;
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i].x - verts[j].x,
          verts[i].y - verts[j].y,
          verts[i].z - verts[j].z
        );
        if (d < threshold) edges.push([i, j]);
      }
    }
    return { verts, edges };
  }

  function createOctahedron(radius) {
    const verts = [
      { x: radius, y: 0, z: 0 }, { x: -radius, y: 0, z: 0 },
      { x: 0, y: radius, z: 0 }, { x: 0, y: -radius, z: 0 },
      { x: 0, y: 0, z: radius }, { x: 0, y: 0, z: -radius }
    ];
    const edges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];
    return { verts, edges };
  }

  function createRing(radius, segments = 48) {
    const verts = [];
    const edges = [];
    for (let i = 0; i < segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      verts.push({ x: Math.cos(a) * radius, y: Math.sin(a) * radius, z: 0 });
      edges.push([i, (i + 1) % segments]);
    }
    return { verts, edges };
  }

  function createCube(size) {
    const s = size / 2;
    const verts = [
      { x: -s, y: -s, z: -s }, { x: s, y: -s, z: -s },
      { x: s, y: s, z: -s }, { x: -s, y: s, z: -s },
      { x: -s, y: -s, z: s }, { x: s, y: -s, z: s },
      { x: s, y: s, z: s }, { x: -s, y: s, z: s }
    ];
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    return { verts, edges };
  }

  // Rotation & perspective projection
  function rotatePoint(p, rx, ry, rz) {
    // X axis
    const cx = Math.cos(rx), sx = Math.sin(rx);
    let y = p.y * cx - p.z * sx;
    let z = p.y * sx + p.z * cx;
    let x = p.x;
    // Y axis
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const x2 = x * cy + z * sy;
    const z2 = -x * sy + z * cy;
    x = x2;
    z = z2;
    // Z axis
    const cz = Math.cos(rz), sz = Math.sin(rz);
    const x3 = x * cz - y * sz;
    const y3 = x * sz + y * cz;
    return { x: x3, y: y3, z };
  }

  function project(p, fov = 680) {
    const scale = fov / Math.max(fov + p.z, 120);
    return {
      x: width / 2 + p.x * scale,
      y: height / 2 + p.y * scale,
      scale,
      z: p.z
    };
  }

  // 3D floating objects scattered across the viewport depth
  const shapes = [
    {
      geo: createIcosahedron(74),
      x: 0.42, y: -0.22, z: 160,
      rx: 0.4, ry: 0.2, rz: 0,
      drx: 0.0022, dry: 0.0036, drz: 0.001,
      scrollFactor: 0.14,
      hue: 'purple',
      lineAlpha: 0.28,
      nodeAlpha: 0.55
    },
    {
      geo: createRing(135, 52),
      x: -0.44, y: 0.14, z: 220,
      rx: 1.1, ry: 0.35, rz: 0.2,
      drx: 0.0012, dry: 0.0025, drz: -0.0018,
      scrollFactor: 0.22,
      hue: 'cyan',
      lineAlpha: 0.22,
      nodeAlpha: 0
    },
    {
      geo: createOctahedron(48),
      x: -0.34, y: -0.32, z: 290,
      rx: 0.2, ry: 0.9, rz: 0.4,
      drx: -0.003, dry: 0.0028, drz: 0.0015,
      scrollFactor: 0.28,
      hue: 'blue',
      lineAlpha: 0.26,
      nodeAlpha: 0.55
    },
    {
      geo: createCube(54),
      x: 0.36, y: 0.34, z: 340,
      rx: 0.6, ry: 0.5, rz: 0.2,
      drx: 0.0025, dry: -0.002, drz: 0.0022,
      scrollFactor: 0.19,
      hue: 'pink',
      lineAlpha: 0.22,
      nodeAlpha: 0.48
    },
    {
      geo: createRing(90, 44),
      x: 0.26, y: -0.04, z: 420,
      rx: 0.95, ry: -0.5, rz: 0.4,
      drx: -0.0018, dry: 0.0016, drz: 0.0012,
      scrollFactor: 0.32,
      hue: 'purple',
      lineAlpha: 0.18,
      nodeAlpha: 0
    }
  ];

  // Star / particle field in 3D space
  const particleCount = Math.min(85, Math.max(46, Math.floor((window.innerWidth || 1200) / 18)));
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    x: (Math.random() - 0.5) * 1650,
    y: (Math.random() - 0.5) * 1150,
    z: Math.random() * 680 - 120,
    size: 1.1 + Math.random() * 2.2,
    speedZ: 0.08 + Math.random() * 0.16,
    phase: Math.random() * Math.PI * 2,
    hue: i % 3 === 0 ? 'cyan' : i % 3 === 1 ? 'purple' : 'blue'
  }));

  function getPalette(hue) {
    if (theme === 'light') {
      const map = {
        purple: [124, 58, 237],
        cyan: [14, 165, 233],
        blue: [59, 130, 246],
        pink: [168, 85, 247]
      };
      return map[hue] || map.purple;
    }
    const map = {
      purple: [168, 85, 247],
      cyan: [56, 189, 248],
      blue: [99, 102, 241],
      pink: [192, 132, 252]
    };
    return map[hue] || map.purple;
  }

  let time = 0;

  function render() {
    time += 0.016;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    scrollY += (targetScrollY - scrollY) * 0.08;

    ctx.clearRect(0, 0, width, height);

    const alphaBoost = theme === 'light' ? 0.55 : 1;

    // 1. Update & project 3D particles
    const projectedParticles = [];
    for (const p of particles) {
      if (!reducedMotion) {
        p.z -= p.speedZ;
        if (p.z < -160) p.z = 560;
      }
      const driftY = Math.sin(time * 0.7 + p.phase) * 8;
      const offsetY = (scrollY * (0.04 + (p.z + 200) / 3600)) % 950;
      let yWrapped = p.y - offsetY + driftY;
      while (yWrapped < -580) yWrapped += 1160;
      while (yWrapped > 580) yWrapped -= 1160;

      const worldP = rotatePoint(
        { x: p.x, y: yWrapped, z: p.z },
        pointer.y * 0.08,
        pointer.x * 0.12,
        0
      );
      const pr = project(worldP, 620);
      if (pr.x > -40 && pr.x < width + 40 && pr.y > -40 && pr.y < height + 40) {
        projectedParticles.push({ ...pr, size: p.size * pr.scale, hue: p.hue, phase: p.phase });
      }
    }

    // Subtle constellation links between nearby particles
    const linkDist = width < 768 ? 95 : 132;
    ctx.lineWidth = 0.8;
    for (let i = 0; i < projectedParticles.length; i++) {
      const a = projectedParticles[i];
      for (let j = i + 1; j < projectedParticles.length; j++) {
        const b = projectedParticles[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < linkDist) {
          const strength = (1 - d / linkDist) * 0.16 * alphaBoost * Math.min(a.scale, b.scale);
          const [r, g, bl] = getPalette(a.hue);
          ctx.strokeStyle = `rgba(${r},${g},${bl},${strength.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Render glowing particle dots
    for (const pr of projectedParticles) {
      const [r, g, b] = getPalette(pr.hue);
      const twinkle = 0.65 + 0.35 * Math.sin(time * 2.2 + pr.phase);
      const a = Math.min(0.85, 0.55 * twinkle * pr.scale * alphaBoost);
      ctx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, Math.max(0.7, pr.size), 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Render 3D wireframe polyhedra & orbital rings
    for (const shape of shapes) {
      if (!reducedMotion) {
        shape.rx += shape.drx;
        shape.ry += shape.dry;
        shape.rz += shape.drz;
      }

      const [r, g, b] = getPalette(shape.hue);
      const basePosX = shape.x * width + pointer.x * -32 * (260 / Math.max(shape.z, 180));
      const scrollWave = Math.sin(scrollY * 0.0018 + shape.x * 5) * 42;
      const basePosY = shape.y * height + pointer.y * -24 + scrollWave - (scrollY * shape.scrollFactor) % (height * 1.4) + (scrollY * shape.scrollFactor > height * 0.7 ? height * 0.65 : 0);

      // Keep smoothly wrapped vertically inside view bounds
      const rangeY = height + 360;
      const wrappedY = ((((basePosY + height / 2 + 180) % rangeY) + rangeY) % rangeY) - height / 2 - 180;

      const transformed = shape.geo.verts.map((v) => {
        const rot = rotatePoint(
          v,
          shape.rx + pointer.y * 0.32,
          shape.ry + pointer.x * 0.42,
          shape.rz
        );
        return project(
          { x: rot.x + basePosX, y: rot.y + wrappedY, z: rot.z + shape.z },
          760
        );
      });

      // Soft ambient glow behind polyhedron
      const centerProj = project({ x: basePosX, y: wrappedY, z: shape.z }, 760);
      const glowRadius = 110 * centerProj.scale;
      const grad = ctx.createRadialGradient(
        centerProj.x, centerProj.y, 0,
        centerProj.x, centerProj.y, glowRadius
      );
      grad.addColorStop(0, `rgba(${r},${g},${b},${(0.11 * alphaBoost).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(centerProj.x, centerProj.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Wireframe edges
      ctx.strokeStyle = `rgba(${r},${g},${b},${(shape.lineAlpha * alphaBoost).toFixed(3)})`;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (const [i, j] of shape.geo.edges) {
        const a = transformed[i];
        const bPt = transformed[j];
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(bPt.x, bPt.y);
      }
      ctx.stroke();

      // Glowing vertices
      if (shape.nodeAlpha > 0) {
        ctx.fillStyle = `rgba(${r},${g},${b},${(shape.nodeAlpha * alphaBoost).toFixed(3)})`;
        for (const v of transformed) {
          ctx.beginPath();
          ctx.arc(v.x, v.y, Math.max(1.2, 2.3 * v.scale), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    if (!reducedMotion) {
      rafId = requestAnimationFrame(render);
    }
  }

  function onPointerMove(e) {
    pointer.tx = (e.clientX / width - 0.5) * 2;
    pointer.ty = (e.clientY / height - 0.5) * 2;
  }

  function onScroll() {
    targetScrollY = window.scrollY;
  }

  const observer = new MutationObserver(() => {
    theme = document.documentElement.getAttribute('data-theme') || 'dark';
    if (reducedMotion) render();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  resize();
  render();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    observer.disconnect();
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', onScroll);
  };
}
