"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroWebGLCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 7.2;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for central 3D Crystalline Neural Prism & Orbital Rings
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Faceted Obsidian Glass Core
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0b192e"),
      emissive: new THREE.Color("#0c2442"),
      emissiveIntensity: 0.55,
      roughness: 0.18,
      metalness: 0.72,
      transparent: true,
      opacity: 0.72,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Glowing Ice-Blue Neural Wireframe Shell
    const wireGeo = new THREE.IcosahedronGeometry(1.78, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#7dd3fc"),
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // Dual Tilted Orbital Precision Rings
    const ringGeo1 = new THREE.TorusGeometry(2.55, 0.014, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#bae6fd"),
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.2, 0.01, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#38bdf8"),
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = -Math.PI * 0.22;
    coreGroup.add(ring2);

    // 600 Volumetric Drifting Ice-Blue / Moonlight 3D Particles
    const particleCount = 600;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color("#bae6fd"),
      size: 0.042,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Cinematic Moonlight & Ice-Cyan Key Lights
    const ambient = new THREE.AmbientLight("#93c5fd", 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#e0f2fe", 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#38bdf8", 3.5, 18);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Smooth Mouse + Scroll Tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollFactor = 0;

    const onPointerMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / (window.innerHeight * 1.4), 1.5);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      // Dynamic 3D rotation + scroll-driven camera push-in
      coreMesh.rotation.y = t * 0.22 + currentMouse.x * 0.45 + scrollFactor * 1.4;
      coreMesh.rotation.x = t * 0.14 - currentMouse.y * 0.35 + scrollFactor * 0.6;

      wireMesh.rotation.y = -t * 0.16 + currentMouse.x * 0.3;
      wireMesh.rotation.z = t * 0.08;

      ring1.rotation.z = t * 0.24 + scrollFactor * 1.2;
      ring2.rotation.z = -t * 0.18 - scrollFactor * 0.9;

      // Scroll-driven depth zoom & subtle scale lift
      const scale = 1 + scrollFactor * 0.38;
      coreGroup.scale.set(scale, scale, scale);
      coreGroup.position.y = scrollFactor * 0.9;
      camera.position.z = 7.2 - scrollFactor * 1.9;
      camera.position.x = currentMouse.x * 0.45;
      camera.position.y = -currentMouse.y * 0.28;
      camera.lookAt(0, 0, 0);

      particles.rotation.y = t * 0.025 + currentMouse.x * 0.08;
      particles.rotation.x = scrollFactor * 0.22;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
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
      className="absolute inset-0 z-[2] pointer-events-none opacity-85"
    />
  );
}
