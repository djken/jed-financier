// // components/sections/ContactSection.jsx

// 'use client';

// import { motion } from 'framer-motion';
// import { Phone, Mail, AlertCircle } from 'lucide-react';
// import ContactForm from '../ui/ContactForm';
// import { contactInfo } from '@/lib/data';

// export default function ContactSection() {
//   return (
//     <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
//       {/* Fond image professionnelle */}
//       <div 
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//         style={{
//           backgroundImage: `url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=2400&q=90')`
//         }}
//       />
      
//       {/* Overlay dégradé élégant */}
//       <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-gray-900/85 to-indigo-900/90" />
      
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.h1
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="text-center text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-16 sm:mb-20"
//         >
//           Contactez <span className="text-orange-400 drop-shadow-lg">Nous</span>
//         </motion.h1>

//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20">
//           {/* Colonne gauche – Infos contact (Fully Functional) */}
//           <motion.div
//             initial={{ opacity: 0, x: -60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7 }}
//             className="space-y-10"
//           >
//             <div>
//               <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
//                 Parlons de votre <span className="text-orange-400">avenir financier</span>
//               </h2>
//               <p className="text-blue-100 text-lg sm:text-xl">
//                 Consultations en ligne partout au Québec • Réponse sous 24h garantie
//               </p>
//             </div>

//             <div className="space-y-6">
//               <a 
//                 href={`tel:${contactInfo.phone}`}
//                 className="flex items-center space-x-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:border-orange-400/50 transition-all group cursor-pointer"
//               >
//                 <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
//                   <Phone className="text-white" size={28} />
//                 </div>
//                 <div className="text-left">
//                   <p className="font-bold text-2xl text-white">{contactInfo.phoneDisplay}</p>
//                   <p className="text-blue-200">Appel direct • Gratuit</p>
//                 </div>
//               </a>

//               <a 
//                 href={`mailto:${contactInfo.email}`}
//                 className="flex items-center space-x-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:border-orange-400/50 transition-all group cursor-pointer"
//               >
//                 <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
//                   <Mail className="text-white" size={28} />
//                 </div>
//                 <div className="text-left">
//                   <p className="font-bold text-xl text-white">{contactInfo.email}</p>
//                   <p className="text-blue-200">Réponse sous 24h</p>
//                 </div>
//               </a>
//             </div>

//             <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
//               <h3 className="font-bold text-xl text-white mb-4">Nos horaires</h3>
//               <div className="space-y-3 text-blue-100">
//                 {contactInfo.hours.map((schedule, index) => (
//                   <div key={index} className="flex justify-between text-base sm:text-lg">
//                     <span>{schedule.day} :</span>
//                     <span className="font-semibold text-orange-300">{schedule.time}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>

//           {/* Colonne droite – Formulaire Frozen */}
//           <motion.div
//             initial={{ opacity: 0, x: 60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7, delay: 0.2 }}
//             className="mt-10 lg:mt-0"
//           >
//             <div className="relative">
//               {/* Frozen Form Container */}
//               <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-10 lg:p-12 opacity-60 pointer-events-none">
//                 <ContactForm />
//               </div>
              
//               {/* Overlay Message */}
//               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   transition={{ delay: 0.5, duration: 0.5 }}
//                   className="bg-white/95 backdrop-blur-sm border-2 border-orange-400/50 rounded-2xl p-6 mx-4 shadow-2xl text-center max-w-sm"
//                 >
//                   <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                     <AlertCircle className="text-orange-500" size={32} />
//                   </div>
//                   <h3 className="text-lg font-bold text-gray-900 mb-2">
//                     Formulaire Temporairement Désactivé
//                   </h3>
//                   <p className="text-gray-600 text-sm mb-4">
//                     Veuillez nous contacter par téléphone ou email pour le moment.
//                   </p>
//                   <div className="flex space-x-3 justify-center">
//                     <a 
//                       href={`tel:${contactInfo.phone}`}
//                       className="bg-orange-500 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors pointer-events-auto"
//                     >
//                       📞 Appeler
//                     </a>
//                     <a 
//                       href={`mailto:${contactInfo.email}`}
//                       className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors pointer-events-auto"
//                     >
//                       ✉️ Email
//                     </a>
//                   </div>
//                 </motion.div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

// components/sections/ContactSection.jsx

'use client';

import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import ContactForm from '../ui/ContactForm';
import { contactInfo } from '@/lib/data';

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Fond image professionnelle */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=2400&q=90')`
        }}
      />
      
      {/* Overlay dégradé élégant */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-gray-900/85 to-indigo-900/90" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-16 sm:mb-20"
        >
          Contactez <span className="text-orange-400 drop-shadow-lg">Nous</span>
        </motion.h1>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20">
          {/* Colonne gauche – Infos contact */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Parlons de votre <span className="text-orange-400">avenir financier</span>
              </h2>
              <p className="text-blue-100 text-lg sm:text-xl">
                Consultations en ligne partout au Québec • Réponse sous 24h garantie
              </p>
            </div>

            <div className="space-y-6">
              <a 
                href={`tel:${contactInfo.phone}`}
                className="flex items-center space-x-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:border-orange-400/50 transition-all group cursor-pointer"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
                  <Phone className="text-white" size={28} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-2xl text-white">{contactInfo.phoneDisplay}</p>
                  <p className="text-blue-200">Appel direct • Gratuit</p>
                </div>
              </a>

              <a 
                href={`mailto:${contactInfo.email}`}
                className="flex items-center space-x-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:border-orange-400/50 transition-all group cursor-pointer"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
                  <Mail className="text-white" size={28} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-xl text-white">{contactInfo.email}</p>
                  <p className="text-blue-200">Réponse sous 24h</p>
                </div>
              </a>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <h3 className="font-bold text-xl text-white mb-4">Nos horaires</h3>
              <div className="space-y-3 text-blue-100">
                {contactInfo.hours.map((schedule, index) => (
                  <div key={index} className="flex justify-between text-base sm:text-lg">
                    <span>{schedule.day} :</span>
                    <span className="font-semibold text-orange-300">{schedule.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Colonne droite – Formulaire ACTIF */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 lg:mt-0"
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-10 lg:p-12">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}