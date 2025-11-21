// components/sections/ContactSection.jsx

'use client';

import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import ContactForm from '../ui/ContactForm';
import { contactInfo } from '@/lib/data';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold text-blue-800 mb-12 sm:mb-16 mt-8"
        >
          Contactez <span className="text-orange-500">Nous</span>
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 sm:gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 mb-6">
            Parlons de votre <span className="text-orange-600">avenir financier</span>
          </h2>
          <p className="text-blue-600 text-base sm:text-lg mb-8 sm:mb-10">
            Consultations en ligne partout au Québec • Réponse sous 24h
          </p>

          <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
            <a 
              href={`tel:${contactInfo.phone}`}
              aria-label={`Call ${contactInfo.phoneDisplay}`}
              className="flex items-center space-x-4 bg-white p-4 sm:p-6 rounded-xl shadow-sm hover:shadow-md transition border border-blue-100 hover:border-orange-200 w-full"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="text-white" size={20} />
              </div>
              <div>
                <p className="font-bold text-lg sm:text-xl text-blue-800">{contactInfo.phoneDisplay}</p>
                <p className="text-blue-600 text-sm sm:text-base">Appel direct</p>
              </div>
            </a>
            
            <a 
              href={`mailto:${contactInfo.email}`}
              aria-label={`Email ${contactInfo.email}`}
              className="flex items-center space-x-4 bg-white p-4 sm:p-6 rounded-xl shadow-sm hover:shadow-md transition border border-blue-100 hover:border-orange-200 w-full"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="text-white" size={20} />
              </div>
              <div>
                <p className="font-bold text-lg sm:text-xl text-blue-800">{contactInfo.email}</p>
                <p className="text-blue-600 text-sm sm:text-base">Réponse sous 24h</p>
              </div>
            </a>
          </div>

          <div className="p-4 sm:p-6 bg-orange-50 rounded-xl border border-orange-100">
            <h3 className="font-bold text-lg mb-3 text-blue-800">Nos horaires</h3>
            <div className="space-y-2 text-blue-600 text-sm sm:text-base">
              {contactInfo.hours.map((schedule, index) => (
                <div key={index} className="flex justify-between">
                  <span>{schedule.day}:</span>
                  <span className="font-medium">{schedule.time}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* FROZEN CONTACT FORM */}
        <div className="mt-10 lg:mt-0 w-full pointer-events-none opacity-50">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
