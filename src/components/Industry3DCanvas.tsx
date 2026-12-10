"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export type GeometryKind =
  | "torus"
  | "sphere"
  | "box"
  | "octahedron"
  | "cone"
  | "icosahedron";

interface Industry3DCanvasProps {
  primaryHex: string;
  accentHex: string;
  geometry: GeometryKind;
  sceneIndex: number;
  lightMode?: boolean;
}

export function Industry3DCanvas({
  primaryHex,
  accentHex,
  geometry,
  sceneIndex,
  lightMode = false,
}: Industry3DCanvasProps) {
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
    camera.position.set(0, 0, 8.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    let mainGeo: THREE.BufferGeometry;
    switch (geometry) {
      case "torus":
        mainGeo = new THREE.TorusKnotGeometry(1.15, 0.32, 96, 16);
        break;
      case "sphere":
        mainGeo = new THREE.IcosahedronGeometry(1.45, 2);
        break;
      case "box":
        mainGeo = new THREE.BoxGeometry(1.9, 1.9, 1.9);
        break;
      case "octahedron":
        mainGeo = new THREE.OctahedronGeometry(1.65, 0);
        break;
      case "cone":
        mainGeo = new THREE.ConeGeometry(1.4, 2.4, 6);
        break;
      default:
        mainGeo = new THREE.IcosahedronGeometry(1.55, 1);
    }

    const solidMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(primaryHex),
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: lightMode ? 0.15 : 0.35,
      roughness: 0.25,
      metalness: 0.65,
      flatShading: true,
      transparent: true,
      opacity: lightMode ? 0.2 : 0.34,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex),
      wireframe: true,
      transparent: true,
      opacity: lightMode ? 0.26 : 0.32,
    });

    const solidMesh = new THREE.Mesh(mainGeo, solidMat);
    const wireMesh = new THREE.Mesh(mainGeo, wireMat);
    wireMesh.scale.setScalar(1.08);
    group.add(solidMesh);
    group.add(wireMesh);

    // Floating orbital ring
    const ringGeo = new THREE.TorusGeometry(2.55, 0.025, 14, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex),
      transparent: true,
      opacity: lightMode ? 0.28 : 0.35,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.34;
    group.add(ring);

    // 260 ambient 3D particles
    const count = 260;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color(accentHex),
      size: 0.068,
      transparent: true,
      opacity: lightMode ? 0.45 : 0.68,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const amb = new THREE.AmbientLight("#ffffff", 1.1);
    scene.add(amb);
    const key = new THREE.DirectionalLight(accentHex, 2.2);
    key.position.set(5, 5, 5);
    scene.add(key);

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

      // Dynamic position shift across scenes
      const targetX = idx % 2 === 0 ? 3.2 : -3.2;
      const targetY = idx === 0 ? 0.2 : idx === 3 ? -0.3 : 0.4;
      group.position.x += (targetX - group.position.x) * 0.04;
      group.position.y += (targetY - group.position.y) * 0.04;

      solidMesh.rotation.y = t * 0.26 + idx * 0.7 + mouseX * 0.35;
      solidMesh.rotation.x = t * 0.16 - mouseY * 0.25;
      wireMesh.rotation.y = -t * 0.18 + idx * 0.4;
      ring.rotation.z = t * 0.28 + idx * 0.6;

      particles.rotation.y = t * 0.03 + mouseX * 0.08;
      camera.position.x += (mouseX * 0.45 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.28 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      mainGeo.dispose();
      solidMat.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [primaryHex, accentHex, geometry, lightMode]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[2] pointer-events-none"
    />
  );
}
