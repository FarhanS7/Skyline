"use client";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import {
  ArrowRight,
  Bot,
  Code2,
  Globe,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useRef } from "react";
const HeroSection = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    // GSAP Animations
    const tl = gsap.timeline();

    tl.from(".hero-badge", {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: "power3.out",
    })
      .from(
        ".hero-title",
        {
          duration: 1.2,
          y: 50,
          opacity: 0,
          ease: "power3.out",
        },
        "-=0.5"
      )
      .from(
        ".hero-subtitle",
        {
          duration: 1,
          y: 30,
          opacity: 0,
          ease: "power2.out",
        },
        "-=0.8"
      )
      .from(
        ".hero-stats",
        {
          duration: 0.8,
          y: 20,
          opacity: 0,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.6"
      )
      .from(
        ".service-split",
        {
          duration: 1.2,
          y: 60,
          opacity: 0,
          ease: "power3.out",
        },
        "-=0.4"
      )
      .from(
        ".service-btn",
        {
          duration: 0.8,
          scale: 0.9,
          opacity: 0,
          stagger: 0.2,
          ease: "back.out(1.4)",
        },
        "-=0.6"
      );

    // Hover animations for service areas
    const webDevArea = document.querySelector(".web-dev-area");
    const aiArea = document.querySelector(".ai-area");

    const addHoverEffect = (element, color) => {
      element.addEventListener("mouseenter", () => {
        gsap.to(element, {
          duration: 0.4,
          y: -5,
          boxShadow: `0 20px 40px -12px ${color}`,
          ease: "power2.out",
        });
      });

      element.addEventListener("mouseleave", () => {
        gsap.to(element, {
          duration: 0.4,
          y: 0,
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
          ease: "power2.out",
        });
      });
    };

    if (webDevArea) addHoverEffect(webDevArea, "rgba(59, 130, 246, 0.3)");
    if (aiArea) addHoverEffect(aiArea, "rgba(147, 51, 234, 0.3)");
  }, []);

  return (
    <section
      ref={heroRef}
      className="min-h-screen bg-white relative overflow-hidden"
    >
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/30"></div>

      {/* Clean Geometric Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.2) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          {/* <div className="hero-badge inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-sm font-semibold text-gray-700 mb-8">
            <Zap className="w-4 h-4 mr-2 text-blue-600" />
            Digital Innovation Agency
          </div> */}

          <h1
            className="hero-title text-5xl md:text-7xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-gray-900">Build. Automate.</span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              Transform.
            </span>
          </h1>

          <p className="hero-subtitle text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
            We craft cutting-edge web solutions and intelligent AI automation
            <br className="hidden md:block" />
            to transform your business for the digital age
          </p>
        </div>

        {/* Unified Services Section */}
        <div className="service-split max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="grid md:grid-cols-2 h-full">
              {/* Web Development Side */}
              <div className="web-dev-area p-10 bg-gradient-to-br from-blue-50/50 to-white border-r border-gray-100 relative group cursor-pointer transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                      <Code2 className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Web Development
                      </h3>
                      <p className="text-blue-600 text-sm font-medium">
                        Modern • Responsive • Fast
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                    Build stunning, high-performance websites using cutting-edge
                    technologies. From responsive design to complex web
                    platforms, we create digital experiences that captivate and
                    convert.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    <div className="flex items-center text-gray-700">
                      <Globe className="w-4 h-4 mr-3 text-blue-500" />
                      <span className="text-sm">Next.js & React</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Target className="w-4 h-4 mr-3 text-blue-500" />
                      <span className="text-sm">SEO Optimized</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Zap className="w-4 h-4 mr-3 text-blue-500" />
                      <span className="text-sm">Lightning Fast</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Users className="w-4 h-4 mr-3 text-blue-500" />
                      <span className="text-sm">User Focused</span>
                    </div>
                  </div>

                  <Button
                    className="service-btn w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 group/btn shadow-lg hover:shadow-xl"
                    onClick={() => (window.location.href = "/web-development")}
                  >
                    Explore Web Solutions
                    <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </div>

              {/* AI Automation Side */}
              <div className="ai-area p-10 bg-gradient-to-br from-purple-50/50 to-white relative group cursor-pointer transition-all duration-500">
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-transparent rounded-br-full"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                      <Bot className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        AI Automation
                      </h3>
                      <p className="text-purple-600 text-sm font-medium">
                        Smart • Efficient • 24/7
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                    Transform your business with intelligent AI agents that work
                    24/7. Automate workflows, enhance decision-making, and stay
                    ahead of the competition with smart automation.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    <div className="flex items-center text-gray-700">
                      <Bot className="w-4 h-4 mr-3 text-purple-500" />
                      <span className="text-sm">Custom AI Agents</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Zap className="w-4 h-4 mr-3 text-purple-500" />
                      <span className="text-sm">Process Automation</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Target className="w-4 h-4 mr-3 text-purple-500" />
                      <span className="text-sm">Smart Analytics</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Users className="w-4 h-4 mr-3 text-purple-500" />
                      <span className="text-sm">24/7 Support</span>
                    </div>
                  </div>

                  <Button
                    className="service-btn w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 group/btn shadow-lg hover:shadow-xl"
                    onClick={() => (window.location.href = "/ai-automation")}
                  >
                    Discover AI Solutions
                    <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

// "use client";
// import { Button } from "@/components/ui/button";
// import { gsap } from "gsap";
// import {
//   ArrowRight,
//   Bot,
//   Code2,
//   Globe,
//   Target,
//   Users,
//   Zap,
// } from "lucide-react";
// import { useEffect, useRef } from "react";
// const HeroSection = () => {
//   const heroRef = useRef(null);

//   useEffect(() => {
//     // GSAP Animations
//     const tl = gsap.timeline();

//     tl.from(".hero-badge", {
//       duration: 0.8,
//       y: 30,
//       opacity: 0,
//       ease: "power3.out",
//     })
//       .from(
//         ".hero-title",
//         {
//           duration: 1.2,
//           y: 50,
//           opacity: 0,
//           ease: "power3.out",
//         },
//         "-=0.5"
//       )
//       .from(
//         ".hero-subtitle",
//         {
//           duration: 1,
//           y: 30,
//           opacity: 0,
//           ease: "power2.out",
//         },
//         "-=0.8"
//       )
//       .from(
//         ".hero-stats",
//         {
//           duration: 0.8,
//           y: 20,
//           opacity: 0,
//           stagger: 0.1,
//           ease: "power2.out",
//         },
//         "-=0.6"
//       )
//       .from(
//         ".service-split",
//         {
//           duration: 1.2,
//           y: 60,
//           opacity: 0,
//           ease: "power3.out",
//         },
//         "-=0.4"
//       )
//       .from(
//         ".service-btn",
//         {
//           duration: 0.8,
//           scale: 0.9,
//           opacity: 0,
//           stagger: 0.2,
//           ease: "back.out(1.4)",
//         },
//         "-=0.6"
//       );

//     // Hover animations for service areas
//     const webDevArea = document.querySelector(".web-dev-area");
//     const aiArea = document.querySelector(".ai-area");

//     const addHoverEffect = (element, color) => {
//       element.addEventListener("mouseenter", () => {
//         gsap.to(element, {
//           duration: 0.4,
//           y: -5,
//           boxShadow: `0 20px 40px -12px ${color}`,
//           ease: "power2.out",
//         });
//       });

//       element.addEventListener("mouseleave", () => {
//         gsap.to(element, {
//           duration: 0.4,
//           y: 0,
//           boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
//           ease: "power2.out",
//         });
//       });
//     };

//     if (webDevArea) addHoverEffect(webDevArea, "rgba(0, 0, 0, 0.2)");
//     if (aiArea) addHoverEffect(aiArea, "rgba(0, 0, 0, 0.25)");
//   }, []);

//   return (
//     <section
//       ref={heroRef}
//       className="min-h-screen bg-white relative overflow-hidden"
//     >
//       {/* Subtle Background Gradient */}
//       <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/30"></div>

//       {/* Clean Geometric Background */}
//       <div className="absolute inset-0 opacity-[0.03]">
//         <div
//           className="w-full h-full"
//           style={{
//             backgroundImage: `
//               radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
//               radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 50%),
//               radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.2) 0%, transparent 50%)
//             `,
//           }}
//         />
//       </div>

//       <div className="container mx-auto px-6 py-16 relative z-10">
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           {/* <div className="hero-badge inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-sm font-semibold text-gray-700 mb-8">
//             <Zap className="w-4 h-4 mr-2 text-blue-600" />
//             Digital Innovation Agency
//           </div> */}

//           <h1
//             className="hero-title text-5xl md:text-7xl font-bold mb-6 leading-tight"
//             style={{ fontFamily: "var(--font-montserrat)" }}
//           >
//             <span className="text-black">Build. Automate.</span>
//             <br />
//             <span className="bg-gradient-to-r from-gray-800 via-black to-gray-800 bg-clip-text text-transparent">
//               Transform.
//             </span>
//           </h1>

//           <p className="hero-subtitle text-xl md:text-2xl text-gray-800 max-w-4xl mx-auto leading-relaxed mb-12">
//             We craft cutting-edge web solutions and intelligent AI automation
//             <br className="hidden md:block" />
//             to transform your business for the digital age
//           </p>
//         </div>

//         {/* Unified Services Section */}
//         <div className="service-split max-w-6xl mx-auto">
//           <div className="bg-white rounded-3xl shadow-xl border-2 border-gray-200 overflow-hidden">
//             <div className="grid md:grid-cols-2 h-full">
//               {/* Web Development Side */}
//               <div className="web-dev-area p-10 bg-gradient-to-br from-gray-50 to-white border-r border-gray-200 relative group cursor-pointer transition-all duration-500">
//                 <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gray-300/20 to-transparent rounded-bl-full"></div>

//                 <div className="relative z-10">
//                   <div className="flex items-center mb-6">
//                     <div className="w-14 h-14 bg-gradient-to-br from-gray-800 to-black rounded-2xl flex items-center justify-center mr-4 shadow-lg">
//                       <Code2 className="w-7 h-7 text-white" />
//                     </div>
//                     <div>
//                       <h3 className="text-2xl font-bold text-black">
//                         Web Development
//                       </h3>
//                       <p className="text-gray-700 text-sm font-medium">
//                         Modern • Responsive • Fast
//                       </p>
//                     </div>
//                   </div>

//                   <p className="text-gray-800 text-lg mb-8 leading-relaxed">
//                     Build stunning, high-performance websites using cutting-edge
//                     technologies. From responsive design to complex web
//                     platforms, we create digital experiences that captivate and
//                     convert.
//                   </p>

//                   <div className="grid grid-cols-2 gap-3 mb-8">
//                     <div className="flex items-center text-gray-800">
//                       <Globe className="w-4 h-4 mr-3 text-black" />
//                       <span className="text-sm">Next.js & React</span>
//                     </div>
//                     <div className="flex items-center text-gray-800">
//                       <Target className="w-4 h-4 mr-3 text-black" />
//                       <span className="text-sm">SEO Optimized</span>
//                     </div>
//                     <div className="flex items-center text-gray-800">
//                       <Zap className="w-4 h-4 mr-3 text-black" />
//                       <span className="text-sm">Lightning Fast</span>
//                     </div>
//                     <div className="flex items-center text-gray-800">
//                       <Users className="w-4 h-4 mr-3 text-black" />
//                       <span className="text-sm">User Focused</span>
//                     </div>
//                   </div>

//                   <Button
//                     className="service-btn w-full bg-black hover:bg-gray-800 text-white font-semibold py-4 rounded-xl transition-all duration-300 group/btn shadow-lg hover:shadow-xl"
//                     onClick={() => (window.location.href = "/web-development")}
//                   >
//                     Explore Web Solutions
//                     <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
//                   </Button>
//                 </div>
//               </div>

//               {/* AI Automation Side */}
//               <div className="ai-area p-10 bg-gradient-to-br from-white to-gray-50 relative group cursor-pointer transition-all duration-500">
//                 <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-gray-300/20 to-transparent rounded-br-full"></div>

//                 <div className="relative z-10">
//                   <div className="flex items-center mb-6">
//                     <div className="w-14 h-14 bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
//                       <Bot className="w-7 h-7 text-white" />
//                     </div>
//                     <div>
//                       <h3 className="text-2xl font-bold text-black">
//                         AI Automation
//                       </h3>
//                       <p className="text-gray-700 text-sm font-medium">
//                         Smart • Efficient • 24/7
//                       </p>
//                     </div>
//                   </div>

//                   <p className="text-gray-800 text-lg mb-8 leading-relaxed">
//                     Transform your business with intelligent AI agents that work
//                     24/7. Automate workflows, enhance decision-making, and stay
//                     ahead of the competition with smart automation.
//                   </p>

//                   <div className="grid grid-cols-2 gap-3 mb-8">
//                     <div className="flex items-center text-gray-800">
//                       <Bot className="w-4 h-4 mr-3 text-black" />
//                       <span className="text-sm">Custom AI Agents</span>
//                     </div>
//                     <div className="flex items-center text-gray-800">
//                       <Zap className="w-4 h-4 mr-3 text-black" />
//                       <span className="text-sm">Process Automation</span>
//                     </div>
//                     <div className="flex items-center text-gray-800">
//                       <Target className="w-4 h-4 mr-3 text-black" />
//                       <span className="text-sm">Smart Analytics</span>
//                     </div>
//                     <div className="flex items-center text-gray-800">
//                       <Users className="w-4 h-4 mr-3 text-black" />
//                       <span className="text-sm">24/7 Support</span>
//                     </div>
//                   </div>

//                   <Button
//                     className="service-btn w-full bg-gray-800 hover:bg-black text-white font-semibold py-4 rounded-xl transition-all duration-300 group/btn shadow-lg hover:shadow-xl"
//                     onClick={() => (window.location.href = "/ai-automation")}
//                   >
//                     Discover AI Solutions
//                     <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;
