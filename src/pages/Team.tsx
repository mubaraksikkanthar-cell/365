
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Linkedin, Mail, Phone, Instagram, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import ParticleBackground from '../components/ParticleBackground';

export default function Team() {
  const teamMembers = [
    {
      name: 'Vicky',
      role: 'Graphic Designer ',
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68e149243e74b572ed03942b/5f9f0198b_vicky.png',
      about: 'Creating visually appealing designs that effectively communicate messages and ideas.',
      linkedin: 'https://www.linkedin.com/in/vicky-vallarasu-15897b36b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app ',
      email: 'vickydesigns47@gmail.com',
      phone: '+91 93842 44652',
      instagram: 'https://instagram.com/365natkal_official',
      portfolio: createPageUrl('PortfolioVicky')
    },
    {
      name: 'Mubarak',
      role: 'UI/UX Designer',
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68e16e0a353804f7b41c132b/04eb2cdff_Gemini_Generated_Image_9ecs1b9ecs1b9ecs.png',
      about: 'Creative designer specializing in user-centered design. Crafts beautiful, intuitive interfaces that users love.',
      linkedin: 'http://www.linkedin.com/in/mubaraksikkanthar',
      email: 'mubaraksikkanthar@gmail.com',
      phone: '+91 80727 86225',
      instagram: 'https://instagram.com/365natkal_official',
      portfolio: createPageUrl('PortfolioMubarak')
    },
    {
      name: 'Petchi Kumar',
      role: 'Web Developer',
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68e149243e74b572ed03942b/fc70520c0_kaif.png',
      about: 'Full-stack web developer building modern, responsive applications. Expert in both frontend and backend technologies.',
      linkedin: 'http://linkedin.com/in/thepetchikumar',
      email: 'petchkumar@365natkal.com',
      phone: '+91 73053 73049',
      instagram: 'https://instagram.com/365natkal_official',
      portfolio: createPageUrl('PortfolioPetchKumar')
    },
    {
      name: 'Nisar Basha',
      role: 'Mobile App Developer',
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68e1496eb9ab9d2a40d492f3/29478aa70_1757302570383.jpg',
      about: 'Mobile app developer creating powerful Android applications. Specializes in seamless user experiences and performance.',
      linkedin: 'https://www.linkedin.com/in/iamnisarbasha',
      email: 'kaadharnisar@gmail.com',
      phone: '+91 80724 76621',
      instagram: 'https://instagram.com/365natkal_official',
      portfolio: createPageUrl('PortfolioNisar')
    }
  ];

  return (
    <div className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F1F5F9] to-white">
      <ParticleBackground />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-[#334155] mb-6">
            Meet Our <span className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-transparent">Team</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto italic">
            "Talent wins games, but teamwork wins championships. Together, we create digital masterpieces."
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-none shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2563EB] via-[#2563EB]/50 to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                    <p className="text-white/90 text-lg">{member.role}</p>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">{member.about}</p>

                  {/* Portfolio Link */}
                  <Link to={member.portfolio}>
                    <Button 
                      variant="outline" 
                      className="w-full mb-4 border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-all duration-300 font-semibold"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Full Portfolio
                    </Button>
                  </Link>

                  {/* Social Links */}
                  <div className="flex justify-center gap-3">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-[#2563EB]/10 rounded-full hover:bg-[#2563EB] hover:text-white transition-all duration-300 text-[#2563EB]"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="p-3 bg-[#38BDF8]/10 rounded-full hover:bg-[#38BDF8] hover:text-white transition-all duration-300 text-[#38BDF8]"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                    <a
                      href={`tel:${member.phone}`}
                      className="p-3 bg-[#2563EB]/10 rounded-full hover:bg-[#2563EB] hover:text-white transition-all duration-300 text-[#2563EB]"
                    >
                      <Phone className="w-5 h-5" />
                    </a>
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-[#38BDF8]/10 rounded-full hover:bg-[#38BDF8] hover:text-white transition-all duration-300 text-[#38BDF8]"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
