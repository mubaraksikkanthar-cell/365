import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Mail, Phone, Linkedin, Briefcase, Code, Database, BookOpen, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import ParticleBackground from '../components/ParticleBackground';

export default function PortfolioPetchKumar() {
  const frontendTools = [
    { name: 'HTML', icon: Code },
    { name: 'CSS', icon: Code },
    { name: 'JavaScript', icon: Code },
    { name: 'React.js', icon: Code }
  ];

  const backendTools = [
    { name: 'Node.js', icon: Database },
    { name: 'Python', icon: Database },
    { name: 'MySQL', icon: Database },
    { name: 'MongoDB', icon: Database }
  ];

  const languages = ['Tamil', 'English'];

  const education = [
    { level: 'Secondary', institution: 'S.S.V.M.H.S', year: '2019' },
    { level: 'Higher Secondary', institution: 'S.S.V.M.H.S', year: '2021' },
    { level: 'UnderGraduate', institution: 'B.S.A Crescent University', year: '2024' },
    { level: 'PostGraduate', institution: 'B.S.A Crescent University', year: 'Pursuing' }
  ];

  const aboutPoints = [
    'Specialized in building modern, responsive web applications with cutting-edge technologies',
    'Expert in both frontend and backend development for full-stack solutions',
    'Strong focus on performance optimization and scalable architectures',
    'Proficient in creating RESTful APIs and database design',
    'Passionate about clean code and best development practices'
  ];

  return (
    <div className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F1F5F9] to-white">
      <ParticleBackground />

      <div className="relative max-w-7xl mx-auto">
        <Link to={createPageUrl('Team')}>
          <Button variant="outline" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Team
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68e149243e74b572ed03942b/fc70520c0_kaif.png"
            alt="Petch Kumar"
            className="w-32 h-32 rounded-full mx-auto mb-6 shadow-2xl border-4 border-white"
          />
          <h1 className="text-5xl font-bold text-[#334155] mb-4">
            Petch Kumar's <span className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-2">Web Development</p>
        </motion.div>

        {/* FreeLancer Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white shadow-2xl border-none p-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-3xl font-bold mb-2">FreeLancer</h2>
                <p className="text-white/90 text-lg">Since 2025</p>
              </div>
              <Briefcase className="w-16 h-16 text-white/30" />
            </div>
          </Card>
        </motion.div>

        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-none p-8">
            <h3 className="text-2xl font-bold text-[#334155] mb-6">About the Role</h3>
            <ul className="space-y-4">
              {aboutPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#2563EB] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-600 leading-relaxed">{point}</p>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Frontend Tools */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-none p-6">
              <h3 className="text-xl font-bold text-[#334155] mb-6 flex items-center gap-2">
                <Code className="w-6 h-6 text-[#2563EB]" />
                Frontend
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {frontendTools.map((tool, index) => (
                  <div key={index} className="flex flex-col items-center gap-3 p-4 bg-gradient-to-br from-[#F1F5F9] to-white rounded-xl border border-[#38BDF8]/20 hover:border-[#2563EB]/50 transition-all">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#38BDF8] rounded-lg flex items-center justify-center">
                      <tool.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-[#334155] text-center">{tool.name}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Backend Tools */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-none p-6">
              <h3 className="text-xl font-bold text-[#334155] mb-6 flex items-center gap-2">
                <Database className="w-6 h-6 text-[#38BDF8]" />
                Backend
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {backendTools.map((tool, index) => (
                  <div key={index} className="flex flex-col items-center gap-3 p-4 bg-gradient-to-br from-[#F1F5F9] to-white rounded-xl border border-[#38BDF8]/20 hover:border-[#2563EB]/50 transition-all">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#38BDF8] to-[#2563EB] rounded-lg flex items-center justify-center">
                      <tool.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-[#334155] text-center">{tool.name}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Languages */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-none p-6">
              <h3 className="text-xl font-bold text-[#334155] mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-[#2563EB]" />
                Languages
              </h3>
              <div className="flex flex-wrap gap-3">
                {languages.map((lang, index) => (
                  <div key={index} className="px-6 py-3 bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white rounded-full font-medium shadow-lg">
                    {lang}
                  </div>
                ))}
              </div>
            </Card>

            {/* Projects */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-none p-6">
              <h3 className="text-xl font-bold text-[#334155] mb-6">Projects</h3>
              <p className="text-gray-600 mb-6">
                Explore my web development projects and see how I build powerful full-stack applications.
              </p>
              <Link to={createPageUrl('Services') + '?category=Web Development'}>
                <Button className="w-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] hover:from-[#1d4ed8] hover:to-[#0ea5e9] text-white py-6 text-lg rounded-xl shadow-lg">
                  Dive In
                </Button>
              </Link>
            </Card>
          </div>

   {/* Right Column - Education */}
   <div className="lg:flex-1 space-y-8">
     <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-none p-6 h-full">
       <h3 className="text-xl font-bold text-[#334155] mb-6 flex items-center gap-2">
         <GraduationCap className="w-6 h-6 text-[#2563EB]" />
         Education
       </h3>
       <div className="space-y-6 relative h-full">
         {education.map((edu, index) => (
           <div key={index} className="relative pl-8 pb-6 border-l-2 border-[#38BDF8]/30 last:pb-0">
             {/* Timeline Dot */}
             <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 bg-gradient-to-br from-[#2563EB] to-[#38BDF8] rounded-full" />
             {/* Card */}
             <div className="bg-gradient-to-br from-[#F1F5F9] to-white p-4 rounded-lg border border-[#38BDF8]/20">
               <p className="font-bold text-[#2563EB] mb-1">{edu.level}</p>
               <p className="text-[#334155] font-medium">{edu.institution}</p>
               <p className="text-sm text-gray-500 mt-1">{edu.year}</p>
             </div>
           </div>
         ))}
       </div>
     </Card>
   </div>
 </div>
 
        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-br from-white to-[#F1F5F9] shadow-xl border-none p-8">
            <h3 className="text-2xl font-bold text-[#334155] mb-6">Contact Details</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <a
                href="mailto:mmayandikumar@gmail.com"
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#38BDF8]/20 hover:border-[#2563EB]/50 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#38BDF8] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-[#334155] text-sm break-all">mmayandikumar@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+917305373049"
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#38BDF8]/20 hover:border-[#2563EB]/50 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#38BDF8] to-[#2563EB] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium text-[#334155]">+91 73053 73049</p>
                </div>
              </a>

              <a
                href="http://linkedin.com/in/thepetchikumar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#38BDF8]/20 hover:border-[#2563EB]/50 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#38BDF8] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Linkedin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">LinkedIn</p>
                  <p className="font-medium text-[#334155] text-sm">View Profile</p>
                </div>
              </a>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}