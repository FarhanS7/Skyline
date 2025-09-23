// "use client";

// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useEffect, useRef } from "react";

// // Register ScrollTrigger globally
// if (
//   typeof window !== "undefined" &&
//   gsap.core &&
//   !gsap.core.globals().ScrollTrigger
// ) {
//   gsap.registerPlugin(ScrollTrigger);
// }

// export default function HeroSection() {
//   const sectionRef = useRef(null);
//   const titleRef = useRef(null);
//   const subtitleRef = useRef(null);
//   const codeRef = useRef(null);

//   // Loading animation on mount
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const tl = gsap.timeline();
//       tl.from(sectionRef.current, { opacity: 0, duration: 1 });
//       tl.from(
//         titleRef.current.children,
//         { y: 30, opacity: 0, duration: 0.8, stagger: 0.2 },
//         "-=0.5"
//       );
//       tl.from(
//         subtitleRef.current,
//         { y: 20, opacity: 0, duration: 0.6 },
//         "-=0.4"
//       );
//     }, sectionRef);

//     return () => ctx.revert(); // cleanup
//   }, []);

//   // Scroll-triggered animation
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(codeRef.current, {
//         x: -50,
//         opacity: 0,
//         duration: 1,
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top 80%",
//           toggleActions: "play none none reset", // replay on scroll-back
//         },
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={sectionRef} className="hero">
//       <h1 ref={titleRef} className="hero-title">
//         <span>Autozen Dev</span>
//         <br />
//         <span>Web Development &amp; AI Automation</span>
//       </h1>
//       <p ref={subtitleRef} className="hero-subtitle">
//         Crafting intelligent web experiences through cutting-edge AI agents.
//       </p>
//       <code ref={codeRef} className="hero-code">
//         &lt;deploy AIAgent() /&gt;
//       </code>

//       <style jsx>{`
//         .hero {
//           position: relative;
//           padding: 4rem 2rem;
//           text-align: center;
//           color: #000;
//           background: #fff;
//           min-height: 100vh;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           align-items: center;
//           will-change: transform, opacity;
//         }
//         .hero-title {
//           font-size: 2.5rem;
//           font-weight: bold;
//           line-height: 1.2;
//           margin: 0;
//           font-family: "Roboto Mono", monospace;
//         }
//         .hero-title span {
//           display: inline-block;
//           will-change: transform, opacity;
//         }
//         .hero-subtitle {
//           margin-top: 1rem;
//           font-size: 1.2rem;
//           max-width: 600px;
//           line-height: 1.5;
//           will-change: transform, opacity;
//         }
//         .hero-code {
//           margin-top: 2rem;
//           display: inline-block;
//           background: #000;
//           color: #fff;
//           padding: 0.5rem 1rem;
//           font-family: "Roboto Mono", monospace;
//           border-radius: 4px;
//           font-size: 1rem;
//           opacity: 0.9;
//           will-change: transform, opacity;
//         }
//         @media (max-width: 600px) {
//           .hero-title {
//             font-size: 2rem;
//           }
//           .hero-subtitle {
//             font-size: 1rem;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }
/*
AutozenHero.jsx
Updated per user request:
- Removed navbar and back button (hero-only).
- Black & white (grayscale) theme only.
- Replaced coke imagery with web-dev / AI-related online images.
- Fixed overlap: heading and bar are separated so they don't overlap.
- Uses GSAP 3 for animations (same timings). Install: npm install gsap
- Tailwind classes used; if you don't have Tailwind, let me know and I can provide a plain CSS version.
*/

// import { gsap } from "gsap";
// import { useEffect, useRef } from "react";
// import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

// export default function AutozenHero() {
//   const rootRef = useRef(null);
//   const mainImageRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".az-heading", {
//         opacity: 0,
//         y: 10,
//         duration: 1,
//         ease: "expo.inOut",
//       });

//       gsap.to(".az-bar", { width: "100%", duration: 2.5, ease: "expo.inOut" });
//       gsap.from(".az-bar-text", {
//         opacity: 0,
//         y: 40,
//         duration: 1,
//         delay: 2.2,
//         ease: "expo.inOut",
//       });

//       gsap.from(".az-main-image", {
//         opacity: 0,
//         x: -400,
//         duration: 2,
//         delay: 2,
//         ease: "expo.inOut",
//       });
//       gsap.from(".az-sub", {
//         opacity: 0,
//         y: -20,
//         duration: 1.5,
//         delay: 3.5,
//         ease: "expo.inOut",
//       });
//       gsap.from(".az-social i", {
//         opacity: 0,
//         y: 10,
//         duration: 1,
//         delay: 4,
//         stagger: 0.2,
//         ease: "expo.inOut",
//       });
//       gsap.from(".az-thumbs img", {
//         opacity: 0,
//         y: 40,
//         duration: 0.5,
//         delay: 5,
//         stagger: 0.3,
//         ease: "expo.inOut",
//       });
//     }, rootRef);

//     return () => ctx.revert();
//   }, []);

//   function setThumb(src) {
//     if (!mainImageRef.current) return;
//     gsap.to(mainImageRef.current, {
//       opacity: 0,
//       duration: 0.25,
//       onComplete: () => setMainSrc(src),
//     });
//     gsap.to(mainImageRef.current, { opacity: 1, duration: 0.4, delay: 0.3 });
//   }

//   return (
//     <header
//       ref={rootRef}
//       className="relative w-full h-screen overflow-hidden bg-white text-black font-sans"
//     >
//       {/* Hero container - centered */}
//       <div className="h-full w-full flex flex-col items-center justify-center relative">
//         <h1 className="az-heading text-6xl md:text-7xl lg:text-8xl font-extrabold text-black uppercase">
//           Autozen Dev
//         </h1>

//         {/* Space between heading and bar to avoid overlap */}
//         <div style={{ height: "1.25rem" }} />

//         {/* Black bar with large label (monochrome) */}
//         <div
//           className="az-bar bg-black w-0 h-22 md:h-24 relative flex items-center justify-center"
//           style={{ height: "5.5rem" }}
//         >
//           <p
//             className="az-bar-text absolute -top-1 md:-top-2 text-6xl md:text-7xl lg:text-8xl font-heading text-white"
//             style={{ fontFamily: "Josefin Sans, sans-serif" }}
//           >
//             Autozen
//           </p>
//         </div>

//         <p className="az-sub mt-6 text-sm font-medium text-gray-700">
//           Web development · AI agents · Automation
//         </p>
//       </div>

//       {/* Social icons on the left (vertical) - monochrome */}
//       <div className="az-social absolute bottom-0 left-0 p-8 flex flex-col gap-6 text-black">
//         <i>
//           <FaFacebookF />
//         </i>
//         <i>
//           <FaInstagram />
//         </i>
//         <i>
//           <FaTwitter />
//         </i>
//         <i>
//           <FaYoutube />
//         </i>
//       </div>
//     </header>
//   );
// }

// components/AutozenHero.jsx
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import LogoLoop from "../LogoLoop";

export default function AutozenHero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".az-heading", {
        opacity: 0,
        y: 10,
        duration: 1,
        ease: "expo.inOut",
      });

      gsap.to(".az-bar", { width: "100%", duration: 2.5, ease: "expo.inOut" });
      gsap.from(".az-bar-text", {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 2.2,
        ease: "expo.inOut",
      });

      // subtext
      gsap.from(".az-sub", {
        opacity: 0,
        y: -20,
        duration: 1.5,
        delay: 3.5,
        ease: "expo.inOut",
      });

      // social icons
      gsap.from(".az-social i", {
        opacity: 0,
        y: 10,
        duration: 1,
        delay: 4,
        stagger: 0.2,
        ease: "expo.inOut",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const techLogos = [
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
    {
      node: <SiTypescript />,
      title: "TypeScript",
      href: "https://www.typescriptlang.org",
    },
    {
      node: <SiTailwindcss />,
      title: "Tailwind CSS",
      href: "https://tailwindcss.com",
    },
  ];

  return (
    <header
      ref={rootRef}
      className="relative w-full h-screen overflow-hidden bg-white text-black font-sans"
    >
      {/* Hero container - centered */}
      <div className="h-full w-full flex flex-col items-center justify-center relative">
        <h1 className="az-heading text-6xl md:text-7xl lg:text-8xl font-extrabold text-black uppercase">
          Autozen Dev
        </h1>

        {/* Space between heading and bar to avoid overlap */}
        <div style={{ height: "1.25rem" }} />

        {/* Black bar with large label (monochrome) */}
        <div
          className="az-bar bg-black w-0 h-22 md:h-24 relative flex items-center justify-center"
          style={{ height: "5.5rem" }}
        >
          <p
            className="az-bar-text absolute -top-1 md:-top-2 text-6xl md:text-7xl lg:text-8xl font-heading text-white"
            style={{ fontFamily: "Josefin Sans, sans-serif" }}
          >
            Autozen
          </p>
        </div>

        <p className="az-sub mt-6 text-sm font-medium text-gray-700">
          Web development · AI agents · Automation
        </p>

        {/* Logo loop — integrated here (black & white theme) */}
        <div className="mt-8 w-11/12 max-w-4xl">
          <LogoLoop
            logos={techLogos}
            speed={120}
            direction="left"
            logoHeight={40}
            gap={40}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Technology partners"
          />
        </div>
      </div>

      {/* Social icons on the left (vertical) - monochrome */}
      <div className="az-social absolute bottom-0 left-0 p-8 flex flex-col gap-6 text-black">
        <i>
          <FaFacebookF />
        </i>
        <i>
          <FaInstagram />
        </i>
        <i>
          <FaTwitter />
        </i>
        <i>
          <FaYoutube />
        </i>
      </div>
    </header>
  );
}
