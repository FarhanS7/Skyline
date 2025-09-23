// "use client";
// import { useEffect, useState } from "react";

// const IntroSection = () => {
//   const [isHovered, setIsHovered] = useState({ left: false, right: false });
//   const [chatMessages, setChatMessages] = useState([]);
//   const [isTyping, setIsTyping] = useState(false);

//   const messages = [
//     { type: "user", text: "Hello! Can you help me?" },
//     {
//       type: "bot",
//       text: "Hi there! I'd be happy to assist you. What can I do for you today?",
//     },
//     { type: "user", text: "I need help with my order" },
//     {
//       type: "bot",
//       text: "I can help you track your order. Please provide your order number.",
//     },
//     { type: "user", text: "It's #12345" },
//     {
//       type: "bot",
//       text: "Great! Your order is on its way and will arrive tomorrow.",
//     },
//   ];

//   useEffect(() => {
//     let messageIndex = 0;
//     const interval = setInterval(() => {
//       if (messageIndex < messages.length) {
//         setIsTyping(true);
//         setTimeout(() => {
//           setChatMessages((prev) => [...prev, messages[messageIndex]]);
//           setIsTyping(false);
//           messageIndex++;
//         }, 1500);
//       } else {
//         // Reset animation
//         setTimeout(() => {
//           setChatMessages([]);
//           messageIndex = 0;
//         }, 3000);
//       }
//     }, 2500);

//     return () => clearInterval(interval);
//   }, []);

//   const heroContainerStyle = {
//     minHeight: "100vh",
//     width: "100%",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
//     position: "relative",
//     overflow: "hidden",
//     paddingTop: "80px",
//   };

//   const heroContentStyle = {
//     width: "100%",
//     height: "100vh",
//     display: "flex",
//     maxWidth: "100%",
//   };

//   const heroHalfBaseStyle = {
//     flex: 1,
//     padding: "4rem 3rem",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "center",
//     position: "relative",
//     transition: "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
//     cursor: "pointer",
//     overflow: "hidden",
//   };

//   const heroLeftStyle = {
//     ...heroHalfBaseStyle,
//     background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
//     borderRight: "1px solid #e9ecef",
//     flex: isHovered.left ? 1.2 : isHovered.right ? 0.8 : 1,
//     transform: isHovered.left ? "scale(1.02)" : "scale(1)",
//     opacity: isHovered.right ? 0.6 : 1,
//   };

//   const heroRightStyle = {
//     ...heroHalfBaseStyle,
//     background: "linear-gradient(135deg, #000000 0%, #1a1a1a 100%)",
//     color: "white",
//     flex: isHovered.right ? 1.2 : isHovered.left ? 0.8 : 1,
//     transform: isHovered.right ? "scale(1.02)" : "scale(1)",
//     opacity: isHovered.left ? 0.6 : 1,
//   };

//   const heroHalfContentStyle = {
//     maxWidth: "500px",
//     zIndex: 2,
//     position: "relative",
//   };

//   const heroBadgeStyle = {
//     display: "inline-flex",
//     alignItems: "center",
//     padding: "8px 18px",
//     background: "#000000",
//     color: "white",
//     borderRadius: "9999px",
//     marginBottom: "2rem",
//     fontSize: "12px",
//     fontWeight: "600",
//     letterSpacing: "0.5px",
//     transition: "all 0.3s ease",
//   };

//   const aiBadgeStyle = {
//     ...heroBadgeStyle,
//     background: "#ffffff",
//     color: "#000000",
//   };

//   const heroTitleStyle = {
//     fontSize: "clamp(2.5rem, 5vw, 4rem)",
//     fontWeight: "700",
//     lineHeight: "1.1",
//     marginBottom: "1.5rem",
//     color: "#000000",
//   };

//   const heroTitleRightStyle = {
//     ...heroTitleStyle,
//     color: "#ffffff",
//   };

//   const heroTitleHighlightStyle = {
//     background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//     backgroundClip: "text",
//   };

//   const heroDescriptionStyle = {
//     fontSize: "1.1rem",
//     lineHeight: "1.6",
//     color: "#6b7280",
//     marginBottom: "2rem",
//     maxWidth: "450px",
//   };

//   const heroDescriptionRightStyle = {
//     ...heroDescriptionStyle,
//     color: "#d1d5db",
//   };

//   const heroFeaturesStyle = {
//     display: "flex",
//     flexWrap: "wrap",
//     gap: "0.75rem",
//     marginBottom: "3rem",
//   };

