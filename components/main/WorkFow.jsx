// "use client";

// import {
//   AnimatedSpan,
//   Terminal,
//   TypingAnimation,
// } from "@/components/magicui/terminal";

// export function ProcessWorkflow() {
//   return (
//     <div className="flex flex-col h-full w-full">
//       {/* Section Title */}
//       <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-6">
//         Our Process & Workflow
//       </h2>

//       {/* Terminal Section */}
//       <div className="flex-1 flex items-stretch justify-center">
//         <Terminal className="w-full h-full text-xl md:text-2xl p-6 rounded-2xl shadow-xl">
//           <TypingAnimation>&gt; skyline start project</TypingAnimation>

//           <AnimatedSpan className="text-green-500">
//             <span>✔ Step 1: Discovery & Requirement Gathering</span>
//           </AnimatedSpan>

//           <AnimatedSpan className="text-green-500">
//             <span>✔ Step 2: UI/UX Design & Prototyping</span>
//           </AnimatedSpan>

//           <AnimatedSpan className="text-green-500">
//             <span>✔ Step 3: Agile Development & Coding</span>
//           </AnimatedSpan>

//           <AnimatedSpan className="text-green-500">
//             <span>✔ Step 4: Testing & Quality Assurance</span>
//           </AnimatedSpan>

//           <AnimatedSpan className="text-green-500">
//             <span>✔ Step 5: Deployment & Launch</span>
//           </AnimatedSpan>

//           <AnimatedSpan className="text-green-500">
//             <span>✔ Step 6: Ongoing Support & Maintenance</span>
//           </AnimatedSpan>

//           <TypingAnimation className="text-blue-400">
//             Skyline Process Completed Successfully 🚀
//           </TypingAnimation>
//         </Terminal>
//       </div>
//     </div>
//   );
// }
"use client";

import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/magicui/terminal";
import { cn } from "@/lib/utils";
import { AnimatedList } from "../magicui/animated-list";

// Reasons for WhyChooseUs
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

const ReasonCard = ({ name, description, icon, color }) => (
  <figure
    className={cn(
      "relative w-full cursor-pointer overflow-hidden rounded-2xl p-5 mb-4",
      "transition-all duration-200 ease-in-out hover:scale-[103%]",
      "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
      "transform-gpu dark:bg-transparent dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]"
    )}
  >
    <div className="flex items-center gap-4">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-2xl"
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

export function WorkflowAndWhyChooseUs() {
  return (
    <section className="w-full bg-background py-24">
      <div className="container mx-auto flex flex-col md:flex-row items-stretch gap-12">
        {/* Left: Process Workflow */}
        <div className="flex-1 flex flex-col h-full">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-6">
            Our Process & Workflow
          </h2>
          <div className="flex-1 flex items-stretch justify-center">
            <Terminal className="w-full h-full text-xl md:text-2xl p-6 rounded-2xl shadow-xl">
              <TypingAnimation>&gt; skyline start project</TypingAnimation>

              <AnimatedSpan className="text-green-500">
                <span>✔ Step 1: Discovery & Requirement Gathering</span>
              </AnimatedSpan>

              <AnimatedSpan className="text-green-500">
                <span>✔ Step 2: UI/UX Design & Prototyping</span>
              </AnimatedSpan>

              <AnimatedSpan className="text-green-500">
                <span>✔ Step 3: Agile Development & Coding</span>
              </AnimatedSpan>

              <AnimatedSpan className="text-green-500">
                <span>✔ Step 4: Testing & Quality Assurance</span>
              </AnimatedSpan>

              <AnimatedSpan className="text-green-500">
                <span>✔ Step 5: Deployment & Launch</span>
              </AnimatedSpan>

              <AnimatedSpan className="text-green-500">
                <span>✔ Step 6: Ongoing Support & Maintenance</span>
              </AnimatedSpan>

              <TypingAnimation className="text-blue-400">
                Skyline Process Completed Successfully 🚀
              </TypingAnimation>
            </Terminal>
          </div>
        </div>

        {/* Right: Why Choose Us */}
        <div className="flex-1 flex flex-col h-full">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-6">
            Why Choose <span className="text-blue-600">Skyline?</span>
          </h2>
          <div className="flex-1 overflow-auto">
            <AnimatedList>
              {reasons.map((item, idx) => (
                <ReasonCard {...item} key={idx} />
              ))}
            </AnimatedList>
          </div>
        </div>
      </div>
    </section>
  );
}
