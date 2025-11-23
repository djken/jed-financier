'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Star, CheckCircle, ArrowRight } from 'lucide-react';
import ServiceCard from '../ui/ServiceCard';
import { services } from '@/lib/data';
import { scrollToSection } from '@/lib/utils';

export default function ServicesSection() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Main Background Image - Fixed path and styling */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: `url('/images/11-bg-writing.jpg')`, // Fixed path
          backgroundColor: '#f8fafc', // Fallback color
        }}
      />
      
      {/* Background Overlay for better readability */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]" />
      
      {/* Optional: Remove or reduce the gradient overlay if it's too strong */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-blue-50/80 to-indigo-100/70" /> */}
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-orange-500/5 to-pink-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-blue-500/8 to-purple-600/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-emerald-400/3 to-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.7, type: "spring" }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-500/10 to-pink-600/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-orange-500/20 mb-6"
          >
            <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-pink-600 rounded-full animate-pulse" />
            <span className="text-orange-700 font-semibold uppercase tracking-wider text-sm">
              Nos Services Professionnels
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="text-4xl sm:text-5xl lg:text-5xl font-bold mb-6"
          >
            Des solutions sur mesure{' '}
            <span className="bg-gradient-to-r from-orange-600 via-pink-600 to-purple-700 bg-clip-text text-transparent">
              pour chaque besoin
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-blue-600/90 max-w-3xl mx-auto leading-relaxed"
          >
            Nous offrons des services de qualité pour la gestion des impôts des particuliers et des entreprises à des tarifs abordables. Avec nous, vous bénéficiez de l'expertise d'un professionnel compétent et vous réalisez des économies significatives sur vos impôts.
          </motion.p>

          {/* Trust Indicators */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 mt-8"
          >
            {['Expertise CPA Certifiée', 'Résultats Garantis', 'Support Continu'].map((item, index) => (
              <div key={index} className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-200">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-blue-700 font-medium text-sm">{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced Services Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-8"
        >
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </motion.div>

        {/* Modern CTA Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-28 rounded-3xl overflow-hidden relative group"
        >
          {/* Background with Gradient Overlay */}
          <div className="absolute inset-0">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('/images/12-bg-consultation.jpg')`,
                backgroundColor: '#1e40af', // Fallback color
              }}
            />
            {/* Enhanced Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-purple-900/70 to-indigo-900/90" />
            {/* Animated Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </div>

          {/* Content */}
          <div className="relative z-10 py-20 px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-white/90 text-sm font-medium">Consultation Gratuite</span>
              </div>

              <h3 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                Pas sûr du service qu'il vous faut ?
              </h3>
              
              <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                Profitez d'une <span className="text-orange-300 font-semibold">consultation gratuite</span> avec notre CPA pour identifier la meilleure solution adaptée à votre situation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <motion.button 
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(249, 115, 22, 0.4)"
                  }} 
                  whileTap={{ scale: 0.98 }} 
                  onClick={() => scrollToSection('contact')}
                  className="bg-gradient-to-r from-blue-600 to-orange-600 hover:from-orange-600 hover:to-pink-700 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-orange-500/40 transition-all duration-300 inline-flex items-center space-x-3 group/btn"
                > 
                  {/* bg-gradient-to-r from-orange-500 to-pink-600 */}
                  <MessageCircle size={24} className="group-hover/btn:scale-110 transition-transform" />
                  <span>Réserver maintenant (gratuit)</span>
                  <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection('faq')}
                  className="border-2 border-white/50 text-white px-8 py-5 rounded-2xl font-bold text-lg backdrop-blur-md hover:bg-white/10 hover:border-white/80 transition-all duration-300"
                >
                  Voir nos FAQ
                </motion.button>
              </div>

              {/* Additional Trust Elements */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap justify-center gap-6 mt-10 text-white/80 text-sm"
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Aucun engagement</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Réponse sous 24h</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span>Expertise CPA garantie</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}