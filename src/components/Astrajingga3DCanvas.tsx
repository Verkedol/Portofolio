"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface Astrajingga3DCanvasProps {
  sceneIndex: number;
}

export function Astrajingga3DCanvas({ sceneIndex }: Astrajingga3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneIdxRef = useRef(sceneIndex);

  useEffect(() => {
    sceneIdxRef.current = sceneIndex;
  }, [sceneIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 80);
    camera.position.set(0, 0.4, 8.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // 3D Low-Poly Emerald Mountain Peaks Cluster (Floating Wireframe + Faceted Glass)
    const mountainGroup = new THREE.Group();
    scene.add(mountainGroup);

    const peakMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#15803d"),
      emissive: new THREE.Color("#064e3b"),
      emissiveIntensity: 0.35,
      roughness: 0.45,
      metalness: 0.2,
      flatShading: true,
      transparent: true,
      opacity: 0.32,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#facc15"),
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const peak1Geo = new THREE.ConeGeometry(1.5, 2.5, 5);
    const peak1 = new THREE.Mesh(peak1Geo, peakMat);
    peak1.position.set(-4.6, -1.8, -2.2);
    mountainGroup.add(peak1);

    const peak1Wire = new THREE.Mesh(peak1Geo, wireMat);
    peak1Wire.position.copy(peak1.position);
    peak1Wire.scale.setScalar(1.03);
    mountainGroup.add(peak1Wire);

    const peak2Geo = new THREE.ConeGeometry(1.9, 3.1, 6);
    const peak2 = new THREE.Mesh(peak2Geo, peakMat);
    peak2.position.set(4.8, -1.6, -2.8);
    mountainGroup.add(peak2);

    const peak2Wire = new THREE.Mesh(peak2Geo, wireMat);
    peak2Wire.position.copy(peak2.position);
    peak2Wire.scale.setScalar(1.03);
    mountainGroup.add(peak2Wire);

    // 3D Golden Sunburst Torus Ring Floating Upper Right
    const sunRingGeo = new THREE.TorusGeometry(1.35, 0.032, 16, 96);
    const sunRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#facc15"),
      transparent: true,
      opacity: 0.38,
    });
    const sunRing = new THREE.Mesh(sunRingGeo, sunRingMat);
    sunRing.position.set(3.8, 2.2, -1.8);
    scene.add(sunRing);

    // 3D Floating Sunlit Golden-Emerald Nature Spores / Fireflies
    const count = 240;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color("#fde047"),
      size: 0.075,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const amb = new THREE.AmbientLight("#ffffff", 1.1);
    scene.add(amb);
    const dir = new THREE.DirectionalLight("#fef08a", 1.8);
    dir.position.set(5, 6, 4);
    scene.add(dir);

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

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const idx = sceneIdxRef.current;

      // Dynamic 3D morph of mountains & sun ring per scene!
      const targetRotY = idx * 0.42 + mouseX * 0.25;
      mountainGroup.rotation.y += (targetRotY - mountainGroup.rotation.y) * 0.05;
      mountainGroup.position.y +=
        ((idx === 0 ? -0.4 : 0.1) - mountainGroup.position.y) * 0.05;

      sunRing.rotation.x = t * 0.35 + idx * 0.5;
      sunRing.rotation.y = t * 0.25;
      const targetSunX = idx % 2 === 0 ? 3.9 : -3.9;
      sunRing.position.x += (targetSunX - sunRing.position.x) * 0.04;

      particles.rotation.y = t * 0.03 + idx * 0.18;
      particles.position.y = Math.sin(t * 0.4) * 0.22;

      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (0.4 - mouseY * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      peak1Geo.dispose();
      peak2Geo.dispose();
      peakMat.dispose();
      wireMat.dispose();
      sunRingGeo.dispose();
      sunRingMat.dispose();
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
      className="fixed inset-0 z-[5] pointer-events-none"
    />
  );
}
