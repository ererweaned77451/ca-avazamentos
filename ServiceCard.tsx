
import React from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="group bg-white p-10 rounded-[45px] border-b-[12px] border-slate-100 shadow-xl hover:shadow-2xl hover:border-blue-600 transition-all hover:-translate-y-3 relative overflow-hidden flex flex-col items-center text-center">
      <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors -z-0"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-28 h-28 mb-8 group-hover:scale-110 transition-transform duration-500">
          {service.icon}
        </div>
        <h3 className="text-2xl font-black text-blue-950 mb-4 tracking-tight">{service.title}</h3>
        <p className="text-gray-500 leading-relaxed font-semibold text-lg">{service.description}</p>
      </div>
      
      <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-blue-600 font-black text-sm uppercase tracking-widest flex items-center gap-2">
          Saiba Mais
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </span>
      </div>
    </div>
  );
};

export default ServiceCard;
