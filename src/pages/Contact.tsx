
import React from "react";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Instagram, MapPin } from "lucide-react";
import ParticleBackground from "../components/ParticleBackground";

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "365natkalofficial@gmail.com",
      link: "mailto:365natkalofficial@gmail.com",
      color: "from-[#2563EB] to-[#38BDF8]"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91 80727 86225\n+91 93842 44652",
      link: "tel:+918072786225",
      color: "from-[#2563EB] to-[#38BDF8]"
    },
    {
      icon: Instagram,
      title: "Instagram",
      content: "@365natkal_official",
      link: "https://instagram.com/365natkal_official",
      color: "from-[#2563EB] to-[#38BDF8]"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "Pallavaram, Chennai, Tamil Nadu",
      link: null,
      color: "from-[#2563EB] to-[#38BDF8]"
    }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#F1F5F9] to-white">
      <ParticleBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl text-[#334155]/80 max-w-2xl mx-auto">
            "The only way to do great work is to love what you do."
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const InfoIcon = info.icon;
            const content = info.link ? (
              <a
                href={info.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {info.content}
              </a>
            ) : (
              info.content
            );

            return (
              <Card 
                key={index}
                className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className={`p-6 bg-gradient-to-br ${info.color}`}>
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                    <InfoIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{info.title}</h3>
                </div>
                <div className="p-6 bg-white">
                  <p className="text-[#334155] font-medium whitespace-pre-line">
                    {content}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Map */}
        <Card className="overflow-hidden border-none shadow-2xl">
          <div className="h-[500px] w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62203.41775843935!2d80.11895684863281!3d12.967399999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f3a51d0b7fb%3A0x2dbbb3d650b8b8c7!2sPallavaram%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="365 Natkal Location - Pallavaram, Chennai"
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
