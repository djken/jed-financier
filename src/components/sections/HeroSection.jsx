// // components/sections/HeroSection.jsx

// 'use client';

// import { motion } from 'framer-motion';
// import { ArrowRight, ChevronDown, Award } from 'lucide-react';
// import { heroFeatures } from '@/lib/data';
// import { scrollToSection } from '@/lib/utils';
// import Image from 'next/image';

// export default function HeroSection({ heroY, heroOpacity }) {
//   return (
//     <section id="hero" className="min-h-screen flex items-center relative pt-32 pb-24 bg-gradient-to-br from-blue-50 to-white">
//       <motion.div 
//         style={{ y: heroY, opacity: heroOpacity }} 
//         className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center"
//       >
//         <motion.div
//           initial={{ opacity: 0, y: 60 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="space-y-10"
//         >
//           <motion.div 
//           initial={{ opacity: 0, x: -20 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ delay: 0.2 }}
//           className="inline-flex items-center space-x-2 bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-medium border border-blue-200 shadow-sm justify-center sm:justify-start mx-auto sm:mx-0"
//         >
//           <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
//           <span>CPA certifié • Service partout au Québec</span>
//         </motion.div>

//           {/* Title */}
//           <motion.h1 
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.3 }}
//             className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-800 leading-tight"
//           >
//             Prenez contrôle{' '}
//             <span className="text-orange-500 block">de vos finances</span>
//           </motion.h1>

//           {/* Description */}
//           <motion.p 
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4 }}
//             className="text-xl text-blue-600 leading-relaxed max-w-2xl"
//           >
//             Faites faire vos impôts par une professionnelle certifiée CPA pour maximiser vos gains dès aujourd'hui!
//           </motion.p>

//           {/* Features Grid */}
//           <motion.div 
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5 }}
//             className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
//           >
//             {heroFeatures.map((feature, i) => (
//               <motion.div 
//                 key={i}
//                 initial={{ opacity: 0, x: -20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.6 + i * 0.1 }}
//                 whileHover={{ scale: 1.02 }}
//                 className="flex items-center space-x-4 bg-white p-5 rounded-xl shadow-sm border border-blue-100"
//               >
//                 <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
//                   <feature.Icon className="text-white" size={24} />
//                 </div>
//                 <div>
//                   <div className="font-semibold text-blue-700 text-base">{feature.title}</div>
//                   <div className="text-sm text-blue-600">{feature.desc}</div>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>

//           {/* CTA Buttons */}
//           <motion.div 
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.0 }}
//             className="flex flex-col sm:flex-row gap-4 pt-8"
//           >
//             <motion.button 
//               whileHover={{ scale: 1.02 }} 
//               whileTap={{ scale: 0.98 }} 
//               onClick={() => scrollToSection('contact')}
//               className="bg-gradient-to-r from-blue-500 to-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-base shadow-sm hover:shadow-md flex items-center justify-center space-x-2 transition-all"
//             >
//               <span>Prendre rendez-vous gratuit</span>
//               <ArrowRight size={18} />
//             </motion.button>
//             <motion.button 
//               whileHover={{ scale: 1.02 }} 
//               whileTap={{ scale: 0.98 }} 
//               onClick={() => scrollToSection('services')}
//               className="border border-blue-300 text-blue-600 px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:border-orange-400 hover:text-orange-500 transition-colors"
//             >
//               <span>Nos services</span>
//               <ChevronDown size={18} className="animate-bounce" />
//             </motion.button>
//           </motion.div>
//         </motion.div>

//         {/* Trust Card with Image */}
//         <motion.div 
//           initial={{ opacity: 0, scale: 0.95 }} 
//           whileInView={{ opacity: 1, scale: 1 }} 
//           transition={{ duration: 0.8, delay: 0.4 }} 
//           className="hidden lg:block"
//         >
//           <div className="relative">
//             <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-orange-50 rounded-2xl blur-sm -z-10" />
//             <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-100 overflow-hidden">
//               {/* Professional Image */}
//               <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden">
//                 <Image
//                   src="/accountant-hiring-scaled.jpeg" // Replace with your actual image path
//                   alt="Professionnelle CPA - Service financier de confiance"
//                   fill
//                   className="object-cover"
//                   priority
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
//                 {/* Certification Badge */}
//                 <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
//                   <Award size={24} className="text-orange-500" />
//                 </div>
//               </div>
              
