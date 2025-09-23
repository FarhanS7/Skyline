"use client";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

const LandingAnimation = ({ onComplete }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: onComplete, // hide after animation
    });

    tl.fromTo(
      containerRef.current,
      { scale: 1.1, opacity: 1 },
      { scale: 1, opacity: 1, duration: 0.5 }
    )
      .from(
        containerRef.current.querySelectorAll(".landing-text"),
        {
          y: 50,
          opacity: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.2"
      )
      .to(containerRef.current, {
        y: "-100%",
        duration: 1,
        ease: "power3.inOut",
      });
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center"
    >
      <h1 className="landing-text text-4xl md:text-6xl font-bold text-gray-900 mb-4">
        AutoZen Dev
      </h1>
      <p className="landing-text text-lg md:text-2xl text-gray-500">
        Build. Automate. Transform.
      </p>
    </div>
  );
};

export default LandingAnimation;
