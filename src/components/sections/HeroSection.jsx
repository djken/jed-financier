'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Star, CheckCircle } from 'lucide-react';
import { heroFeatures } from '@/lib/data';
import { scrollToSection } from '@/lib/utils';
import Image from 'next/image';

export default function HeroSection({ heroY, heroOpacity }) {
  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Enhanced Background with Animations */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/images/01-bg-hero.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-gray-00/85 to-indigo-900/900" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-orange-500/20 to-pink-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/15 to-purple-600/15 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-r from-emerald-400/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <motion.div 
        style={{ y: heroY, opacity: heroOpacity }} 
        className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center">
            
            {/* Main Content */}
            <motion.div className="w-full flex flex-col items-center text-center space-y-12 text-white">
              
              {/* Enhanced Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-xl px-6 py-4 rounded-2xl text-sm font-semibold border border-white/30 shadow-2xl"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full animate-pulse" />
                  <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                    CPA certifiée • Service partout au Québec
                  </span>
                </div>
                <div className="flex items-center space-x-1 ml-3 pl-3 border-l border-white/30">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
              </motion.div>

              {/* Enhanced Title */}
              <motion.div className="space-y-6">
                <motion.h1 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                  className="text-4xl sm:text-4xl lg:text-4xl xl:text-6xl font-bold leading-tight"
                >
                  Prenez contrôle{' '}
                  <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                    de vos finances
                  </span>
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className="text-xl sm:text-2xl lg:text-3xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
                >
                  Faites faire vos impôts par une professionnelle certifiée CPA pour{' '}
                  <span className="font-semibold text-orange-300">maximiser vos gains</span> dès aujourd'hui !
                </motion.p>
              </motion.div>

              {/* Modern Feature Cards */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="w-full flex justify-center mb-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
                  {heroFeatures.map((feature, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
                      whileHover={{ 
                        scale: 1.02, 
                        y: -8,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                      className="group relative overflow-hidden"
                    >
                      {/* Card Background Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 group-hover:border-orange-400/50 transition-all duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      
                      {/* Card Content */}
                      <div className="relative flex items-center space-x-6 p-8 z-10">
                        <div className="relative">
                          <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 ring-4 ring-white/30 group-hover:ring-orange-400/50 transition-all duration-500 shadow-2xl">
                            <Image
                              src={feature.imageUrl}
                              alt={feature.title}
                              width={96}
                              height={96}
                              className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                            <CheckCircle className="w-5 h-5 text-white" />
                          </div>
                        </div>
                        <div className="flex-1 text-left">
                          <h3 className="font-bold text-2xl mb-3 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                            {feature.title}
                          </h3>
                          <p className="text-lg text-blue-100 leading-relaxed">
                            {feature.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Enhanced CTA Section - FIXED VISIBILITY */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, type: "spring" }}
                className="space-y-8 pt-8 w-full relative z-20"
              >
                {/* Enhanced CTA Buttons - FIXED POSITIONING */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full">
                  <motion.button 
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 20px 40px rgba(249, 115, 22, 0.4)"
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollToSection('contact')}
                    className="relative bg-gradient-to-r from-orange-500 via-pink-600 to-purple-700 text-white px-12 py-6 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-orange-500/40 flex items-center justify-center space-x-4 transition-all duration-300 group overflow-hidden min-w-[280px]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    <span className="relative">Prendre rendez-vous gratuit</span>
                    <ArrowRight size={28} className="relative group-hover:translate-x-1 transition-transform" />
                  </motion.button>

                  <motion.button 
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgba(255, 255, 255, 0.15)"
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => scrollToSection('services')}
                    className="relative border-2 border-white/50 text-white px-12 py-6 rounded-2xl font-bold text-xl backdrop-blur-xl hover:border-white/80 flex items-center justify-center space-x-4 transition-all duration-300 group min-w-[240px] z-20"
                  >
                    <span>Découvrir nos services</span>
                    <ChevronDown size={28} className="animate-bounce group-hover:animate-none group-hover:translate-y-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}