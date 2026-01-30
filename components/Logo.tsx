
import React from 'react';
import { LOGO_URL } from '../constants.tsx';

const Logo: React.FC<{ className?: string }> = ({ className = "h-12 md:h-16" }) => {
  return (
    <div className="flex items-center gap-3">
      <img 
        src={LOGO_URL} 
        alt="Daniel Silva Seguros" 
        className={`${className} object-contain transition-transform hover:scale-105 duration-300`}
      />
    </div>
  );
};

export default Logo;