//   const featurePillStyle = {
//     padding: "8px 16px",
//     background: "rgba(0, 0, 0, 0.05)",
//     border: "1px solid rgba(0, 0, 0, 0.1)",
//     borderRadius: "9999px",
//     fontSize: "14px",
//     fontWeight: "500",
//     color: "#4b5563",
//     transition: "all 0.3s ease",
//   };

//   const aiPillStyle = {
//     ...featurePillStyle,
//     background: "rgba(255, 255, 255, 0.1)",
//     border: "1px solid rgba(255, 255, 255, 0.2)",
//     color: "#e5e7eb",
//   };

//   const heroCtaStyle = {
//     display: "flex",
//     gap: "1rem",
//     alignItems: "center",
//   };

//   const ctaPrimaryStyle = {
//     position: "relative",
//     padding: "12px 24px",
//     background: "#000000",
//     color: "white",
//     border: "none",
//     borderRadius: "9999px",
//     fontSize: "16px",
//     fontWeight: "600",
//     cursor: "pointer",
//     overflow: "hidden",
//     transition: "all 0.3s ease",
//     textTransform: "uppercase",
//     letterSpacing: "0.5px",
//   };

//   const aiCtaStyle = {
//     ...ctaPrimaryStyle,
//     background: "#ffffff",
//     color: "#000000",
//   };

//   const ctaSecondaryStyle = {
//     padding: "12px 24px",
//     background: "transparent",
//     color: "#6b7280",
//     border: "1px solid #d1d5db",
//     borderRadius: "9999px",
//     fontSize: "16px",
//     fontWeight: "500",
//     cursor: "pointer",
//     transition: "all 0.3s ease",
//   };

//   const ctaSecondaryRightStyle = {
//     ...ctaSecondaryStyle,
//     color: "#d1d5db",
//     borderColor: "#4b5563",
//   };

//   const heroVisualStyle = {
//     position: "absolute",
//     right: "2rem",
//     top: "50%",
//     transform: "translateY(-50%)",
//     opacity: "0.1",
//     pointerEvents: "none",
//   };

//   const codeWindowStyle = {
//     width: "300px",
//     background: "#1e293b",
//     borderRadius: "12px",
//     overflow: "hidden",
//     boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
//   };

//   const windowHeaderStyle = {
//     background: "#334155",
//     padding: "12px",
//     display: "flex",
//     alignItems: "center",
//   };

//   const windowDotsStyle = {
//     display: "flex",
//     gap: "6px",
//   };

//   const dotStyle = {
//     width: "12px",
//     height: "12px",
//     borderRadius: "50%",
//   };

//   const codeContentStyle = {
//     padding: "20px",
//     fontFamily: '"Monaco", "Consolas", monospace',
//     fontSize: "14px",
//     lineHeight: "1.6",
//   };

//   const codeLineStyle = {
//     marginBottom: "8px",
//   };

//   const codeIndentStyle = {
//     ...codeLineStyle,
//     paddingLeft: "20px",
//   };

//   // Chatbot styles
//   const chatbotContainerStyle = {
//     width: "320px",
//     height: "400px",
//     background: "#ffffff",
//     borderRadius: "16px",
//     boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
//     overflow: "hidden",
//     display: "flex",
//     flexDirection: "column",
//   };

//   const chatHeaderStyle = {
//     background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
//     color: "white",
//     padding: "16px 20px",
//     display: "flex",
//     alignItems: "center",
//     gap: "12px",
//   };

//   const chatAvatarStyle = {
//     width: "32px",
//     height: "32px",
//     background: "rgba(255, 255, 255, 0.2)",
//     borderRadius: "50%",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     fontSize: "16px",
//   };

//   const chatInfoStyle = {
//     flex: 1,
//   };

//   const chatNameStyle = {
//     fontSize: "14px",
//     fontWeight: "600",
//     marginBottom: "2px",
//   };

//   const chatStatusStyle = {
//     fontSize: "12px",
//     opacity: 0.8,
//   };

//   const chatMessagesStyle = {
//     flex: 1,
//     padding: "16px",
//     display: "flex",
//     flexDirection: "column",
//     gap: "12px",
//     overflowY: "auto",
//   };

//   const messageStyle = {
//     maxWidth: "80%",
//     padding: "8px 12px",
//     borderRadius: "12px",
//     fontSize: "14px",
//     lineHeight: "1.4",
//     animation: "fadeInUp 0.3s ease",
//   };

//   const userMessageStyle = {
//     ...messageStyle,
//     background: "#6366f1",
//     color: "white",
//     alignSelf: "flex-end",
//     borderBottomRightRadius: "4px",
//   };

