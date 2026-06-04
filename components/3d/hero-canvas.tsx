"use client";
import { useEffect, useRef } from "react";

export function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isMobile = window.innerWidth < 768;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    import("three").then((THREE) => {
      if (disposed || !el) return;

      const COUNT = isMobile ? 55 : 110;
      const BX = isMobile ? 22 : 42;
      const BY = isMobile ? 16 : 28;

      // Renderer
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(el.clientWidth, el.clientHeight);
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);

      // Scene + Camera
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, el.clientWidth / el.clientHeight, 0.1, 200);
      camera.position.z = 30;

      // ── Particles ──────────────────────────────────────────────────────────
      const ptPos = new Float32Array(COUNT * 3);
      const ptVel = new Float32Array(COUNT * 2); // only xy velocity needed
      for (let i = 0; i < COUNT; i++) {
        ptPos[i * 3] = (Math.random() - 0.5) * BX * 2;
        ptPos[i * 3 + 1] = (Math.random() - 0.5) * BY * 2;
        ptPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
        ptVel[i * 2] = (Math.random() - 0.5) * 0.013;
        ptVel[i * 2 + 1] = (Math.random() - 0.5) * 0.013;
      }
      const ptGeo = new THREE.BufferGeometry();
      const ptAttr = new THREE.BufferAttribute(ptPos, 3);
      ptGeo.setAttribute("position", ptAttr);

      const ptMat = new THREE.PointsMaterial({
        size: 0.22,
        color: 0x00d6ff,
        transparent: true,
        opacity: 0.72,
        sizeAttenuation: true,
      });
      scene.add(new THREE.Points(ptGeo, ptMat));

      // ── Connection lines (pre-allocated LineSegments) ───────────────────────
      const MAX_PAIRS = 180;
      const linePos = new Float32Array(MAX_PAIRS * 6);
      const lineGeo = new THREE.BufferGeometry();
      const lineAttr = new THREE.BufferAttribute(linePos, 3);
      lineGeo.setAttribute("position", lineAttr);
      lineGeo.setDrawRange(0, 0);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x00d6ff,
        transparent: true,
        opacity: 0.11,
      });
      const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
      if (!isMobile) scene.add(lineSegments);

      // ── Wireframe icosahedra ────────────────────────────────────────────────
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x00d6ff,
        wireframe: true,
        transparent: true,
        opacity: 0.055,
      });
      const shapeConfigs = [
        { s: 3.8, x: -19, y: 10, z: -11 },
        { s: 2.4, x: 21, y: -7, z: -7 },
        { s: 5.0, x: 4, y: -16, z: -15 },
        { s: 1.9, x: -8, y: -12, z: -4 },
        { s: 2.8, x: 14, y: 12, z: -9 },
      ];
      const shapes = shapeConfigs.map(({ s, x, y, z }) => {
        const geo = new THREE.IcosahedronGeometry(s, 1);
        const mesh = new THREE.Mesh(geo, wireMat);
        mesh.position.set(x, y, z);
        scene.add(mesh);
        return mesh;
      });

      // ── Mouse parallax ─────────────────────────────────────────────────────
      let targetX = 0;
      let targetY = 0;
      let camX = 0;
      let camY = 0;

      const onMouseMove = (e: MouseEvent) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 5;
        targetY = -(e.clientY / window.innerHeight - 0.5) * 3.2;
      };
      window.addEventListener("mousemove", onMouseMove, { passive: true });

      // ── Resize ─────────────────────────────────────────────────────────────
      const onResize = () => {
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(el.clientWidth, el.clientHeight);
      };
      window.addEventListener("resize", onResize, { passive: true });

      // ── Animation loop ─────────────────────────────────────────────────────
      const CONNECT_DIST_SQ = 100; // 10 units^2
      let frameCount = 0;
      let animId: number;

      function tick() {
        if (disposed) return;
        animId = requestAnimationFrame(tick);
        frameCount++;

        // Move particles
        for (let i = 0; i < COUNT; i++) {
          const xi = i * 3;
          const vi = i * 2;
          ptPos[xi] += ptVel[vi];
          ptPos[xi + 1] += ptVel[vi + 1];
          // Wrap at boundaries
          if (ptPos[xi] > BX) ptPos[xi] = -BX;
          else if (ptPos[xi] < -BX) ptPos[xi] = BX;
          if (ptPos[xi + 1] > BY) ptPos[xi + 1] = -BY;
          else if (ptPos[xi + 1] < -BY) ptPos[xi + 1] = BY;
        }
        ptAttr.needsUpdate = true;

        // Rebuild connection lines every 3 frames (cheap enough)
        if (!isMobile && frameCount % 3 === 0) {
          let pairs = 0;
          outer: for (let i = 0; i < COUNT; i++) {
            for (let j = i + 1; j < COUNT; j++) {
              if (pairs >= MAX_PAIRS) break outer;
              const dx = ptPos[i * 3] - ptPos[j * 3];
              const dy = ptPos[i * 3 + 1] - ptPos[j * 3 + 1];
              if (dx * dx + dy * dy < CONNECT_DIST_SQ) {
                const b = pairs * 6;
                linePos[b] = ptPos[i * 3];
                linePos[b + 1] = ptPos[i * 3 + 1];
                linePos[b + 2] = ptPos[i * 3 + 2];
                linePos[b + 3] = ptPos[j * 3];
                linePos[b + 4] = ptPos[j * 3 + 1];
                linePos[b + 5] = ptPos[j * 3 + 2];
                pairs++;
              }
            }
          }
          lineAttr.needsUpdate = true;
          lineGeo.setDrawRange(0, pairs * 2);
        }

        // Rotate wireframes
        shapes.forEach((mesh, idx) => {
          mesh.rotation.x += 0.0016 + idx * 0.0005;
          mesh.rotation.y += 0.0022 + idx * 0.0004;
        });

        // Smooth camera parallax
        camX += (targetX - camX) * 0.028;
        camY += (targetY - camY) * 0.028;
        camera.position.x = camX;
        camera.position.y = camY;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      }
      tick();

      cleanup = () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("resize", onResize);
        renderer.dispose();
        if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
      };
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 -z-10"
      aria-hidden="true"
    />
  );
}
