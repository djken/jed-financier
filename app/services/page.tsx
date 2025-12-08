"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useRouter } from "next/navigation";

// Types
interface SubService {
  id: string;
  title: string;
  description: string;
  features?: string[];
  price?: string;
}

interface Service {
  id: string;
  title: string;
  description?: string;
  subServices?: SubService[];
  icon?: string;
  category?: string;
  highlight?: string;
  gradient?: string;
  features?: string[];
}

// Background images (high-quality, professional)
const BACKGROUNDS = {
  hero: "/images/13-bg-services.jpg",
  services: "/images/14-bg-services.jpg",
  contact: "/images/15-bg-services.jpg",
};

const services: Service[] = [
  {
    id: "tax",
    title: "Services d'Impôts",
    icon: "📊",
    category: "Fiscalité",
    highlight: "À partir de 25$",
    gradient: "from-blue-600/20 to-purple-600/20",
    subServices: [
      {
        id: "individual",
        title: "Particuliers",
        description: "Service complet de préparation et soumission des déclarations d'impôts provinciales et fédérales.",
        features: [
          "Optimisation des déductions et crédits",
          "Déclaration électronique sécurisée",
          "Accompagnement personnalisé",
          "Support toute l'année"
        ],
        price: "25$"
      },
      {
        id: "business",
        title: "Entreprises",
        description: "Gestion fiscale complète pour PME et grandes entreprises.",
        features: [
          "Impôts corporatifs et TPS/TVQ",
          "Optimisation fiscale stratégique",
          "Conformité réglementaire",
          "Rapports financiers"
        ],
        price: "Sur devis"
      },
    ],
  },
  {
    id: "planning",
    title: "Planification Fiscale",
    icon: "📈",
    category: "Conseil",
    gradient: "from-emerald-500/20 to-cyan-500/20",
    description: "Accompagnement personnalisé pour sécuriser votre avenir financier avec des stratégies éprouvées.",
    features: [
      "Plan financier sur mesure",
      "Optimisation patrimoniale",
      "Gestion des risques",
      "Stratégies de retraite"
    ]
  },
  {
    id: "insurance",
    title: "Assurance Habitation",
    icon: "🏠",
    category: "Protection",
    gradient: "from-orange-500/20 to-red-500/20",
    description: "Solutions d'assurance habitation complètes en partenariat avec Industrielle Alliance.",
    features: [
      "Protection résidence et biens",
      "Couverture sur mesure",
      "Rabais exclusifs",
      "Service sinistres 24/7"
    ]
  },
  {
    id: "investments",
    title: "Épargne et Investissements",
    icon: "💰",
    category: "Croissance",
    gradient: "from-amber-500/20 to-yellow-500/20",
    description: "Stratégies d'investissement pour atteindre vos objectifs financiers à long terme.",
    features: [
      "REER avec avantages fiscaux",
      "REEE avec subventions",
      "CELI à l'abri de l'impôt",
      "Portefeuille diversifié"
    ]
  },
];

// Enhanced animations
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.23, 1, 0.32, 1]
    }
  }
};

