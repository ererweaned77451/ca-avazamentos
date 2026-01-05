
import React from 'react';

// Fixed 'children' property requirement by making it optional to satisfy compiler when used with JSX children
const BaseIcon = ({ children, color = "#FFB800" }: { children?: React.ReactNode, color?: string }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" fill="white" stroke="#1e293b" strokeWidth="4" />
    <path d="M75 25 Q85 35 75 45" fill="none" stroke="#e2e8f0" strokeWidth="2" />
    {children}
  </svg>
);

// Fixed: Added children prop handling by making it optional in BaseIcon
export const IconSearch2D = () => (
  <BaseIcon>
    <circle cx="45" cy="45" r="15" fill="#FFB800" stroke="#1e293b" strokeWidth="3" />
    <line x1="56" y1="56" x2="75" y2="75" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
  </BaseIcon>
);

// Fixed: Added children prop handling by making it optional in BaseIcon
export const IconDroplet2D = () => (
  <BaseIcon color="#3b82f6">
    <path d="M50 20 Q50 20 30 55 A25 25 0 1 0 70 55 Q50 20 50 20" fill="#3b82f6" stroke="#1e293b" strokeWidth="3" />
    <circle cx="42" cy="55" r="4" fill="white" opacity="0.4" />
  </BaseIcon>
);

// Fixed: Added children prop handling by making it optional in BaseIcon
export const IconPipe2D = () => (
  <BaseIcon>
    <path d="M25 40 H75 V60 H25 Z" fill="#94a3b8" stroke="#1e293b" strokeWidth="3" />
    <path d="M35 35 V65 M65 35 V65" stroke="#1e293b" strokeWidth="3" />
  </BaseIcon>
);

// Fixed: Added children prop handling by making it optional in BaseIcon
export const IconCheck2D = () => (
  <BaseIcon color="#22c55e">
    <path d="M30 50 L45 65 L70 35" fill="none" stroke="#22c55e" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </BaseIcon>
);

// Fixed: Added children prop handling by making it optional in BaseIcon
export const IconClock2D = () => (
  <BaseIcon>
    <circle cx="50" cy="50" r="30" fill="none" stroke="#1e293b" strokeWidth="3" />
    <path d="M50 30 V50 L65 55" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
  </BaseIcon>
);