//   const botMessageStyle = {
//     ...messageStyle,
//     background: "#f3f4f6",
//     color: "#374151",
//     alignSelf: "flex-start",
//     borderBottomLeftRadius: "4px",
//   };

//   const typingIndicatorStyle = {
//     display: "flex",
//     gap: "4px",
//     padding: "8px 12px",
//     background: "#f3f4f6",
//     borderRadius: "12px",
//     borderBottomLeftRadius: "4px",
//     alignSelf: "flex-start",
//     alignItems: "center",
//   };

//   const typingDotStyle = {
//     width: "6px",
//     height: "6px",
//     background: "#9ca3af",
//     borderRadius: "50%",
//     animation: "typing 1.5s infinite",
//   };

//   const chatInputStyle = {
//     padding: "16px",
//     borderTop: "1px solid #e5e7eb",
//     display: "flex",
//     gap: "8px",
//   };

//   const inputFieldStyle = {
//     flex: 1,
//     padding: "8px 12px",
//     border: "1px solid #e5e7eb",
//     borderRadius: "20px",
//     fontSize: "14px",
//     outline: "none",
//   };

//   const sendButtonStyle = {
//     width: "36px",
//     height: "36px",
//     background: "#6366f1",
//     border: "none",
//     borderRadius: "50%",
//     color: "white",
//     cursor: "pointer",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//   };

//   return (
//     <div style={heroContainerStyle}>
//       <style>
//         {`
//           @keyframes pulse {
//             0%, 100% { opacity: 1; transform: scale(1); }
//             50% { opacity: 0.5; transform: scale(1.2); }
//           }

//           @keyframes ripple {
//             0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
//             100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
//           }

//           @keyframes fadeInUp {
//             0% { opacity: 0; transform: translateY(10px); }
//             100% { opacity: 1; transform: translateY(0); }
//           }

//           @keyframes typing {
//             0%, 60%, 100% { transform: scale(1); opacity: 0.4; }
//             30% { transform: scale(1.2); opacity: 1; }
//           }

//           .typing-dot:nth-child(1) { animation-delay: 0s; }
//           .typing-dot:nth-child(2) { animation-delay: 0.2s; }
//           .typing-dot:nth-child(3) { animation-delay: 0.4s; }

//           @media (max-width: 1024px) {
//             .hero-content {
//               flex-direction: column !important;
//               height: auto !important;
//             }
//             .hero-half {
//               min-height: 50vh !important;
//               padding: 3rem 2rem !important;
//             }
//             .hero-left {
//               border-right: none !important;
//               border-bottom: 1px solid #e9ecef !important;
//             }
//             .hero-visual {
//               position: relative !important;
//               right: auto !important;
//               top: auto !important;
//               transform: none !important;
//               opacity: 0.05 !important;
//               margin-top: 2rem !important;
//             }
//           }

//           @media (max-width: 768px) {
//             .hero-half {
//               padding: 2rem 1rem !important;
//             }
//             .code-window {
//               width: 250px !important;
//             }
//             .chatbot-container {
//               width: 280px !important;
//               height: 350px !important;
//             }
//           }
//         `}
//       </style>
//       <div style={heroContentStyle} className="hero-content">
//         {/* Web Development Section - Left */}
//         <div
//           style={heroLeftStyle}
//           className="hero-half hero-left"
//           onMouseEnter={() => setIsHovered({ left: true, right: false })}
//           onMouseLeave={() => setIsHovered({ left: false, right: false })}
//         >
//           <div style={heroHalfContentStyle}>
//             <div style={heroBadgeStyle}>
//               <span>WEB DEVELOPMENT</span>
//             </div>

//             <h1 style={heroTitleStyle}>
//               Crafting Digital
//               <span style={heroTitleHighlightStyle}> Experiences</span>
//             </h1>

//             <p style={heroDescriptionStyle}>
//               From responsive websites to complex web applications, we build
//               fast, scalable, and beautiful digital solutions that drive your
//               business forward.
//             </p>

//             <div style={heroFeaturesStyle}>
//               <div style={featurePillStyle}>React & Next.js</div>
//               <div style={featurePillStyle}>Full-Stack Development</div>
//               <div style={featurePillStyle}>E-commerce Solutions</div>
//               <div style={featurePillStyle}>Performance Optimization</div>
//             </div>

//             <div style={heroCtaStyle}>
//               <button style={ctaPrimaryStyle}>
//                 <span>Start Your Project</span>
//               </button>
//               <button style={ctaSecondaryStyle}>View Portfolio</button>
//             </div>
//           </div>

