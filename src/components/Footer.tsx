import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Mail, Phone, Instagram, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#334155] to-[#1E293B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quote Section */}
        <div className="text-center mb-12 py-8 border-b border-white/20">
          <p className="text-lg md:text-xl italic text-white/90 max-w-4xl mx-auto leading-relaxed">
            "Success is not final, failure is not fatal: it is the courage to continue that counts. At 365 Natkal, we bring that courage to every project we undertake."
          </p>
        </div>

        <div className="mt-8 pt-8 text-center">
          <p className="text-white/70">
            &copy; {new Date().getFullYear()} 365 Natkal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
