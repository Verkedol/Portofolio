"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface IotWebGLCanvasProps {
  accentHex: string;
}

export function IotWebGLCanvas({ accentHex }: IotWebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const colorRef = useRef(accentHex);

  useEffect(() => {
    colorRef.current = accentHex;
  }, [accentHex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.set(0, 2.8, 8.2);
    camera.lookAt(0, -0.4, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // 3D Architectural Lidar Floor Grid
    const gridGeo = new THREE.PlaneGeometry(24, 16, 44, 30);
    const gridMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorRef.current),
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.rotation.x = -Math.PI * 0.46;
    gridMesh.position.y = -2.1;
    scene.add(gridMesh);

    // Sweeping Lidar Scanner Ring
    const scanRingGeo = new THREE.RingGeometry(1.4, 1.48, 64);
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorRef.current),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.38,
    });
    const scanRing = new THREE.Mesh(scanRingGeo, scanRingMat);
    scanRing.rotation.x = -Math.PI * 0.46;
    scanRing.position.y = -1.95;
    scene.add(scanRing);

    // Floating 3D Sensor Telemetry Particles
    const count = 340;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color(colorRef.current),
      size: 0.052,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    const posAttr = gridGeo.attributes.position;
    const baseZ = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      baseZ[i] = posAttr.getZ(i);
    }

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const targetColor = new THREE.Color(colorRef.current);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smoothly lerp WebGL colors when switching IoT system tabs
      targetColor.set(colorRef.current);
      gridMat.color.lerp(targetColor, 0.06);
      scanRingMat.color.lerp(targetColor, 0.06);
      pMat.color.lerp(targetColor, 0.06);

      // Undulating Lidar Grid
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        const z =
          Math.sin(x * 0.42 + t * 1.1) * 0.24 +
          Math.cos(y * 0.45 + t * 0.8) * 0.2;
        posAttr.setZ(i, baseZ[i] + z);
      }
      posAttr.needsUpdate = true;

      // Pulsing Lidar Radar Expansion
      const pulse = (t * 0.65) % 1;
      const ringScale = 0.6 + pulse * 5.2;
      scanRing.scale.set(ringScale, ringScale, 1);
      scanRingMat.opacity = (1 - pulse) * 0.42;

      points.rotation.y = t * 0.04 + mouseX * 0.12;
      camera.position.x += (mouseX * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (2.8 - mouseY * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, -0.4, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      gridGeo.dispose();
      gridMat.dispose();
      scanRingGeo.dispose();
      scanRingMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
    />
  );
}