const floatVariants: Variants = {
  initial: { y: 0 },
  float: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export default function ServicesPage() {
  const [openService, setOpenService] = useState<string | null>("tax");
  const [openSubService, setOpenSubService] = useState<string | null>("individual");
  const router = useRouter();

  // Navigation handlers
  const handleContactClick = () => {
    router.push('/contact');
  };

  const handleServicesClick = () => {
    // Scroll to services section
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFinalCTAClick = () => {
    router.push('/contact');
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section with Stunning Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${BACKGROUNDS.hero})` }}
        />
        
        {/* Animated Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-purple-900/30 to-orange-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/10 rounded-full"
              initial={{
                x: Math.random() * 100 + 'vw',
                y: Math.random() * 100 + 'vh',
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-8"
          >
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full shadow-2xl"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-green-400 rounded-full"
              />
              <span className="text-white font-semibold text-sm">
                CPA CERTIFIÉ • SERVICE PARTOUT AU QUÉBEC
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight"
            >
              <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
                VOTRE
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                SUCCÈS FINANCIER
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            >
              Expertise d'exception en comptabilité et fiscalité pour transformer 
              vos ambitions financières en réalité tangible.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
            >
              {/* Consultation Gratuite Button - Goes to Contact Page */}
              <motion.button
                onClick={handleContactClick}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-orange-600 hover:from-orange-600 hover:to-pink-700 text-white px-12 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-orange-500/25 transition-all cursor-pointer"
              >
                {/* bg-gradient-to-r from-orange-500 to-pink-600 bg-gradient-to-r from-orange-500 to-amber-500 text-white */}
                Consultation Gratuite
              </motion.button>

              {/* Nos Services Button - Scrolls to Services Section */}
              <motion.button
                onClick={handleServicesClick}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white/30 text-white px-12 py-4 rounded-2xl font-bold text-lg backdrop-blur-sm hover:bg-white/10 transition-all cursor-pointer"
              >
                Nos Services
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={floatVariants}
            initial="initial"
            animate="float"
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-3 bg-white/70 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section with Background - Added ID for anchor */}
      <section id="services-section" className="relative py-32 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${BACKGROUNDS.services})` }}
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-950/80" />
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(white 1px, transparent 1px),
                             linear-gradient(90deg, white 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block mb-6"
            >
              <span className="text-orange-400 font-bold text-lg tracking-widest uppercase">
                Nos Prestations
              </span>
            </motion.div>
            
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              Services{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                d'Exception
              </span>
            </h2>
            
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Une gamme complète de solutions financières sur mesure, 
              alliant innovation technologique et expertise humaine.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-700"
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Service Content */}
                <div className="relative z-10 p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="p-4 bg-white/10 rounded-2xl text-3xl backdrop-blur-sm border border-white/20"
                      >
                        {service.icon}
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {service.title}
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className="text-orange-400 text-sm font-semibold uppercase tracking-wide">
                            {service.category}
                          </span>
                          {service.highlight && (
                            <span className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-sm border border-orange-500/30">
                              {service.highlight}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setOpenService(openService === service.id ? null : service.id)}
                      className="p-3 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <motion.div
                        animate={{ rotate: openService === service.id ? 180 : 0 }}
                        className="text-white text-lg"
                      >
                        ➔
                      </motion.div>
                    </motion.button>
                  </div>

                  {/* Description */}
                  <p className="text-blue-100 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {openService === service.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5 }}
                        className="overflow-hidden"
                      >
                        {/* Features */}
                        {service.features && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                            {service.features.map((feature, index) => (
                              <motion.div
                                key={feature}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center space-x-3 text-blue-100"
                              >
                                <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0" />
                                <span className="text-sm">{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        )}

                        {/* Sub Services */}
                        {service.subServices && (
                          <div className="space-y-4">
                            {service.subServices.map((sub) => (
                              <motion.div
                                key={sub.id}
                                whileHover={{ scale: 1.01 }}
                                className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all"
                              >
                                <div className="flex items-center justify-between mb-4">
                                  <h4 className="text-xl font-semibold text-white">
                                    {sub.title}
                                  </h4>
                                  {sub.price && (
                                    <span className="text-orange-400 font-bold text-lg">
                                      {sub.price}
                                    </span>
                                  )}
                                </div>
                                <p className="text-blue-100 mb-4">
                                  {sub.description}
                                </p>
                                {sub.features && (
                                  <div className="grid grid-cols-1 gap-2">
                                    {sub.features.map((feature, index) => (
                                      <div key={index} className="flex items-center space-x-3 text-sm text-blue-200">
                                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0" />
                                        <span>{feature}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section with Background */}
      <section className="relative py-32 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${BACKGROUNDS.contact})` }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-purple-900/50 to-orange-900/40" />
        
        {/* Animated Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.2, 0.4],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
              Prêt à{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                Transformer
              </span>
              <br />
              Votre Avenir Financier ?
            </h2>
            
            <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Rejoignez des centaines de clients satisfaits qui ont déjà 
              optimisé leur situation financière avec notre expertise.
            </p>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto"
            >
              {[
                { icon: "📞", label: "Téléphone", value: "(514) 746-6986" },
                { icon: "💬", label: "Consultation", value: "Gratuite" },
                { icon: "🌐", label: "Disponibilité", value: "Tout le Québec" }
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all cursor-pointer"
                  onClick={handleContactClick}
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-white font-semibold">{item.label}</div>
                  <div className="text-orange-300 font-bold">{item.value}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Final CTA */}
            <motion.button
              onClick={handleFinalCTAClick}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="bg-gradient-to-r from-blue-600 to-orange-600 hover:from-orange-600 hover:to-pink-700 text-white px-16 py-6 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-orange-500/30 transition-all cursor-pointer"
            >
              Commencer Maintenant
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}