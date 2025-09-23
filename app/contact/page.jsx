"use client";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Instagram, Linkedin, Mail, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ContactPage = () => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const contactRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const formRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const heroInView = useInView(heroRef, { once: true, amount: 0.6 });
  const contactInView = useInView(contactRef, { once: true, amount: 0.3 });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [hoveredCard, setHoveredCard] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // GSAP-like animations using CSS transforms and transitions
  useEffect(() => {
    // Hero title animation
    const title = titleRef.current;
    if (title && heroInView) {
      const chars = title.textContent.split("");
      title.innerHTML = chars
        .map(
          (char, index) =>
            `<span style="display: inline-block; transform: translateY(100px); opacity: 0; transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${
              index * 0.05
            }s;">${char === " " ? "&nbsp;" : char}</span>`
        )
        .join("");

      setTimeout(() => {
        const spans = title.querySelectorAll("span");
        spans.forEach((span) => {
          span.style.transform = "translateY(0)";
          span.style.opacity = "1";
        });
      }, 300);
    }

    // Subtitle slide in animation
    const subtitle = subtitleRef.current;
    if (subtitle && heroInView) {
      setTimeout(() => {
        subtitle.style.transform = "translateX(0)";
        subtitle.style.opacity = "1";
      }, 1000);
    }

    // Contact cards stagger animation
    if (contactInView) {
      cardsRef.current.forEach((card, index) => {
        if (card) {
          setTimeout(() => {
            card.style.transform = "translateY(0) scale(1)";
            card.style.opacity = "1";
          }, 200 + index * 150);
        }
      });
    }

    // Form slide in animation
    const form = formRef.current;
    if (form && contactInView) {
      setTimeout(() => {
        form.style.transform = "translateX(0)";
        form.style.opacity = "1";
      }, 800);
    }
  }, [heroInView, contactInView]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setIsSubmitting(false);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      handle: "hello@studio.com",
      url: "mailto:hello@studio.com",
      description: "Direct communication",
    },
    {
      icon: Instagram,
      label: "Instagram",
      handle: "@studio.creative",
      url: "https://instagram.com/studio.creative",
      description: "Visual updates",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      handle: "Studio Creative",
      url: "https://linkedin.com/company/studiocreative",
      description: "Professional network",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="bg-white text-black antialiased selection:bg-black selection:text-white"
      style={{
        fontFamily:
          "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
      }}
    >
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap");

        .gsap-fade-in {
          opacity: 0;
          transform: translateY(50px);
          transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .gsap-slide-left {
          opacity: 0;
          transform: translateX(-100px);
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .gsap-slide-right {
          opacity: 0;
          transform: translateX(100px);
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .gsap-scale-in {
          opacity: 0;
          transform: translateY(30px) scale(0.95);
          transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .contact-card {
          position: relative;
          overflow: hidden;
        }

        .contact-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.8s;
        }

        .contact-card:hover::before {
          left: 100%;
        }

        .magnetic-button {
          transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .magnetic-button:hover {
          transform: translateY(-2px);
        }

        .text-reveal {
          overflow: hidden;
          position: relative;
        }

        .form-input {
          position: relative;
          overflow: hidden;
        }

        .form-input::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: black;
          transition: width 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .form-input:focus-within::after {
          width: 100%;
        }
      `}</style>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY, opacity: heroOpacity }}
        className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 relative"
      >
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-12"
          >
            <div
              className="w-20 h-0.5 bg-black mb-8 gsap-fade-in"
              style={{
                opacity: heroInView ? 1 : 0,
                transform: heroInView ? "translateY(0)" : "translateY(50px)",
                transitionDelay: "0.5s",
              }}
            ></div>
            <p
              className="text-sm tracking-[0.3em] uppercase text-gray-600 font-medium gsap-slide-left"
              style={{
                opacity: heroInView ? 1 : 0,
                transform: heroInView ? "translateX(0)" : "translateX(-100px)",
                transitionDelay: "0.7s",
              }}
            >
              Get in touch
            </p>
          </motion.div>

          <div className="text-reveal">
            <h1
              ref={titleRef}
              className="text-4xl md:text-8xl lg:text-5xl xl:text-[10rem] font-light leading-[0.85] tracking-tight mb-16 text-black"
            >
              Let's create something extraordinary
            </h1>
          </div>

          <motion.div
            ref={subtitleRef}
            className="flex flex-col lg:flex-row lg:items-end justify-between max-w-5xl gsap-slide-right"
            style={{ opacity: 0, transform: "translateX(100px)" }}
          >
            <p className="text-xl md:text-2xl leading-relaxed text-gray-700 max-w-2xl mb-12 lg:mb-0 font-light">
              We partner with visionary brands and individuals to craft digital
              experiences that resonate, inspire, and drive meaningful
              connections.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="group inline-flex items-center text-sm tracking-[0.2em] uppercase font-medium hover:text-gray-600 transition-all duration-500 magnetic-button focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-4 self-start lg:self-end"
            >
              <span>Start a project</span>
              <ArrowUpRight className="ml-3 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
            </button>
          </motion.div>
        </div>

        {/* Floating geometric elements */}
        <div
          className="absolute top-1/4 right-16 w-1 h-32 bg-black opacity-20 gsap-fade-in"
          style={{
            opacity: heroInView ? 0.2 : 0,
            transform: heroInView ? "translateY(0)" : "translateY(50px)",
            transitionDelay: "1.2s",
          }}
        ></div>
        <div
          className="absolute bottom-1/4 left-16 w-16 h-0.5 bg-black opacity-20 gsap-fade-in"
          style={{
            opacity: heroInView ? 0.2 : 0,
            transform: heroInView ? "translateY(0)" : "translateY(50px)",
            transitionDelay: "1.4s",
          }}
        ></div>
      </motion.section>

      {/* Contact Section */}
      <section
        id="contact"
        ref={contactRef}
        className="min-h-screen px-8 md:px-16 lg:px-24 py-32"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 lg:gap-32">
            {/* Contact Methods */}
            <div>
              <div className="mb-20">
                <div
                  className="w-20 h-0.5 bg-black mb-8 gsap-fade-in"
                  style={{
                    opacity: contactInView ? 1 : 0,
                    transform: contactInView
                      ? "translateY(0)"
                      : "translateY(50px)",
                    transitionDelay: "0.2s",
                  }}
                ></div>
                <h2
                  className="text-5xl md:text-6xl font-light mb-8 leading-tight text-black gsap-slide-left"
                  style={{
                    opacity: contactInView ? 1 : 0,
                    transform: contactInView
                      ? "translateX(0)"
                      : "translateX(-100px)",
                    transitionDelay: "0.4s",
                  }}
                >
                  Connect with us
                </h2>
                <p
                  className="text-gray-600 text-xl leading-relaxed font-light gsap-slide-left"
                  style={{
                    opacity: contactInView ? 1 : 0,
                    transform: contactInView
                      ? "translateX(0)"
                      : "translateX(-100px)",
                    transitionDelay: "0.6s",
                  }}
                >
                  Choose your preferred channel. We're responsive, professional,
                  and always excited to hear about new projects.
                </p>
              </div>

              <div className="space-y-8">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <div
                      key={method.label}
                      ref={(el) => (cardsRef.current[index] = el)}
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                      className="gsap-scale-in"
                      style={{
                        opacity: 0,
                        transform: "translateY(30px) scale(0.95)",
                      }}
                    >
                      <a
                        href={method.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-card block p-10 border border-gray-200 hover:border-black transition-all duration-700 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 relative overflow-hidden group"
                      >
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: hoveredCard === index ? 1 : 0 }}
                          transition={{
                            duration: 0.7,
                            ease: [0.25, 0.46, 0.45, 0.94],
                          }}
                          className="absolute inset-0 bg-black origin-left"
                        />

                        <div className="relative z-10 flex items-center justify-between">
                          <div
                            className={`transition-colors duration-700 ${
                              hoveredCard === index
                                ? "text-white"
                                : "text-black"
                            }`}
                          >
                            <div className="flex items-center mb-4">
                              <Icon className="w-6 h-6 mr-5" />
                              <span className="text-2xl font-light">
                                {method.label}
                              </span>
                            </div>
                            <p className="text-base opacity-90 mb-2 font-medium">
                              {method.handle}
                            </p>
                            <p className="text-sm opacity-70 font-light tracking-wide">
                              {method.description}
                            </p>
                          </div>

                          <ArrowUpRight
                            className={`w-6 h-6 transition-all duration-700 ${
                              hoveredCard === index
                                ? "text-white translate-x-2 -translate-y-2"
                                : "text-gray-400"
                            }`}
                          />
                        </div>
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact Form */}
            <div
              ref={formRef}
              className="gsap-slide-right"
              style={{ opacity: 0, transform: "translateX(100px)" }}
            >
              <div className="mb-20">
                <div className="w-20 h-0.5 bg-black mb-8"></div>
                <h3 className="text-5xl md:text-6xl font-light mb-8 leading-tight text-black">
                  Send a message
                </h3>
                <p className="text-gray-600 text-xl leading-relaxed font-light">
                  Tell us about your vision. We'll respond within 24 hours with
                  insights and next steps.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="form-input">
                  <label
                    htmlFor="name"
                    className="block text-sm tracking-[0.2em] uppercase text-gray-500 mb-6 font-medium"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full text-2xl bg-transparent border-b-2 border-gray-200 focus:border-transparent outline-none py-6 transition-all duration-500 placeholder:text-gray-300 font-light"
                    placeholder="Your name"
                  />
                </div>

                <div className="form-input">
                  <label
                    htmlFor="email"
                    className="block text-sm tracking-[0.2em] uppercase text-gray-500 mb-6 font-medium"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full text-2xl bg-transparent border-b-2 border-gray-200 focus:border-transparent outline-none py-6 transition-all duration-500 placeholder:text-gray-300 font-light"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-input">
                  <label
                    htmlFor="message"
                    className="block text-sm tracking-[0.2em] uppercase text-gray-500 mb-6 font-medium"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full text-2xl bg-transparent border-b-2 border-gray-200 focus:border-transparent outline-none py-6 resize-none transition-all duration-500 placeholder:text-gray-300 font-light"
                    placeholder="Tell us about your project, timeline, and goals..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  className="magnetic-button group relative inline-flex items-center bg-black text-white px-16 py-8 hover:bg-gray-900 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-4 overflow-hidden"
                >
                  <motion.div
                    initial={{ x: -100 }}
                    animate={{ x: isSubmitting ? 0 : -100 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 bg-gray-800"
                  />

                  <span className="relative z-10 text-base tracking-[0.2em] uppercase mr-4 font-medium">
                    {isSubmitting ? "Sending" : "Send Message"}
                  </span>

                  <Send
                    className={`relative z-10 w-5 h-5 transition-transform duration-500 ${
                      isSubmitting
                        ? "animate-pulse"
                        : "group-hover:translate-x-2"
                    }`}
                  />
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 md:px-16 lg:px-24 py-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center"
          >
            <div>
              <p className="text-3xl font-light mb-3 text-black">
                Ready to begin?
              </p>
              <p className="text-gray-600 text-lg font-light">
                We're excited to hear your story.
              </p>
            </div>

            <div className="mt-12 md:mt-0 text-right">
              <p className="text-sm text-gray-500 font-medium tracking-wide">
                © 2025 Studio
              </p>
              <p className="text-xs text-gray-400 mt-2 font-light">
                Crafting digital experiences
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;
