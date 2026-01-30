import { 
  Sun, 
  Moon, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning,
  CloudSun,
  CloudMoon,
  CloudDrizzle,
  Cloudy,
  Wind
} from 'lucide-react';
import { motion } from 'framer-motion';

interface WeatherIconProps {
  icon: string;
  size?: number;
  className?: string;
  animated?: boolean;
}

export const WeatherIcon = ({ icon, size = 48, className = '', animated = true }: WeatherIconProps) => {
  const getIcon = () => {
    const baseProps = { 
      size, 
      className: `${className}`,
      strokeWidth: 1.5 
    };

    // Map OpenWeather icon codes to Lucide icons
    switch (icon) {
      case '01d': return <Sun {...baseProps} className={`${className} text-weather-sunny`} />;
      case '01n': return <Moon {...baseProps} className={`${className} text-blue-200`} />;
      case '02d': return <CloudSun {...baseProps} className={`${className} text-weather-sunny`} />;
      case '02n': return <CloudMoon {...baseProps} className={`${className} text-blue-200`} />;
      case '03d':
      case '03n': return <Cloud {...baseProps} className={`${className} text-weather-cloudy`} />;
      case '04d':
      case '04n': return <Cloudy {...baseProps} className={`${className} text-weather-cloudy`} />;
      case '09d':
      case '09n': return <CloudDrizzle {...baseProps} className={`${className} text-weather-rainy`} />;
      case '10d':
      case '10n': return <CloudRain {...baseProps} className={`${className} text-weather-rainy`} />;
      case '11d':
      case '11n': return <CloudLightning {...baseProps} className={`${className} text-weather-stormy`} />;
      case '13d':
      case '13n': return <CloudSnow {...baseProps} className={`${className} text-weather-snowy`} />;
      case '50d':
      case '50n': return <Wind {...baseProps} className={`${className} text-muted-foreground`} />;
      default: return <Sun {...baseProps} className={`${className} text-weather-sunny`} />;
    }
  };

  if (animated) {
    return (
      <motion.div
        animate={{ 
          y: [0, -5, 0],
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {getIcon()}
      </motion.div>
    );
  }

  return getIcon();
};
