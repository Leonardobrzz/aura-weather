import { motion } from 'framer-motion';
import { HourlyForecast as HourlyForecastType } from '@/hooks/useWeather';
import { WeatherIcon } from './WeatherIcon';

interface HourlyForecastProps {
  forecast: HourlyForecastType[];
}

export const HourlyForecast = ({ forecast }: HourlyForecastProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-card p-6"
    >
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Próximas Horas
      </h3>
      
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {forecast.map((hour, index) => (
          <motion.div
            key={hour.time}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.05 }}
            className="flex flex-col items-center gap-3 min-w-[70px] py-3 px-2 rounded-xl hover:bg-white/5 transition-colors"
          >
            <span className="text-sm text-muted-foreground font-medium">
              {index === 0 ? 'Agora' : hour.time}
            </span>
            <WeatherIcon icon={hour.icon} size={28} animated={false} />
            <span className="text-lg font-display font-semibold text-foreground">
              {hour.temperature}°
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
