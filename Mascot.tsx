
import React from 'react';

interface MascotProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Mascot: React.FC<MascotProps> = ({ className, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-48 h-48',
    lg: 'w-64 h-64 md:w-80 md:h-80'
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses[size]} ${className}`}>
      {/* 2D Stylized Mascot using SVG/CSS */}
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        {/* Face/Head */}
        <circle cx="100" cy="100" r="80" fill="url(#grad1)" stroke="#1a202c" strokeWidth="4" />
        {/* Safety Helmet (2D Flat style) */}
        <path d="M40 70 Q100 0 160 70" fill="#ffffff" stroke="#1a202c" strokeWidth="4" />
        <rect x="35" y="70" width="130" height="15" rx="5" fill="#ffffff" stroke="#1a202c" strokeWidth="3" />
        {/* Eyes */}
        <circle cx="75" cy="110" r="12" fill="#1a202c" />
        <circle cx="125" cy="110" r="12" fill="#1a202c" />
        <circle cx="78" cy="107" r="4" fill="#ffffff" />
        <circle cx="128" cy="107" r="4" fill="#ffffff" />
        {/* Smile */}
        <path d="M70 140 Q100 165 130 140" fill="transparent" stroke="#1a202c" strokeWidth="4" strokeLinecap="round" />
        {/* Badge */}
        <circle cx="100" cy="45" r="10" fill="#3182ce" stroke="#1a202c" strokeWidth="2" />
        <path d="M100 40 L100 50 M95 45 L105 45" stroke="white" strokeWidth="2" />
      </svg>
      {/* Decorative pulse background */}
      <div className="absolute inset-0 bg-yellow-400 rounded-full animate-ping opacity-20 -z-10"></div>
    </div>
  );
};

export default Mascot;
