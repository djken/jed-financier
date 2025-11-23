// import { motion } from 'framer-motion';
// import Image from 'next/image';
// import Link from 'next/link';

// const MotionLink = motion(Link);

// export default function Logo({ onClick }) {
//   return (
//     <MotionLink
//       href="/"
//       whileHover={{ scale: 1.02 }}
//       className="flex items-center space-x-3 cursor-pointer"
//       onClick={onClick}
//     >
//       <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center shadow-md bg-white">
//         <Image
//           src="/logo.png" 
//           alt="JED logo"
//           width={40}
//           height={40}
//           className="object-contain"
//           priority={true}
//         />
//       </div>
//       <div>
//         <h1 className="text-lg font-bold text-blue-800">JED Services Financiers</h1>
//         <p className="text-xs text-gray-600 -mt-1">inc.</p>
//       </div>
//     </MotionLink>
//   );
// }
// components/ui/Logo.jsx
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const MotionLink = motion(Link);

export default function Logo({ onClick, variant = 'dark' }) {
  const isLight = variant === 'light';

  return (
    <MotionLink
      href="/"
      whileHover={{ scale: 1.02 }}
      className="flex items-center space-x-3 cursor-pointer select-none"
      onClick={onClick}
    >
      {/* Logo Image Container */}
      <div className={`
        w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden flex items-center justify-center shadow-md transition-all duration-300
        ${isLight 
          ? 'bg-white/90 backdrop-blur-sm ring-1 ring-white/30' 
          : 'bg-white'
        }
      `}>
        <Image
          src="/logo.png"
          alt="JED logo"
          width={48}
          height={48}
          className="object-contain w-full h-full p-1"
          priority
        />
      </div>

      {/* Company Name */}
      <div className="leading-tight">
        <h1 className={`
          font-bold text-lg md:text-xl transition-colors duration-300
          ${isLight ? 'text-white drop-shadow-lg' : 'text-blue-900'}
        `}>
          JED Services Financiers
        </h1>
        <p className={`
          text-xs font-medium tracking-wider -mt-0.5 transition-colors duration-300
          ${isLight ? 'text-white/90 drop-shadow' : 'text-blue-700'}
        `}>
          inc.
        </p>
      </div>
    </MotionLink>
  );
}