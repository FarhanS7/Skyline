"use client";
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", icon: Github, href: "https://github.com/skyline" },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com/company/skyline",
    },
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://instagram.com/skyline",
    },
  ];

  const contactInfo = [
    { icon: Mail, text: "hello@skyline.dev", href: "mailto:hello@skyline.dev" },
    { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
    { icon: MapPin, text: "San Francisco, CA", href: "#" },
  ];

  return (
    <footer className="w-full bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row justify-between gap-12">
        {/* Brand & Contact */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-black font-bold text-lg">S</span>
            </div>
            <span className="text-2xl font-bold">Skyline</span>
          </div>

          <p className="text-gray-300 max-w-sm">
            We craft modern digital experiences with clean design and top-notch
            technology.
          </p>

          <div className="flex flex-col gap-2">
            {contactInfo.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200"
              >
                <item.icon className="w-4 h-4" />
                <span className="text-sm">{item.text}</span>
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 mt-4">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white hover:bg-gray-800 transition-colors duration-200"
                aria-label={social.name}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h3 className="text-sm font-semibold uppercase text-gray-400 mb-3">
              Company
            </h3>
            <ul className="space-y-2">
              {["About Us", "Team", "Careers", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white text-sm flex items-center gap-1"
                  >
                    {item} <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase text-gray-400 mb-3">
              Services
            </h3>
            <ul className="space-y-2">
              {[
                "Web Development",
                "Mobile Apps",
                "UI/UX Design",
                "Consulting",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white text-sm flex items-center gap-1"
                  >
                    {item} <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 py-6 text-center text-gray-400 text-sm">
        © {currentYear} Skyline. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