//           <div style={heroVisualStyle} className="hero-visual">
//             <div style={codeWindowStyle} className="code-window">
//               <div style={windowHeaderStyle}>
//                 <div style={windowDotsStyle}>
//                   <span style={{ ...dotStyle, background: "#ef4444" }}></span>
//                   <span style={{ ...dotStyle, background: "#f59e0b" }}></span>
//                   <span style={{ ...dotStyle, background: "#10b981" }}></span>
//                 </div>
//               </div>
//               <div style={codeContentStyle}>
//                 <div style={codeLineStyle}>
//                   <span style={{ color: "#c678dd" }}>const</span>
//                   <span style={{ color: "#61afef" }}> website</span>
//                   <span style={{ color: "#56b6c2" }}> = </span>
//                   <span style={{ color: "#98c379" }}>'amazing'</span>
//                 </div>
//                 <div style={codeLineStyle}>
//                   <span style={{ color: "#c678dd" }}>function</span>
//                   <span style={{ color: "#e5c07b" }}> buildWebsite</span>
//                   <span style={{ color: "#abb2bf" }}>()</span>
//                   <span style={{ color: "#abb2bf" }}> {`{`}</span>
//                 </div>
//                 <div style={codeIndentStyle}>
//                   <span style={{ color: "#c678dd" }}>return</span>
//                   <span style={{ color: "#61afef" }}> success</span>
//                 </div>
//                 <div style={codeLineStyle}>
//                   <span style={{ color: "#abb2bf" }}>{`}`}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* AI Agent Section - Right */}
//         <div
//           style={heroRightStyle}
//           className="hero-half hero-right"
//           onMouseEnter={() => setIsHovered({ left: false, right: true })}
//           onMouseLeave={() => setIsHovered({ left: false, right: false })}
//         >
//           <div style={heroHalfContentStyle}>
//             <div style={aiBadgeStyle}>
//               <span>AI AGENTS</span>
//             </div>

//             <h1 style={heroTitleRightStyle}>
//               Intelligent
//               <span style={heroTitleHighlightStyle}> Automation</span>
//             </h1>

//             <p style={heroDescriptionRightStyle}>
//               Deploy powerful AI agents that streamline workflows, enhance
//               customer experiences, and unlock new possibilities for your
//               business growth.
//             </p>

//             <div style={heroFeaturesStyle}>
//               <div style={aiPillStyle}>Custom AI Solutions</div>
//               <div style={aiPillStyle}>Workflow Automation</div>
//               <div style={aiPillStyle}>24/7 AI Support</div>
//               <div style={aiPillStyle}>Data Intelligence</div>
//             </div>

//             <div style={heroCtaStyle}>
//               <button style={aiCtaStyle}>
//                 <span>Deploy AI Agent</span>
//               </button>
//               <button style={ctaSecondaryRightStyle}>Learn More</button>
//             </div>
//           </div>

//           <div style={heroVisualStyle} className="hero-visual">
//             <div style={chatbotContainerStyle} className="chatbot-container">
//               <div style={chatHeaderStyle}>
//                 <div style={chatAvatarStyle}>🤖</div>
//                 <div style={chatInfoStyle}>
//                   <div style={chatNameStyle}>AI Assistant</div>
//                   <div style={chatStatusStyle}>● Online</div>
//                 </div>
//               </div>

//               <div style={chatMessagesStyle}>
//                 {chatMessages.map((message, index) => (
//                   <div
//                     key={index}
//                     style={
//                       message.type === "user"
//                         ? userMessageStyle
//                         : botMessageStyle
//                     }
//                   >
//                     {message.text}
//                   </div>
//                 ))}

//                 {isTyping && (
//                   <div style={typingIndicatorStyle}>
//                     <div style={typingDotStyle} className="typing-dot"></div>
//                     <div style={typingDotStyle} className="typing-dot"></div>
//                     <div style={typingDotStyle} className="typing-dot"></div>
//                   </div>
//                 )}
//               </div>

//               <div style={chatInputStyle}>
//                 <input
//                   style={inputFieldStyle}
//                   placeholder="Type your message..."
//                   disabled
//                 />
//                 <button style={sendButtonStyle}>→</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default IntroSection;

