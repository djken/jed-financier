// // components/ui/ServiceCard.jsx

// 'use client';

// import { motion } from 'framer-motion';
// import { CheckCircle, ArrowRight } from 'lucide-react';
// import { useRouter } from 'next/navigation';

// export default function ServiceCard({ service, index }) {
//   const router = useRouter();

//   const handleLearnMore = () => {
//     router.push('/services');
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ delay: index * 0.1 }}
//       whileHover={{ y: -8 }}
//       className="group bg-white rounded-xl p-7 shadow-sm hover:shadow-md transition-all duration-300 border border-blue-100"
//     >
//       <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg flex items-center justify-center mb-5 group-hover:scale-105 transition">
//         <service.Icon className="text-white" size={28} />
//       </div>
      
//       <h3 className="text-xl font-bold text-blue-800 mb-3">{service.title}</h3>
      
//       {service.price && (
//         <p className="text-2xl font-bold text-orange-600 mb-3">À partir de {service.price}</p>
//       )}
      
//       {service.partner && (
//         <p className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full inline-block mb-3">
//           {service.partner}
//         </p>
//       )}
      
//       {service.products && (
//         <p className="text-sm font-medium text-blue-600 mb-3">{service.products}</p>
//       )}
      
//       <p className="text-blue-600 mb-4 leading-relaxed">{service.desc}</p>
      
//       <p className="text-sm font-medium text-orange-600 mb-4 flex items-center">
//         <CheckCircle size={16} className="mr-2" />
//         {service.highlight}
//       </p>
      
//       <button
//       onClick={() => router.push("/services")}
//       className="cursor-pointer w-full bg-blue-100 py-3 rounded-lg font-medium text-blue-800 
//                 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-orange-500 
//                 group-hover:text-white transition-all flex items-center justify-center space-x-2"
//     >
//       <span>En savoir plus</span>
//       <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
//     </button>

//     </motion.div>
//   );
// }

// components/ui/ServiceCard.jsx

'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ServiceCard({ service, index }) {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      whileHover={{ y: -16 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
      onClick={() => router.push('/services')}
    >
      {/* Image principale – pleine largeur */}
      <div className="relative h-80 sm:h-96 overflow-hidden">
        <Image
          src={service.imageUrl || "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1200&q=90"}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          priority={index < 3}
        />

        {/* Overlay dégradé sombre + titre en grand */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/40 to-transparent">
          <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10 text-white">
            <h3 className="text-3xl sm:text-3xl font-bold mb-3 leading-tight drop-shadow-2xl">
              {service.title}
            </h3>

            {/* Prix en évidence */}
            {service.price && (
              <p className="text-2xl sm:text-3xl font-bold text-orange-400 drop-shadow-lg">
                Dès {service.price}
              </p>
            )}

            {/* Highlight */}
            {service.highlight && (
              <p className="mt-4 text-lg sm:text-xl opacity-95 flex items-center">
                <span className="text-2xl mr-3">✓</span>
                {service.highlight}
              </p>
            )}
          </div>
        </div>

        {/* Badge partenaire (optionnel) */}
        {service.partner && (
          <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm text-blue-800 px-5 py-2 rounded-full font-bold text-sm shadow-lg">
            En partenariat avec {service.partner}
          </div>
        )}
      </div>

      {/* Contenu bas de carte – description + bouton */}
      <div className="p-8 sm:p-10 space-y-6 bg-white">
        <p className="text-lg text-blue-700 leading-relaxed">
          {service.desc}
        </p>

        {service.products && (
          <p className="text-sm font-medium text-orange-600 bg-orange-50 px-4 py-2 rounded-full inline-block">
            {service.products}
          </p>
        )}

        {/* Bouton stylé */}
        <div className="pt-4">
          <button className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-600 to-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all group-hover:scale-105">
            <span>En savoir plus</span>
            <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}