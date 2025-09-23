"use client";
import { Code, Star, Users, Zap } from "lucide-react";
import { ArrowButton } from "../ui/ArrowButton";

const CTASection = () => {
  const handleStartProject = () => {
    console.log("Start project clicked!");
    // Add your navigation logic here
  };

  const handleScheduleCall = () => {
    console.log("Schedule call clicked!");
    // Add your scheduling logic here
  };

  const features = [
    {
      icon: <Code className="w-5 h-5" />,
      title: "Modern Tech Stack",
      description: "Latest frameworks and technologies",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Lightning Fast",
      description: "Optimized for speed and performance",
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Expert Team",
      description: "Seasoned developers and designers",
    },
  ];

  const testimonials = [
    "Exceptional quality and attention to detail",
    "Delivered on time and exceeded expectations",
    "Professional team with great communication",
  ];

  return (
    <section className="relative py-24 lg:py-32  overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 " />
      <div className="absolute top-0 right-0 w-72 h-72  rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 left-0 w-96 h-96  rounded-full blur-3xl opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-medium mb-8">
            <Star className="w-4 h-4 fill-current" />
            <span>Ready to Transform Your Vision?</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Let's Build Something
            <span className="block bg-gradient-to-r from-gray-900 via-gray-600 to-gray-800 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Partner with AutoZen Dev to create cutting-edge digital solutions
            that drive results. From concept to deployment, we're with you every
            step of the way.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <ArrowButton
              text="Start Your Project"
              onClick={handleStartProject}
              width="64"
              bgPrimaryColor="#000000"
              bgSecondaryColor="#FFFFFF"
              textPrimaryColor="#FFFFFF"
              textSecondaryColor="#000000"
              className="px-8 py-4 rounded-xl font-semibold text-lg border-2 border-black shadow-lg hover:shadow-xl transition-shadow duration-300"
            />

            <ArrowButton
              text="Schedule a Call"
              onClick={handleScheduleCall}
              width="60"
              bgPrimaryColor="#FFFFFF"
              bgSecondaryColor="#000000"
              textPrimaryColor="#000000"
              textSecondaryColor="#FFFFFF"
              className="px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-300 hover:border-black transition-colors duration-300"
            />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-white mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Social Proof */}
      </div>
    </section>
  );
};

export default CTASection;
