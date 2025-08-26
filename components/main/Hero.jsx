// "use client";
// import { ArrowRight, Code, Globe, Play, Zap } from "lucide-react";
// import { useEffect, useRef, useState } from "react";
// import * as THREE from "three";

// const HeroSection = () => {
//   const canvasRef = useRef(null);
//   const sceneRef = useRef(null);
//   const rendererRef = useRef(null);
//   const cameraRef = useRef(null);
//   const particlesRef = useRef(null);
//   const mouseRef = useRef({ x: 0, y: 0 });
//   const [isLoaded, setIsLoaded] = useState(false);

//   useEffect(() => {
//     if (!canvasRef.current) return;

//     // Scene setup
//     const scene = new THREE.Scene();
//     const camera = new THREE.PerspectiveCamera(
//       75,
//       window.innerWidth / window.innerHeight,
//       0.1,
//       1000
//     );
//     const renderer = new THREE.WebGLRenderer({
//       canvas: canvasRef.current,
//       antialias: true,
//       alpha: true,
//     });

//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//     renderer.setClearColor(0x000000, 0);

//     // Store refs
//     sceneRef.current = scene;
//     rendererRef.current = renderer;
//     cameraRef.current = camera;

//     // Create floating geometric shapes
//     const geometries = [
//       new THREE.BoxGeometry(1, 1, 1),
//       new THREE.SphereGeometry(0.5, 32, 32),
//       new THREE.ConeGeometry(0.5, 1, 32),
//       new THREE.OctahedronGeometry(0.6),
//     ];

//     const materials = [
//       new THREE.MeshBasicMaterial({
//         color: 0xffffff,
//         wireframe: true,
//         transparent: true,
//         opacity: 0.3,
//       }),
//       new THREE.MeshBasicMaterial({
//         color: 0x666666,
//         wireframe: true,
//         transparent: true,
//         opacity: 0.2,
//       }),
//     ];

//     const shapes = [];
//     for (let i = 0; i < 15; i++) {
//       const geometry =
//         geometries[Math.floor(Math.random() * geometries.length)];
//       const material = materials[Math.floor(Math.random() * materials.length)];
//       const mesh = new THREE.Mesh(geometry, material);

//       // Random positioning
//       mesh.position.x = (Math.random() - 0.5) * 20;
//       mesh.position.y = (Math.random() - 0.5) * 20;
//       mesh.position.z = (Math.random() - 0.5) * 20;

//       // Random rotation
//       mesh.rotation.x = Math.random() * Math.PI;
//       mesh.rotation.y = Math.random() * Math.PI;

//       // Store initial position for animation
//       mesh.userData = {
//         initialX: mesh.position.x,
//         initialY: mesh.position.y,
//         initialZ: mesh.position.z,
//         rotationSpeed: (Math.random() - 0.5) * 0.02,
//         floatSpeed: Math.random() * 0.01 + 0.005,
//         amplitude: Math.random() * 2 + 1,
//       };

//       shapes.push(mesh);
//       scene.add(mesh);
//     }

//     // Create particle system
//     const particleCount = 100;
//     const particleGeometry = new THREE.BufferGeometry();
//     const particlePositions = new Float32Array(particleCount * 3);

//     for (let i = 0; i < particleCount; i++) {
//       particlePositions[i * 3] = (Math.random() - 0.5) * 50;
//       particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
//       particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 50;
//     }

//     particleGeometry.setAttribute(
//       "position",
//       new THREE.BufferAttribute(particlePositions, 3)
//     );

//     const particleMaterial = new THREE.PointsMaterial({
//       color: 0xffffff,
//       size: 2,
//       transparent: true,
//       opacity: 0.6,
//       blending: THREE.AdditiveBlending,
//     });

//     const particles = new THREE.Points(particleGeometry, particleMaterial);
//     scene.add(particles);
//     particlesRef.current = particles;

//     // Position camera
//     camera.position.z = 15;

//     // Mouse movement handler
//     const handleMouseMove = (event) => {
//       mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
//       mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
//     };