import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descriptionRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRef = useRef(null);
  const decorRef = useRef(null);
  const loaderRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load GSAP
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
    script.onload = () => {
      const { gsap } = window;

      // Loading Animation Timeline
      const loadingTl = gsap.timeline({
        onComplete: () => {
          setIsLoading(false);
          setTimeout(() => startMainAnimations(gsap), 300);
        },
      });

      // Animate loading elements
      loadingTl
        .to(".loading-bar-fill", {
          width: "100%",
          duration: 2,
          ease: "power2.out",
        })
        .to(
          ".loading-percentage",
          {
            innerHTML: "100",
            duration: 2,
            ease: "power2.out",
            onUpdate: function () {
              const progress = Math.round(this.progress() * 100);
              document.querySelector(".loading-percentage").innerHTML =
                progress;
            },
          },
          0
        )
        .to(
          ".loading-dots span",
          {
            y: -10,
            duration: 0.5,
            stagger: 0.1,
            yoyo: true,
            repeat: 3,
            ease: "power2.inOut",
          },
          0.5
        )
        .to(loaderRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
          ease: "power2.inOut",
        });

      const startMainAnimations = (gsap) => {
        // Set initial states
        gsap.set(
          [
            titleRef.current,
            subtitleRef.current,
            descriptionRef.current,
            ctaRef.current,
          ],
          {
            opacity: 0,
            y: 50,
          }
        );

        gsap.set(imageRef.current, {
          opacity: 0,
          scale: 0.8,
          rotation: -5,
        });

        gsap.set(decorRef.current.children, {
          opacity: 0,
          scale: 0,
        });

        // Create timeline
        const tl = gsap.timeline({ delay: 0.2 });

        // Animate elements in sequence
        tl.to(titleRef.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        })
          .to(
            subtitleRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.5"
          )
          .to(
            descriptionRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.3"
          )
          .to(
            ctaRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.3"
          )
          .to(
            imageRef.current,
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 1.2,
              ease: "elastic.out(1, 0.5)",
            },
            "-=0.8"
          )
          .to(
            decorRef.current.children,
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "back.out(1.7)",
            },
            "-=0.6"
          );

        // Floating animation for decorative elements
        gsap.to(decorRef.current.children, {
          y: -10,
          duration: 2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.2,
        });

        // Hover animations for CTA button
        const ctaButton = ctaRef.current.querySelector("button");
        const ctaArrow = ctaRef.current.querySelector(".arrow");

        ctaButton.addEventListener("mouseenter", () => {
          gsap.to(ctaButton, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(ctaArrow, {
            x: 5,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        ctaButton.addEventListener("mouseleave", () => {
          gsap.to(ctaButton, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(ctaArrow, {
            x: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        // Parallax effect on scroll
        const handleScroll = () => {
          const scrollY = window.scrollY;
          gsap.to(imageRef.current, {
            y: scrollY * 0.5,
            duration: 0.3,
            ease: "none",
          });
          gsap.to(decorRef.current, {
            y: scrollY * 0.3,
            duration: 0.3,
            ease: "none",
          });
        };

        window.addEventListener("scroll", handleScroll);

        // Enhanced Web Development & AI Automation Animations
        setTimeout(() => {
          // Animate code lines typing effect with cursor
          const codeLines = imageRef.current.querySelectorAll(".code-line");
          codeLines.forEach((line, index) => {
            gsap.to(line, {
              opacity: 1,
              duration: 0.1,
              delay: index * 0.4,
              ease: "power2.out",
              onStart: () => {
                // Add typing cursor effect
                const cursor = document.createElement("span");
                cursor.className = "typing-cursor text-green-400";
                cursor.innerHTML = "|";
                line.appendChild(cursor);

                gsap.to(cursor, {
                  opacity: 0,
                  duration: 0.5,
                  yoyo: true,
                  repeat: 2,
                  ease: "power2.inOut",
                });

                setTimeout(() => cursor.remove(), 1000);
              },
            });
          });

          // Network connection lines animation
          const networkLines =
            imageRef.current.querySelectorAll(".network-line");
          gsap.to(networkLines, {
            opacity: 1,
            scaleX: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power2.out",
            delay: 1,
          });

          // Data packets animation
          const dataPackets = imageRef.current.querySelectorAll(".data-packet");
          gsap.to(dataPackets, {
            opacity: 1,
            x: 100,
            duration: 2,
            stagger: 0.3,
            yoyo: true,
            repeat: -1,
            ease: "power2.inOut",
            delay: 2,
          });

          // CPU usage bars animation
          const cpuBars = imageRef.current.querySelectorAll(".cpu-bar");
          cpuBars.forEach((bar, index) => {
            gsap.to(bar, {
              height: Math.random() * 60 + 20 + "%",
              duration: 1,
              yoyo: true,
              repeat: -1,
              ease: "power2.inOut",
              delay: index * 0.1,
            });
          });

          // Memory usage animation
          gsap.to(imageRef.current.querySelector(".memory-usage"), {
            rotation: 360,
            duration: 4,
            repeat: -1,
            ease: "none",
            delay: 1.5,
          });

          // API response animation
          const apiResponses =
            imageRef.current.querySelectorAll(".api-response");
          apiResponses.forEach((response, index) => {
            gsap.to(response, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              delay: index * 0.8 + 2,
              ease: "back.out(1.7)",
            });
          });

          // Database sync animation
          gsap.to(imageRef.current.querySelector(".db-sync"), {
            rotationY: 360,
            duration: 2,
            repeat: -1,
            ease: "power2.inOut",
            delay: 2.5,
          });

          // Continue with existing animations...
          const terminalLines =
            imageRef.current.querySelectorAll(".terminal-line");
          gsap.to(terminalLines, {
            opacity: 1,
            duration: 0.4,
            stagger: 0.4,
            ease: "power2.out",
            delay: 1.5,
          });

          gsap.to(imageRef.current.querySelector(".cursor"), {
            opacity: 1,
            duration: 0.3,
            delay: 3,
          });

          gsap.to(imageRef.current.querySelector(".blinking-cursor"), {
            opacity: 0,
            duration: 0.5,
            yoyo: true,
            repeat: -1,
            ease: "power2.inOut",
            delay: 3,
          });

          gsap.to(imageRef.current.querySelector(".ai-brain"), {
            scale: 1.2,
            duration: 1,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });

          gsap.to(imageRef.current.querySelector(".status-dot"), {
            opacity: 0.3,
            duration: 1.5,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });

          gsap.to(imageRef.current.querySelector(".progress-bar"), {
            width: "100%",
            duration: 3,
            ease: "power2.out",
            delay: 2,
          });

          setTimeout(() => {
            gsap.to(
              imageRef.current
                .querySelectorAll(".task-item")[1]
                .querySelector(".progress-bar").parentNode,
              {
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                  imageRef.current
                    .querySelectorAll(".task-item")[1]
                    .querySelector(".progress-bar").parentNode.innerHTML =
                    '<div class="text-green-500">✓</div>';
                  gsap.to(
                    imageRef.current
                      .querySelectorAll(".task-item")[1]
                      .querySelector(".progress-bar").parentNode,
                    {
                      opacity: 1,
                      duration: 0.3,
                    }
                  );
                },
              }
            );
          }, 5000);

          const floatingElements =
            imageRef.current.querySelectorAll(".floating-element");
          gsap.to(floatingElements, {
            opacity: 1,
            y: -10,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)",
            delay: 2.5,
          });

          gsap.to(floatingElements, {
            y: -20,
            duration: 2,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            stagger: 0.3,
            delay: 3.5,
          });

          gsap.to(imageRef.current.querySelector(".ai-panel"), {
            x: 2,
            duration: 2,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            delay: 1.5,
          });
        }, 500);

        return () => {
          window.removeEventListener("scroll", handleScroll);
        };
      };
    };

    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <>
      {/* Loading Screen */}
      {isLoading && (
        <div
          ref={loaderRef}
          className="fixed inset-0 bg-white z-50 flex items-center justify-center"
        >
          <div className="text-center">
            <div className="mb-8">
              <div className="w-16 h-16 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin mx-auto mb-4"></div>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                Loading Experience
              </div>
              <div className="text-gray-600">Initializing AI Systems...</div>
            </div>

            <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto mb-4">
              <div className="loading-bar-fill h-full bg-gradient-to-r from-gray-600 to-gray-900 w-0 transition-all duration-300"></div>
            </div>

            <div className="flex items-center justify-center gap-1">
              <span className="loading-percentage text-lg font-semibold text-gray-900">
                0
              </span>
              <span className="text-gray-600">%</span>
            </div>

            <div className="loading-dots flex justify-center gap-1 mt-4">
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            </div>
          </div>
        </div>
      )}

      {/* Main Hero Content */}
      <div
        ref={heroRef}
        className="min-h-screen bg-white relative overflow-hidden"
      >
        {/* Decorative Elements */}
        <div ref={decorRef} className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full"></div>
          <div className="absolute top-32 right-20 w-24 h-24 bg-gradient-to-br from-gray-50 to-gray-150 rounded-full"></div>
          <div className="absolute bottom-32 left-20 w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full"></div>
          <div className="absolute top-64 left-1/3 w-12 h-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full"></div>
          <div className="absolute bottom-64 right-1/3 w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-8 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            {/* Left Content */}
            <div className="space-y-8">
              <div ref={subtitleRef} className="inline-block">
                <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium tracking-wider uppercase">
                  Welcome to the Future
                </span>
              </div>

              <h1
                ref={titleRef}
                className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight"
              >
                Create{" "}
                <span className="bg-gradient-to-r from-gray-600 to-gray-900 bg-clip-text text-transparent">
                  Amazing
                </span>
                <br />
                Experiences
              </h1>

              <p
                ref={descriptionRef}
                className="text-xl text-gray-600 leading-relaxed max-w-lg"
              >
                Transform your ideas into reality with our cutting-edge
                solutions. We blend creativity with technology to deliver
                exceptional results that exceed expectations.
              </p>

              <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
                <button className="group bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-gray-900/25">
                  <span className="flex items-center justify-center gap-2">
                    Get Started
                    <span className="arrow transition-transform duration-300">
                      →
                    </span>
                  </span>
                </button>

                <button className="group border-2 border-gray-200 text-gray-900 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:border-gray-300 hover:shadow-lg">
                  Learn More
                </button>
              </div>
            </div>

            {/* Right Content - Enhanced Web Dev & AI Automation */}
            <div className="relative">
              <div ref={imageRef} className="relative z-10">
                <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 rounded-3xl p-8 shadow-2xl shadow-gray-900/10 overflow-hidden">
                  {/* Network Visualization */}
                  <div className="absolute top-0 left-0 right-0 h-1">
                    <div className="network-line absolute top-0 left-0 w-full h-px bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 opacity-0 origin-left scale-x-0"></div>
                  </div>

                  {/* Data Packets */}
                  <div className="absolute top-2 left-4">
                    <div className="data-packet w-2 h-2 bg-blue-400 rounded-full opacity-0"></div>
                  </div>
                  <div className="absolute top-6 left-8">
                    <div className="data-packet w-1.5 h-1.5 bg-purple-400 rounded-full opacity-0"></div>
                  </div>

                  {/* CPU Usage Bars */}
                  <div className="absolute top-4 right-4 flex gap-1">
                    <div className="cpu-bar w-1 bg-green-400 rounded-full h-4"></div>
                    <div className="cpu-bar w-1 bg-blue-400 rounded-full h-6"></div>
                    <div className="cpu-bar w-1 bg-purple-400 rounded-full h-3"></div>
                    <div className="cpu-bar w-1 bg-orange-400 rounded-full h-5"></div>
                  </div>

                  {/* Memory Usage Circle */}
                  <div className="absolute top-2 right-16">
                    <div className="memory-usage w-6 h-6 border-2 border-gray-300 rounded-full">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-1 ml-1"></div>
                    </div>
                  </div>

                  {/* VS Code Window */}
                  <div className="mb-6">
                    <div className="bg-gray-800 rounded-t-lg p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                        <span className="text-gray-300 text-xs ml-4">
                          app.js
                        </span>
                      </div>
                    </div>
                    <div className="bg-gray-900 text-green-400 p-4 rounded-b-lg font-mono text-xs leading-relaxed">
                      <div className="code-line opacity-0">
                        <span className="text-blue-300">const</span>{" "}
                        <span className="text-white">aiAgent</span> ={" "}
                        <span className="text-yellow-300">{`{`}</span>
                      </div>
                      <div className="code-line opacity-0 ml-4">
                        <span className="text-purple-300">status:</span>{" "}
                        <span className="text-green-300">'active'</span>,
                      </div>
                      <div className="code-line opacity-0 ml-4">
                        <span className="text-purple-300">task:</span>{" "}
                        <span className="text-green-300">'building_ui'</span>,
                      </div>
                      <div className="code-line opacity-0 ml-4">
                        <span className="text-purple-300">progress:</span>{" "}
                        <span className="text-orange-300">95</span>
                        <span className="text-white">%</span>
                      </div>
                      <div className="code-line opacity-0">
                        <span className="text-yellow-300">{`}`}</span>
                      </div>
                    </div>
                  </div>

                  {/* API Response Cards */}
                  <div className="absolute top-20 right-8 space-y-2">
                    <div className="api-response bg-green-100 text-green-800 px-2 py-1 rounded text-xs opacity-0 transform translate-y-4">
                      200 OK
                    </div>
                    <div className="api-response bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs opacity-0 transform translate-y-4">
                      Data Sync
                    </div>
                    <div className="api-response bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs opacity-0 transform translate-y-4">
                      AI Ready
                    </div>
                  </div>

                  {/* Database Sync Icon */}
                  <div className="absolute bottom-20 right-4">
                    <div className="db-sync w-6 h-6 bg-gray-700 rounded flex items-center justify-center">
                      <div className="w-3 h-3 bg-green-400 rounded-sm"></div>
                    </div>
                  </div>

                  {/* AI Agent Status Panel */}
                  <div className="bg-white rounded-xl p-4 shadow-lg mb-6 ai-panel">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                        <div className="ai-brain w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded"></div>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 text-sm">
                          AI Agent
                        </div>
                        <div className="text-xs text-gray-500">
                          Automating Tasks
                        </div>
                      </div>
                      <div className="ml-auto">
                        <div className="status-dot w-2 h-2 bg-green-400 rounded-full"></div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="task-item flex items-center gap-2 text-xs">
                        <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                        <span className="text-gray-600">
                          Analyzing user requirements
                        </span>
                        <div className="ml-auto text-green-500">✓</div>
                      </div>
                      <div className="task-item flex items-center gap-2 text-xs">
                        <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse"></div>
                        <span className="text-gray-600">
                          Generating React components
                        </span>
                        <div className="ml-auto">
                          <div className="w-4 h-1 bg-gray-200 rounded overflow-hidden">
                            <div className="progress-bar h-full bg-blue-400 w-0"></div>
                          </div>
                        </div>
                      </div>
                      <div className="task-item flex items-center gap-2 text-xs opacity-50">
                        <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                        <span className="text-gray-400">
                          Optimizing performance
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Terminal Window */}
                  <div className="terminal-window">
                    <div className="bg-black rounded-lg overflow-hidden">
                      <div className="bg-gray-700 px-3 py-2 flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-gray-300 text-xs ml-2">
                          Terminal
                        </span>
                      </div>
                      <div className="p-3 font-mono text-xs">
                        <div className="terminal-line opacity-0">
                          <span className="text-green-400">$</span>{" "}
                          <span className="text-white">npm run dev</span>
                        </div>
                        <div className="terminal-line opacity-0">
                          <span className="text-blue-400">✓</span>{" "}
                          <span className="text-gray-300">Ready in 2.1s</span>
                        </div>
                        <div className="terminal-line opacity-0">
                          <span className="text-green-400">$</span>{" "}
                          <span className="text-white">AI agent deployed</span>
                        </div>
                        <div className="terminal-line opacity-0">
                          <span className="text-purple-400">✓</span>{" "}
                          <span className="text-gray-300">
                            Automation active
                          </span>
                        </div>
                        <div className="cursor opacity-0">
                          <span className="text-green-400">$</span>{" "}
                          <span className="blinking-cursor">|</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Floating Code Elements */}
                  <div className="absolute top-4 right-4 floating-element opacity-0">
                    <div className="bg-blue-500 text-white p-2 rounded text-xs font-mono shadow-lg transform rotate-12">
                      &lt;/&gt;
                    </div>
                  </div>

                  <div className="absolute bottom-16 left-4 floating-element opacity-0">
                    <div className="bg-purple-500 text-white p-2 rounded text-xs font-mono shadow-lg transform -rotate-6">
                      {}
                    </div>
                  </div>

                  <div className="absolute top-1/2 right-2 floating-element opacity-0">
                    <div className="bg-green-500 text-white p-2 rounded text-xs font-mono shadow-lg transform rotate-3">
                      AI
                    </div>
                  </div>

                  <div className="absolute top-16 left-2 floating-element opacity-0">
                    <div className="bg-orange-500 text-white p-2 rounded text-xs font-mono shadow-lg transform -rotate-12">
                      JS
                    </div>
                  </div>

                  <div className="absolute bottom-8 right-8 floating-element opacity-0">
                    <div className="bg-pink-500 text-white p-2 rounded text-xs font-mono shadow-lg transform rotate-6">
                      API
                    </div>
                  </div>

                  {/* Additional Network Lines */}
                  <div className="absolute left-0 top-1/3 w-full h-px">
                    <div className="network-line bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-0 origin-left scale-x-0"></div>
                  </div>
                  <div className="absolute left-0 top-2/3 w-full h-px">
                    <div className="network-line bg-gradient-to-r from-transparent via-purple-300 to-transparent opacity-0 origin-left scale-x-0"></div>
                  </div>
                </div>
              </div>

              {/* Background blur effect */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-gray-100/50 to-transparent rounded-3xl blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
