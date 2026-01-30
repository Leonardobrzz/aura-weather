import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { WeatherData } from '@/hooks/useWeather';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherProps {
  weather: WeatherData;
}

export const CurrentWeather = ({ weather }: CurrentWeatherProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center py-8"
    >
      {/* Location */}
      <motion.div 
        className="flex items-center justify-center gap-2 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <MapPin className="w-5 h-5 text-primary" />
        <h1 className="text-2xl font-display font-medium text-foreground">
          {weather.location}
        </h1>
        <span className="text-muted-foreground text-lg">{weather.country}</span>
      </motion.div>

      {/* Main Temperature Display */}
      <div className="flex flex-col items-center justify-center gap-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        >
          <WeatherIcon icon={weather.icon} size={120} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative"
        >
          <span className="temp-display text-8xl md:text-9xl text-gradient">
            {weather.temperature}
          </span>
          <span className="absolute -top-2 -right-8 text-4xl text-muted-foreground font-light">°C</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl text-muted-foreground capitalize font-medium"
        >
          {weather.description}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-muted-foreground"
        >
          Sensação térmica de {weather.feelsLike}°
        </motion.p>
      </div>
    </motion.div>
  );
};