//     window.addEventListener("mousemove", handleMouseMove);

//     // Animation loop
//     const animate = () => {
//       requestAnimationFrame(animate);

//       const time = Date.now() * 0.001;

//       // Animate shapes
//       shapes.forEach((shape, index) => {
//         // Floating animation
//         shape.position.y =
//           shape.userData.initialY +
//           Math.sin(time * shape.userData.floatSpeed + index) *
//             shape.userData.amplitude;

//         // Rotation
//         shape.rotation.x += shape.userData.rotationSpeed;
//         shape.rotation.y += shape.userData.rotationSpeed * 0.5;

//         // Mouse interaction
//         const mouseInfluence = 0.1;
//         shape.position.x =
//           shape.userData.initialX +
//           mouseRef.current.x * mouseInfluence * ((index % 3) + 1);
//         shape.position.z =
//           shape.userData.initialZ +
//           mouseRef.current.y * mouseInfluence * ((index % 2) + 1);
//       });

//       // Animate particles
//       if (particlesRef.current) {
//         particlesRef.current.rotation.x += 0.001;
//         particlesRef.current.rotation.y += 0.002;

//         // Mouse interaction for particles
//         const positions =
//           particlesRef.current.geometry.attributes.position.array;
//         for (let i = 0; i < positions.length; i += 3) {
//           positions[i] += Math.sin(time + i) * 0.01;
//           positions[i + 1] += Math.cos(time + i) * 0.01;
//         }
//         particlesRef.current.geometry.attributes.position.needsUpdate = true;
//       }

//       // Camera movement with mouse
//       camera.position.x = mouseRef.current.x * 2;
//       camera.position.y = mouseRef.current.y * 2;
//       camera.lookAt(0, 0, 0);

//       renderer.render(scene, camera);
//     };

//     animate();
//     setIsLoaded(true);

//     // Handle window resize
//     const handleResize = () => {
//       if (!camera || !renderer) return;
//       camera.aspect = window.innerWidth / window.innerHeight;
//       camera.updateProjectionMatrix();
//       renderer.setSize(window.innerWidth, window.innerHeight);
//     };

//     window.addEventListener("resize", handleResize);

//     // Cleanup
//     return () => {
//       window.removeEventListener("mousemove", handleMouseMove);
//       window.removeEventListener("resize", handleResize);

//       if (renderer) {
//         renderer.dispose();
//       }

//       // Clean up geometries and materials
//       shapes.forEach((shape) => {
//         if (shape.geometry) shape.geometry.dispose();
//         if (shape.material) shape.material.dispose();
//       });
//     };
//   }, []);

//   return (
//     <section className="relative min-h-screen bg-white overflow-hidden">
//       {/* Three.js Canvas */}
//       <div className="absolute inset-0 w-full h-full">
//         <canvas
//           ref={canvasRef}
//           className={`w-full h-full transition-opacity duration-1000 ${
//             isLoaded ? "opacity-100" : "opacity-0"
//           }`}
//           style={{ background: "transparent" }}
//         />
//       </div>

//       {/* Content Grid */}
//       <div className="relative z-10 min-h-screen grid lg:grid-cols-2 items-center">
//         {/* Left Content */}
//         <div className="px-6 lg:px-12 xl:px-16 py-20 lg:py-0">
//           <div className="max-w-xl">
//             {/* Badge */}
//             <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 mb-8 animate-pulse">
//               <Zap className="w-4 h-4" />
//               <span>Premium Development Agency</span>
//             </div>

//             {/* Main Heading */}
//             <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 leading-tight">
//               <span className="block">Build</span>
//               <span className="block bg-gradient-to-r from-gray-900 via-gray-600 to-gray-800 bg-clip-text text-transparent">
//                 Beyond
//               </span>
//               <span className="block">Limits</span>
//             </h1>

//             {/* Description */}
//             <p className="text-xl text-gray-600 mb-8 leading-relaxed">
//               We craft exceptional digital experiences using cutting-edge
//               technology. From web applications to complex systems, we bring
//               your vision to life with precision and innovation.
//             </p>

