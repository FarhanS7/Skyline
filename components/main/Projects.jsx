"use client";
import { Expo, TweenMax } from "gsap";
import { useEffect, useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import "./Projects.css";

const Projects = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const images = containerRef.current.querySelectorAll("img");

    const handleAnimation = () => {
      TweenMax.to("#img-1", 2, {
        x: 300,
        y: 120,
        rotation: 15,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-2", 2, {
        x: 300,
        y: -180,
        rotation: -15,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-3", 2, {
        x: -300,
        y: 100,
        rotation: -20,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-4", 2, {
        x: -500,
        y: -200,
        rotation: -15,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-5", 2, {
        x: 40,
        y: -200,
        rotation: -15,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-6", 2, {
        x: -250,
        y: -200,
        rotation: 20,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-7", 2, {
        x: 600,
        y: 100,
        rotation: -10,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-8", 2, {
        x: 550,
        y: -200,
        rotation: 10,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-9", 2, {
        x: -550,
        y: 20,
        rotation: 10,
        ease: Expo.easeInOut,
      });
      TweenMax.to("#img-10", 2, {
        x: 10,
        y: 100,
        rotation: 10,
        ease: Expo.easeInOut,
      });

      images.forEach((image) => {
        image.addEventListener("mouseenter", () => {
          image.style.scale = 1.02;
        });
        image.addEventListener("mouseleave", () => {
          image.style.scale = 1;
        });
      });
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            handleAnimation();
            obs.unobserve(entry.target); // Run animation only once
          }
        });
      },
      { threshold: 0.3 } // Trigger when 30% visible
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="projects-container bg-white min-h-screen relative"
      ref={containerRef}
    >
      <a href="/" className="back">
        <FaArrowLeft />
      </a>

      <h1 className="projects-title">Here are some of my favourite projects</h1>

      <div className="container">
        <div className="card-container">
          <img id="img-1" src="img/Batman v Superman.jpg" alt="" />
          <img
            id="img-2"
            src="img/Catwoman Anne Hathaway - vintage.png"
            alt=""
          />
          <img id="img-3" src="img/Deadpool Free Guy edit.png" alt="" />
          <img id="img-4" src="img/Dream.png" alt="" />
          <img id="img-5" src="img/Mando Maxwell Edit.png" alt="" />
          <img id="img-6" src="img/Gamora Thanos.jpg" alt="" />
          <img
            id="img-7"
            src="img/Superman x Homelander x Brightburn - final.png"
            alt=""
          />
          <img id="img-8" src="img/The Batman - Double Exposure.png" alt="" />
          <img id="img-9" src="img/Thor Light Streak - Final.png" alt="" />
          <img
            id="img-10"
            src="img/You Look Lonely, I can fix that.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
