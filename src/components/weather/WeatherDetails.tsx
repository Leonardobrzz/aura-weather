import { motion } from 'framer-motion';
import { Wind, Droplets, Eye, Gauge, Sun, Thermometer } from 'lucide-react';
import { WeatherData } from '@/hooks/useWeather';

interface WeatherDetailsProps {
  weather: WeatherData;
}

interface DetailItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  delay: number;
}

const DetailItem = ({ icon, label, value, delay }: DetailItemProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="glass-card-light p-4 flex flex-col items-center gap-2"
  >
    <div className="text-primary">{icon}</div>
    <span className="text-xs text-muted-foreground uppercase tracking-wider">{label}</span>
    <span className="text-lg font-display font-semibold text-foreground">{value}</span>
  </motion.div>
);

export const WeatherDetails = ({ weather }: WeatherDetailsProps) => {
  const details = [
    { icon: <Wind className="w-5 h-5" />, label: 'Vento', value: `${weather.windSpeed} km/h` },
    { icon: <Droplets className="w-5 h-5" />, label: 'Umidade', value: `${weather.humidity}%` },
    { icon: <Eye className="w-5 h-5" />, label: 'Visibilidade', value: `${weather.visibility} km` },
    { icon: <Gauge className="w-5 h-5" />, label: 'Pressão', value: `${weather.pressure} hPa` },
    { icon: <Sun className="w-5 h-5" />, label: 'UV', value: weather.uvIndex.toString() },
    { icon: <Thermometer className="w-5 h-5" />, label: 'Sensação', value: `${weather.feelsLike}°` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="glass-card p-6"
    >
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Detalhes do Clima
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {details.map((detail, index) => (
          <DetailItem
            key={detail.label}
            icon={detail.icon}
            label={detail.label}
            value={detail.value}
            delay={0.4 + index * 0.05}
          />
        ))}
      </div>
    </motion.div>
  );
};