//             {/* Stats */}
//             <div className="grid grid-cols-3 gap-6 mb-10">
//               <div className="text-center lg:text-left">
//                 <div className="text-2xl font-bold text-gray-900">150+</div>
//                 <div className="text-sm text-gray-600">Projects</div>
//               </div>
//               <div className="text-center lg:text-left">
//                 <div className="text-2xl font-bold text-gray-900">99%</div>
//                 <div className="text-sm text-gray-600">Success Rate</div>
//               </div>
//               <div className="text-center lg:text-left">
//                 <div className="text-2xl font-bold text-gray-900">24/7</div>
//                 <div className="text-sm text-gray-600">Support</div>
//               </div>
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4">
//               <button className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-900 transition-all duration-300 hover:scale-105 hover:shadow-lg">
//                 <span>Start Your Project</span>
//                 <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
//               </button>

//               <button className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-gray-200 text-gray-900 font-semibold rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300">
//                 <Play className="w-5 h-5" />
//                 <span>Watch Demo</span>
//               </button>
//             </div>

//             {/* Tech Stack Icons */}
//             <div className="flex items-center gap-6 mt-12 pt-8 border-t border-gray-200">
//               <span className="text-sm text-gray-500 font-medium">
//                 Powered by:
//               </span>
//               <div className="flex items-center gap-4">
//                 <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
//                   <Code className="w-4 h-4 text-gray-600" />
//                 </div>
//                 <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
//                   <Globe className="w-4 h-4 text-gray-600" />
//                 </div>
//                 <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
//                   <Zap className="w-4 h-4 text-gray-600" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right side - Three.js Animation Area */}
//         <div className="relative lg:h-screen flex items-center justify-center">
//           {/* Overlay elements for depth */}
//           <div className="absolute inset-0 pointer-events-none">
//             <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-gray-400 rounded-full animate-pulse opacity-60" />
//             <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-gray-500 rounded-full animate-pulse delay-700 opacity-40" />
//             <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-gray-300 rounded-full animate-pulse delay-300 opacity-30" />
//           </div>

//           {/* Loading indicator */}
//           {!isLoaded && (
//             <div className="absolute inset-0 flex items-center justify-center">
//               <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Gradient Overlays for depth */}
//       <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent pointer-events-none z-20" />
//       <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-20" />
//     </section>
//   );
// };

// export default HeroSection;
"use client";

