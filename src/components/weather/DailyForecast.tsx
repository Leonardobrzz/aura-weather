import { motion } from 'framer-motion';
import { DailyForecast as DailyForecastType } from '@/hooks/useWeather';
import { WeatherIcon } from './WeatherIcon';

interface DailyForecastProps {
  forecast: DailyForecastType[];
}

export const DailyForecast = ({ forecast }: DailyForecastProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="glass-card p-6"
    >
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Previsão para 5 Dias
      </h3>
      
      <div className="space-y-2">
        {forecast.map((day, index) => (
          <motion.div
            key={day.date}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.05 }}
            className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-4 w-24">
              <span className="text-sm font-medium text-foreground capitalize w-12">
                {index === 0 ? 'Hoje' : day.day}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <WeatherIcon icon={day.icon} size={24} animated={false} />
              <span className="text-xs text-muted-foreground capitalize w-20 hidden sm:block">
                {day.condition}
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-foreground w-8 text-right">
                {day.high}°
              </span>
              <div className="w-16 h-1 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full"
                  style={{
                    width: `${((day.high - day.low) / 20) * 100}%`,
                    background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))'
                  }}
                />
              </div>
              <span className="text-sm text-muted-foreground w-8">
                {day.low}°
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
