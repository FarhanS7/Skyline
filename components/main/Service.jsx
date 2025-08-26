"use client";

import { CalendarIcon, FileTextIcon } from "@radix-ui/react-icons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BellIcon, Share2Icon } from "lucide-react";
import { useEffect, useRef } from "react";

import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { Marquee } from "@/components/magicui/marquee";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
// import AnimatedBeamMultipleOutputDemo from "../ui/shadcn-io/animated-beam-multiple-output-demo";
// import AnimatedListDemo from "../ui/shadcn-io/animated-list-demo";

gsap.registerPlugin(ScrollTrigger);

const files = [
  {
    name: "bitcoin.pdf",
    body: "Bitcoin is a cryptocurrency invented in 2008 by an unknown person or group of people using the name Satoshi Nakamoto.",
  },
  {
    name: "finances.xlsx",
    body: "A spreadsheet or worksheet is a file made of rows and columns that help sort data, arrange data easily, and calculate numerical data.",
  },
  {
    name: "logo.svg",
    body: "Scalable Vector Graphics is an XML-based vector image format for 2D graphics with animation support.",
  },
  {
    name: "keys.gpg",
    body: "GPG keys encrypt/decrypt files and authenticate messages.",
  },
  {
    name: "seed.txt",
    body: "Seed phrases store info needed to recover Bitcoin funds.",
  },
];

const features = [
  {
    Icon: FileTextIcon,
    name: "Web Applications",
    description: "We build fast, scalable full-stack web apps.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: (
      <Marquee
        pauseOnHover
        className="absolute top-10 [--duration:20s] [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)]"
      >
        {files.map((f, idx) => (
          <figure
            key={idx}
            className={cn(
              "relative w-32 cursor-pointer overflow-hidden rounded-xl border p-4",
              "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
              "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
              "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none"
            )}
          >
            <figcaption className="text-sm font-medium dark:text-white">
              {f.name}
            </figcaption>
            <blockquote className="mt-2 text-xs">{f.body}</blockquote>
          </figure>
        ))}
      </Marquee>
    ),
  },
  {
    Icon: BellIcon,
    name: "Real-Time Features",
    description: "Add live chat, notifications, and more.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    // background: (
    //   <AnimatedListDemo className="absolute right-2 top-4 h-[300px] w-full scale-75 border-none transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)] group-hover:scale-90" />
    // ),
  },
  {
    Icon: Share2Icon,
    name: "API Integrations",
    description: "Connect with 100+ platforms and services.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    // background: (
    //   <AnimatedBeamMultipleOutputDemo className="absolute right-2 top-4 h-[300px] border-none transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)] group-hover:scale-105" />
    // ),
  },
  {
    Icon: CalendarIcon,
    name: "Scheduling Systems",
    description: "Custom booking & calendar integrations.",
    className: "col-span-3 lg:col-span-1",
    href: "#",
    cta: "Learn more",
    background: (
      <Calendar
        mode="single"
        selected={new Date(2022, 4, 11)}
        className="absolute right-0 top-10 origin-top scale-75 rounded-md border transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] group-hover:scale-90"
      />
    ),
  },
];

export default function ServicesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = gsap.utils.toArray(".bento-card");

    gsap.set(cards, { opacity: 0, y: 50 });

    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
      stagger: 0.15,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 lg:px-16 bg-white dark:bg-black"
    >
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          What We Do
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          From design to deployment, we handle everything. Explore our core
          services.
        </p>
      </div>

      <BentoGrid>
        {features.map((feature, idx) => (
          <BentoCard
            key={idx}
            {...feature}
            className={`bento-card ${feature.className}`}
          />
        ))}
      </BentoGrid>
    </section>
  );
}
