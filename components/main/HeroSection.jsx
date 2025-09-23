// "use client";
// import { HeroParallax } from "../ui/hero-parallax";
// export const products = [
//   {
//     title: "Moonbeam",
//     link: "https://gomoonbeam.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/moonbeam.png",
//   },
//   {
//     title: "Cursor",
//     link: "https://cursor.so",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/cursor.png",
//   },
//   {
//     title: "Rogue",
//     link: "https://userogue.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/rogue.png",
//   },

//   {
//     title: "Editorially",
//     link: "https://editorially.org",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/editorially.png",
//   },
//   {
//     title: "Editrix AI",
//     link: "https://editrix.ai",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/editrix.png",
//   },
//   {
//     title: "Pixel Perfect",
//     link: "https://app.pixelperfect.quest",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/pixelperfect.png",
//   },

//   {
//     title: "Algochurn",
//     link: "https://algochurn.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/algochurn.png",
//   },
//   {
//     title: "Aceternity UI",
//     link: "https://ui.aceternity.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/aceternityui.png",
//   },
//   {
//     title: "Tailwind Master Kit",
//     link: "https://tailwindmasterkit.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/tailwindmasterkit.png",
//   },
//   {
//     title: "SmartBridge",
//     link: "https://smartbridgetech.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/smartbridge.png",
//   },
//   {
//     title: "Renderwork Studio",
//     link: "https://renderwork.studio",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/renderwork.png",
//   },

//   {
//     title: "Creme Digital",
//     link: "https://cremedigital.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/cremedigital.png",
//   },
//   {
//     title: "Golden Bells Academy",
//     link: "https://goldenbellsacademy.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/goldenbellsacademy.png",
//   },
//   {
//     title: "Invoker Labs",
//     link: "https://invoker.lol",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/invoker.png",
//   },
//   {
//     title: "E Free Invoice",
//     link: "https://efreeinvoice.com",
//     thumbnail:
//       "https://aceternity.com/images/products/thumbnails/new/efreeinvoice.png",
//   },
// ];

// export function HeroParallaxDemo() {
//   return <HeroParallax products={products} />;
// }
"use client";
import { gsap } from "gsap";
import { SplitText } from "gsap-trial/SplitText";
import { useEffect, useRef } from "react";
import "./HeroSection.css";

const HeroSection = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    // Register the SplitText plugin
    gsap.registerPlugin(SplitText);

    // Ensure elements are mounted before animating
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const button = buttonRef.current;

    if (title && subtitle && button) {
      // Create the SplitText instance for the title
      const mySplitText = new SplitText(title, { type: "chars" });
      const chars = mySplitText.chars;

      // Set initial states
      gsap.set(chars, { y: 80, opacity: 0 });
      gsap.set(subtitle, { y: 20, opacity: 0 });
      gsap.set(button, { scale: 0, opacity: 0 });

      // Create the animation timeline
      const tl = gsap.timeline();

      tl.to(chars, {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 1,
        ease: "power4.out",
      })
        .to(
          subtitle,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.8"
        ) // Overlap animations slightly for a smoother sequence
        .to(
          button,
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
          },
          "-=0.6"
        );

      // Cleanup function to revert SplitText on component unmount
      return () => {
        if (mySplitText) {
          mySplitText.revert();
        }
      };
    }
  }, []); // Empty dependency array ensures this runs once after mount

  return (
    <section className="hero-section-unique">
      <div className="hero-content-unique">
        <h1 ref={titleRef} className="hero-title-unique">
          Autozen Dev
        </h1>
        <p ref={subtitleRef} className="hero-subtitle-unique">
          Web Development & AI Automation Specialists
        </p>
        <button ref={buttonRef} className="hero-button-unique">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