import gsap from "gsap";
import { ArrowRight, Code, Globe, Play, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const HeroSection = () => {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const particlesRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: 0.2,
        defaults: { ease: "power3.out" },
      });

      tl.from(".badge", { y: -20, opacity: 0, duration: 0.6 })
        .from(".hero-title span", {
          y: 40,
          opacity: 0,
          stagger: 0.15,
          duration: 1,
        })
        .from(".hero-desc", { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(
          ".hero-stats div",
          {
            opacity: 0,
            scale: 0.8,
            stagger: 0.2,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          ".hero-buttons button",
          {
            y: 20,
            opacity: 0,
            stagger: 0.2,
            duration: 0.6,
          },
          "-=0.5"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Three.js background animation
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;

    const geometries = [
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.SphereGeometry(0.5, 32, 32),
      new THREE.ConeGeometry(0.5, 1, 32),
      new THREE.OctahedronGeometry(0.6),
    ];

    const materials = [
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.3,
      }),
      new THREE.MeshBasicMaterial({
        color: 0x666666,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      }),
    ];

    const shapes = [];
    for (let i = 0; i < 15; i++) {
      const geometry =
        geometries[Math.floor(Math.random() * geometries.length)];
      const material = materials[Math.floor(Math.random() * materials.length)];
      const mesh = new THREE.Mesh(geometry, material);

      mesh.position.x = (Math.random() - 0.5) * 20;
      mesh.position.y = (Math.random() - 0.5) * 20;
      mesh.position.z = (Math.random() - 0.5) * 20;

      mesh.rotation.x = Math.random() * Math.PI;
      mesh.rotation.y = Math.random() * Math.PI;

      mesh.userData = {
        initialX: mesh.position.x,
        initialY: mesh.position.y,
        initialZ: mesh.position.z,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        floatSpeed: Math.random() * 0.01 + 0.005,
        amplitude: Math.random() * 2 + 1,
      };

      shapes.push(mesh);
      scene.add(mesh);
    }

    const particleCount = 100;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 50;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 2,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    camera.position.z = 15;

    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      const time = Date.now() * 0.001;

      shapes.forEach((shape, index) => {
        shape.position.y =
          shape.userData.initialY +
          Math.sin(time * shape.userData.floatSpeed + index) *
            shape.userData.amplitude;

        shape.rotation.x += shape.userData.rotationSpeed;
        shape.rotation.y += shape.userData.rotationSpeed * 0.5;

        const mouseInfluence = 0.1;
        shape.position.x =
          shape.userData.initialX +
          mouseRef.current.x * mouseInfluence * ((index % 3) + 1);
        shape.position.z =
          shape.userData.initialZ +
          mouseRef.current.y * mouseInfluence * ((index % 2) + 1);
      });

      if (particlesRef.current) {
        particlesRef.current.rotation.x += 0.001;
        particlesRef.current.rotation.y += 0.002;

        const positions =
          particlesRef.current.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
          positions[i] += Math.sin(time + i) * 0.01;
          positions[i + 1] += Math.cos(time + i) * 0.01;
        }
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
      }

      camera.position.x = mouseRef.current.x * 2;
      camera.position.y = mouseRef.current.y * 2;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();
    setIsLoaded(true);

    const handleResize = () => {
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (renderer) renderer.dispose();
      shapes.forEach((shape) => {
        shape.geometry?.dispose();
        shape.material?.dispose();
      });
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen bg-white overflow-hidden"
    >
      {/* Three.js Canvas */}
      <div className="absolute inset-0 w-full h-full">
        <canvas
          ref={canvasRef}
          className={`w-full h-full transition-opacity duration-1000 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ background: "transparent" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen grid lg:grid-cols-2 items-center">
        <div className="px-6 lg:px-12 xl:px-16 py-20 lg:py-0">
          <div className="max-w-xl">
            {/* Badge */}
            <div className="badge inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 mb-8 animate-pulse">
              <Zap className="w-4 h-4" />
              <span>Premium Development Agency</span>
            </div>

            {/* Heading */}
            <h1 className="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="block">Build</span>
              <span className="block bg-gradient-to-r from-gray-900 via-gray-600 to-gray-800 bg-clip-text text-transparent">
                Beyond
              </span>
              <span className="block">Limits</span>
            </h1>

            {/* Description */}
            <p className="hero-desc text-xl text-gray-600 mb-8 leading-relaxed">
              We craft exceptional digital experiences using cutting-edge
              technology. From web applications to complex systems, we bring
              your vision to life with precision and innovation.
            </p>

            {/* Stats */}
            <div className="hero-stats grid grid-cols-3 gap-6 mb-10">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-gray-900">150+</div>
                <div className="text-sm text-gray-600">Projects</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-gray-900">99%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>

            {/* Buttons */}
            <div className="hero-buttons flex flex-col sm:flex-row gap-4">
              <button className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-900 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-gray-200 text-gray-900 font-semibold rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300">
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Tech Icons */}
            <div className="flex items-center gap-6 mt-12 pt-8 border-t border-gray-200">
              <span className="text-sm text-gray-500 font-medium">
                Powered by:
              </span>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Code className="w-4 h-4 text-gray-600" />
                </div>
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-4 h-4 text-gray-600" />
                </div>
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side: Depth elements */}
        <div className="relative lg:h-screen flex items-center justify-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-gray-400 rounded-full animate-pulse opacity-60" />
            <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-gray-500 rounded-full animate-pulse delay-700 opacity-40" />
            <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-gray-300 rounded-full animate-pulse delay-300 opacity-30" />
          </div>

          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
            </div>
          )}
        </div>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent pointer-events-none z-20" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-20" />
    </section>
  );
};

export default HeroSection;
