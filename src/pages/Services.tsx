 
import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Palette, Code, Smartphone, Image, Sparkles,
  Monitor, Layout, ShoppingCart, Gamepad2, GraduationCap,
  Video, Megaphone, FileText, Box, CreditCard, Gift,
  Bot, Lightbulb, User, ShoppingBag, Figma
} from "lucide-react";
import ParticleBackground from "../components/ParticleBackground";
import uiuxImage from "@/assets/service-uiux.jpg";
import webImage from "@/assets/service-web.jpg";
import mobileImage from "@/assets/service-mobile.jpg";
import graphicImage from "@/assets/service-graphic.jpg";

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedService, setExpandedService] = useState(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
      setSelectedCategory(category);
      setExpandedService(category);
    }
  }, []);

  const categories = ["All", "UI/UX Design", "Web Development", "Mobile App Development", "Graphic Design"]; // 'Others' category removed

  const services = {
    "UI/UX Design": {
      icon: Figma,
      color: "from-purple-500 to-pink-500",
      image: uiuxImage,
        subServices: [
        { name: "UI/UX Design", icon: Figma },
        { name: "Wireframing", icon: Monitor },
        { name: "AI Works", icon: Bot }, // Changed icon to Bot
        { name: "Color Theory", icon: Palette },
        { name: "Brand Naming", icon: Lightbulb }, // Changed icon to Lightbulb
      ]
    },
    "Web Development": {
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      image: webImage,
      subServices: [
        { name: "Static Web Design", icon: FileText },
        { name: "Dynamic Web Design", icon: Code },
        { name: "Single Page", icon: Layout }, // Changed icon to Layout for Single Page
        { name: "E-commerce", icon: ShoppingCart }
      ]
    },
    "Mobile App Development": {
      icon: Smartphone,
      color: "from-green-500 to-emerald-500",
      image: mobileImage,
      subServices: [
        { name: "Native App", icon: Smartphone },
        { name: "Web App", icon: Monitor },
        { name: "E-commerce", icon: ShoppingCart },
        { name: "Gaming", icon: Gamepad2 },
        { name: "Education", icon: GraduationCap }
      ]
    },
    "Graphic Design": {
      icon: Image,
      color: "from-orange-500 to-red-500",
      image: graphicImage,
      subServices: [
        { name: "Video Editing", icon: Video },
        { name: "Advertisements", icon: Megaphone },
        { name: "Banner/Flex", icon: Image },
        { name: "3D Model", icon: "3D" }, // Placeholder icon as string "3D"
        { name: "Poster", icon: FileText },
        { name: "Logo Design", icon: User }, // Changed icon to User
        { name: "Business Card", icon: CreditCard },
        { name: "Brochure", icon: FileText },
        { name: "Pamphlet", icon: FileText },
        { name: "Menu Card", icon: FileText },
        { name: "Invitation", icon: FileText },
        { name: "Color Grading", icon: Palette },
        { name: "Product Post", icon: Box }, // Changed icon to Box
        { name: "Product Packing", icon: Box },
        { name: "Product Design", icon: Box },
        { name: "Paper Bags", icon: ShoppingBag }, // Changed icon to ShoppingBag
        { name: "Vinyl Sticker", icon: FileText } // Changed icon to FileText
      ]
    }
    // "Others" category removed
  };

  const filteredServices = selectedCategory === "All" 
    ? Object.keys(services) 
    : [selectedCategory];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#F1F5F9] to-white">
      <ParticleBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-xl text-[#334155]/80 max-w-2xl mx-auto">
            "Excellence is not a destination; it is a continuous journey that never ends."
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Badge
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer px-6 py-3 text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-[#2563EB] text-white shadow-lg shadow-blue-500/30 scale-105"
                  : "bg-white text-[#334155] hover:bg-[#38BDF8]/10 border-2 border-[#38BDF8]/20"
              }`}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((serviceName) => {
            const service = services[serviceName];
            const ServiceIcon = service.icon;
            const isExpanded = expandedService === serviceName;

            return (
              <Card 
                key={serviceName}
                className={`overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer ${
                  isExpanded ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
                onClick={() => setExpandedService(isExpanded ? null : serviceName)}
              >
                {/* Service Image Header */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={serviceName}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-80`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <ServiceIcon className="w-16 h-16 mx-auto mb-4" />
                      <h3 className="text-3xl font-bold">{serviceName}</h3>
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-6 bg-white">
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {service.subServices.map((subService, index) => {
                        const SubIcon = subService.icon;
                        return (
                          <div
                            key={index}
                            className="p-4 rounded-lg bg-gradient-to-br from-[#F1F5F9] to-white border border-[#38BDF8]/20 hover:border-[#2563EB]/50 hover:shadow-lg transition-all duration-300 group"
                          >
                            <div className={`w-10 h-10 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                {/* Placeholder method for string icon */}
                                {typeof SubIcon === "string" ? (
                                  <span className="text-white font-bold text-sm">{SubIcon}</span>
                                ) : (
                                  <SubIcon className="w-5 h-5 text-white" />
                                )}
                              </div>
                              <span className="text-sm font-medium text-[#334155]">
                                {subService.name}
                              </span>
                            </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {!isExpanded && (
                  <div className="p-4 bg-white">
                    <p className="text-sm text-[#334155]/70 text-center font-medium">
                      Click to explore {service.subServices.length} services →
                    </p>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
