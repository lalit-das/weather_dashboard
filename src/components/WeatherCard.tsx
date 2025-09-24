import React from 'react';

interface WeatherCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ 
  title, 
  value, 
  unit = '', 
  icon, 
  className = '' 
}) => {
  return (
    <div className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 hover:bg-white/15 transition-all duration-300 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-300">{title}</h3>
        {icon && <div className="text-gray-300">{icon}</div>}
      </div>
      <div className="text-2xl font-bold text-white">
        {value}
        <span className="text-lg font-normal text-gray-300 ml-1">{unit}</span>
      </div>
    </div>
  );
};