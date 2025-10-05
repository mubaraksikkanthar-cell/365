
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Zap, Rocket, Target, ArrowRight } from "lucide-react";
import ParticleBackground from "../components/ParticleBackground";
import StatCounter from "../components/StatCounter";

export default function Home() {
  const values = [
    {
      icon: Zap,
      title: "Innovation-First Approach",
      description: "Cutting-edge solutions that push boundaries"
    },
    {
      icon: Rocket,
      title: "Lightning-Fast Delivery",
      description: "Speed without compromising quality"
    },
    {
      icon: Target,
      title: "Results-Driven Strategy",
      description: "Measurable outcomes that matter"
    }
  ];

  const stats = [
    { value: 50, suffix: "+", label: "Projects Delivered" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
    { value: 24, suffix: "/7", label: "Support Available" }
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F1F5F9] via-[#38BDF8]/10 to-[#2563EB]/10">
        <ParticleBackground />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-12 bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent animate-gradient leading-tight">
            Transform Your Digital Vision
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#334155] mb-8">
            Into Reality with 365 Natkal
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#334155]/80 max-w-3xl mx-auto mb-12 leading-relaxed px-4">
            "Innovation is not about saying yes to everything. It's about saying no to all but the most crucial features."
          </p>

          <Link to={createPageUrl("Services")}>
            <Button className="bg-[#2563EB] hover:bg-[#38BDF8] text-white px-8 py-6 text-lg rounded-full shadow-2xl shadow-blue-500/50 transform hover:scale-105 transition-all duration-300">
              Explore Our Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index}
                className="p-8 border-none shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br from-white to-[#F1F5F9]"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#38BDF8] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#334155] mb-3">{value.title}</h3>
                <p className="text-[#334155]/70 leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#2563EB] to-[#38BDF8] overflow-hidden">
        <ParticleBackground />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <Card 
                key={index}
                className="p-8 text-center bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-5xl sm:text-6xl font-bold text-white mb-4">
                  <StatCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-lg text-white/90 font-medium">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-[#334155] mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-[#334155]/70 mb-8">
            Let's bring your ideas to life together
          </p>
          <Link to={createPageUrl("Contact")}>
            <Button className="bg-[#38BDF8] hover:bg-[#2563EB] text-white px-10 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300">
              Get In Touch
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}