//               <h3 className="text-2xl font-bold text-center mb-4 text-blue-700">Excellence & Confiance</h3>
//               <p className="text-blue-600 text-center text-lg mb-6">Un service pensé pour votre réussite financière</p>
              
//               <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
//                 <p className="text-sm text-blue-700 text-center italic">
//                   « Service professionnel et personnalisé qui a dépassé mes attentes »
//                 </p>
//                 <p className="text-xs text-blue-600 text-center mt-2">- Client satisfait</p>
//               </div>
              
//             </div>
//           </div>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }

// components/sections/HeroSection.jsx

'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { heroFeatures } from '@/lib/data';
import { scrollToSection } from '@/lib/utils';
import Image from 'next/image';

export default function HeroSection({ heroY, heroOpacity }) {
  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Fond image professionnelle – Femme CPA souriante et confiante */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=2400&q=90')`
        }}
      />

      {/* Overlay dégradé premium */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-blue-900/85 to-indigo-900/90" />

      <motion.div 
        style={{ y: heroY, opacity: heroOpacity }} 
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center py-20"
      >
        {/* Colonne texte */}
        <motion.div className="space-y-10 text-white">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-3 bg-white/15 backdrop-blur-md px-5 py-3 rounded-full text-sm font-medium border border-white/30"
          >
            <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse" />
            <span>CPA certifiée • Service partout au Québec</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
          >
            Prenez contrôle<br />
            <span className="text-orange-400">de vos finances</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl sm:text-2xl text-blue-100 max-w-2xl"
          >
            Faites faire vos impôts par une professionnelle certifiée CPA pour maximiser vos gains dès aujourd'hui !
          </motion.p>

          {/* Grille de fonctionnalités avec VRAIES IMAGES à la place des icônes */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6"
          >
            {heroFeatures.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="flex items-center space-x-5 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 hover:border-orange-400/50 transition-all"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 ring-2 ring-white/30">
                  <Image
                    src={feature.imageUrl} // ← Tu mets l'URL directe ici (voir liste ci-dessous)
                    alt={feature.title}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <div className="font-bold text-white">{feature.title}</div>
                  <div className="text-sm text-blue-200">{feature.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-5 pt-8"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl flex items-center justify-center space-x-3"
            >
              <span>Prendre rendez-vous gratuit</span>
              <ArrowRight size={22} />
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('services')}
              className="border-2 border-white/50 text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white/10 transition backdrop-blur-md flex items-center justify-center space-x-3"
            >
              <span>Nos services</span>
              <ChevronDown size={22} className="animate-bounce" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Carte de confiance avec sceau CPA réel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hidden lg:block"
        >
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/20">
              <div className="relative h-96 rounded-2xl overflow-hidden mb-8">
                <Image
                  src="https://images.unsplash.com/photo-1590650516494-0c8e4f2542f1?w=1200&q=90"
                  alt="Votre CPA dédiée"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 to-transparent" />
                
                {/* Vrai sceau CPA Québec */}
                <div className="absolute bottom-6 left-6 bg-white rounded-full p-4 shadow-2xl">
                  <Image
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/CPA_Quebec_Logo.svg/512px-CPA_Quebec_Logo.svg.png"
                    alt="CPA Québec"
                    width={80}
                    height={80}
                  />
                </div>
              </div>

              <h3 className="text-3xl font-bold text-center text-white mb-4">Excellence & Confiance</h3>
              <p className="text-blue-100 text-center text-lg">Un service 100 % dédié à votre réussite financière</p>
              
              <div className="mt-8 p-6 bg-white/15 rounded-2xl text-center">
                <p className="text-white italic">« Enfin une CPA qui parle comme une humaine et qui maximise vraiment mes remboursements ! »</p>
                <p className="text-orange-300 text-sm mt-3 font-medium">- Marie-Claude, cliente depuis 2024</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}