import React from 'react';
import { Link } from 'react-router-dom';

interface ServiceButtonProps {
  icon: React.ReactNode;
  title: string;
  path: string;
  description?: string;
}

const ServiceButton: React.FC<ServiceButtonProps> = ({ icon, title, path, description }) => {
  return (
    <Link to={path}>
      <div className="group relative">
        <div className="w-24 h-24 mx-auto mb-4 rounded-full border-2 border-vital-green bg-glass-bg backdrop-blur-sm flex items-center justify-center text-3xl text-vital-white glow-button group-hover:scale-110 transition-all duration-300">
          {icon}
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-vital-white mb-2 group-hover:text-vital-green transition-colors duration-300">
            {title}
          </h3>
          {description && (
            <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {description}
            </p>
          )}
        </div>
        <div className="absolute inset-0 rounded-full border border-vital-green opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
      </div>
    </Link>
  );
};

export default ServiceButton;
