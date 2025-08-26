"use client";

import { AnimatedList } from "@/components/magicui/animated-list";
import { cn } from "@/lib/utils";

const reasons = [
  {
    name: "Expert Developers",
    description:
      "A team of skilled engineers building scalable and modern solutions.",
    icon: "👨‍💻",
    color: "#1E86FF",
  },
  {
    name: "Agile Process",
    description:
      "We follow agile methodologies to deliver fast and adapt quickly.",
    icon: "⚡",
    color: "#FFB800",
  },
  {
    name: "Cutting-Edge Tech",
    description: "Leveraging the latest frameworks and cloud technologies.",
    icon: "🚀",
    color: "#00C9A7",
  },
  {
    name: "Client-Centric",
    description:
      "We put client needs first and maintain transparent communication.",
    icon: "🤝",
    color: "#FF3D71",
  },
  {
    name: "Full-Cycle Support",
    description:
      "From idea to deployment — and beyond with continuous support.",
    icon: "🔄",
    color: "#7C3AED",
  },
];

const ReasonCard = ({ name, description, icon, color }) => {
  return (
    <figure
      className={cn(
        "relative mx-auto min-h-fit w-full max-w-[450px] cursor-pointer overflow-hidden rounded-2xl p-5",
        "transition-all duration-200 ease-in-out hover:scale-[103%]",
        "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        "transform-gpu dark:bg-transparent dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]"
      )}
    >
      <div className="flex flex-row items-center gap-4">
        <div
          className="flex size-12 items-center justify-center rounded-2xl"
          style={{ backgroundColor: color }}
        >
          <span className="text-xl">{icon}</span>
        </div>
        <div className="flex flex-col overflow-hidden">
          <figcaption className="text-lg font-semibold dark:text-white">
            {name}
          </figcaption>
          <p className="text-sm font-normal text-gray-600 dark:text-white/60">
            {description}
          </p>
        </div>
      </div>
    </figure>
  );
};

export function WhyChooseUs({ className }) {
  return (
    <section className="w-full py-24 flex flex-col items-center bg-background">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-14">
        Why Choose <span className="text-blue-600">Skyline?</span>
      </h2>

      <div
        className={cn(
          "relative flex h-[500px] w-full max-w-5xl flex-col overflow-hidden p-4",
          className
        )}
      >
        <AnimatedList>
          {reasons.map((item, idx) => (
            <ReasonCard {...item} key={idx} />
          ))}
        </AnimatedList>

        {/* Gradient fade effect at bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background"></div>
      </div>
    </section>
  );
}
