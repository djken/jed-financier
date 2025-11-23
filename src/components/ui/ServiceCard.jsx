'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ServiceCard({ service, index = 0 }) {
  const router = useRouter();

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -12 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-blue-200"
      onClick={() => router.push('/services')}
      role="article"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && router.push('/services')}
    >
      {/* Hero Image with Gradient Overlay */}
      <div className="relative h-80 sm:h-96 overflow-hidden bg-gray-100">
        <Image
          src={service.imageUrl || "/placeholder-service.jpg"}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          priority={index < 3}
        />

        {/* Gradient Overlay + Title + Price */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
          <div className="absolute bottom-0 left-0 right-0 p-8 pb-10 text-white">
            <h3 className="text-2xl sm:text-3xl lg:text-3xl font-bold leading-tight tracking-tight mb-3 drop-shadow-2xl">
              {service.title}
            </h3>

            {/* Price - Prominent */}
            {service.price && (
              <p className="text-2xl sm:text-3xl font-bold text-orange-400 drop-shadow-xl">
                Dès <span className="text-3xl sm:text-4xl">{service.price}</span>
              </p>
            )}

            {/* Highlight Feature */}
            {service.highlight && (
              <div className="mt-5 flex items-center gap-3 text-lg sm:text-xl font-medium opacity-95">
                <CheckCircle2 size={8} className="text-emerald-400 flex-shrink-0" />
                <span className="drop-shadow-md">{service.highlight}</span>
              </div>
            )}
          </div>
        </div>

        {/* Partner Badge - Glassmorphism */}
        {service.partner && (
          <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-lg border border-white/30 text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-xl">
            Partenariat {service.partner}
          </div>
        )}
      </div>

      {/* Card Content - Clean & Spacious */}
      <div className="p-8 lg:p-10 space-y-1 bg-white">
        {/* Description */}
        <p className="text-base sm:text-lg text-gray-700 leading-relaxed line-clamp-4">
          {service.desc}
        </p>

        {/* Products Tag */}
        {service.products && (
          <span className="inline-block px-5 py-2 bg-orange-50 text-orange-700 font-medium text-sm rounded-full border border-orange-200">
            {service.products}
          </span>
        )}

        {/* CTA Button - Modern Gradient */}
        <div className="pt-4">
          <a
            href="/services"
            className="group/btn w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-orange-600 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300 no-underline"
            aria-label={`En savoir plus sur ${service.title}`}
          >
            <span>En savoir plus</span>
            <ArrowRight
              size={22}
              className="transition-transform duration-300 group-hover/btn:translate-x-2"
            />
          </a>
        </div>
      </div>

      {/* Subtle hover glow effect */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl shadow-[0_0_40px_-10px_rgba(37,99,235,0.3)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.article>
  );
}