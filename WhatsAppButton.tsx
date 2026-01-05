
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

interface WhatsAppButtonProps {
  label?: string;
  variant?: 'fixed' | 'inline';
  className?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  label = "Chamar no WhatsApp", 
  variant = 'inline',
  className = ""
}) => {
  if (variant === 'fixed') {
    return (
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 group ${className}`}
      >
        <MessageCircle className="w-6 h-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold">
          {label}
        </span>
      </a>
    );
  }

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-green-200 transition-all hover:-translate-y-1 active:scale-95 ${className}`}
    >
      <MessageCircle className="w-7 h-7" />
      {label}
    </a>
  );
};

export default WhatsAppButton;
