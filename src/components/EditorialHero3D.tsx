"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const EditorialHero3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();

    const geometry = new THREE.BoxGeometry(6, 8, 0.2, 4, 4, 1);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x4b3621,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });

    const cube1 = new THREE.Mesh(geometry, wireframeMaterial);
    cube1.position.set(-7, 1.5, -2);
    group.add(cube1);

    const cube2 = new THREE.Mesh(geometry, wireframeMaterial);
    cube2.scale.set(0.8, 1.15, 0.8);
    cube2.position.set(7.5, -1, -3);
    group.add(cube2);

    const accentGeo = new THREE.PlaneGeometry(2.2, 2.2);
    const accentMat = new THREE.MeshBasicMaterial({
      color: 0x4c9a2a,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
    });
    const accentPlane = new THREE.Mesh(accentGeo, accentMat);
    accentPlane.position.set(4.5, 4.2, -2);
    group.add(accentPlane);

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x4b3621,
      transparent: true,
      opacity: 0.28,
    });
    const points = [
      new THREE.Vector3(-14, -6.5, -3),
      new THREE.Vector3(14, -6.5, -3),
    ];
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(lineGeo, lineMat);
    group.add(line);

    scene.add(group);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    };

    window.addEventListener("resize", handleResize);

    let animationFrameId: number;
    const startTime = performance.now();

    const animate = (now: number) => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = (now - startTime) / 1000;

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      group.rotation.y = targetX * 0.15 + elapsedTime * 0.04;
      group.rotation.x = targetY * 0.15 + Math.sin(elapsedTime * 0.25) * 0.05;

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      wireframeMaterial.dispose();
      accentGeo.dispose();
      accentMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    />
  );
};
