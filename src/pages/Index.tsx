import { useState } from 'react';
import { motion } from 'framer-motion';
import { useWeather } from '@/hooks/useWeather';
import { CurrentWeather } from '@/components/weather/CurrentWeather';
import { WeatherDetails } from '@/components/weather/WeatherDetails';
import { HourlyForecast } from '@/components/weather/HourlyForecast';
import { DailyForecast } from '@/components/weather/DailyForecast';
import { SearchLocation } from '@/components/weather/SearchLocation';
import { LoadingState } from '@/components/weather/LoadingState';
import { ErrorState } from '@/components/weather/ErrorState';
import { Cloud } from 'lucide-react';

const Index = () => {
  const [city, setCity] = useState('São Paulo');
  const { weather, hourlyForecast, dailyForecast, loading, error } = useWeather(city);

  const getBackgroundClass = () => {
    if (!weather) return 'weather-gradient-night';
    switch (weather.condition) {
      case 'sunny': return 'weather-gradient-sunny';
      case 'cloudy': return 'weather-gradient-cloudy';
      case 'rainy': return 'weather-gradient-rainy';
      case 'night': return 'weather-gradient-night';
      default: return 'weather-gradient-cloudy';
    }
  };

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={() => setCity('São Paulo')} />;
  }

  if (!weather) {
    return null;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background Gradient */}
      <div 
        className={`absolute inset-0 transition-all duration-1000 ${getBackgroundClass()}`}
        style={{ opacity: 0.3 }}
      />
      
      {/* Ambient Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 container max-w-2xl mx-auto px-4 py-6 sm:py-10">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 glass-card-light rounded-xl glow-primary">
              <Cloud className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-semibold text-lg text-foreground">Weather</span>
          </div>
          
          <SearchLocation onSearch={setCity} currentCity={city} />
        </motion.header>

        {/* Main Weather Display */}
        <CurrentWeather weather={weather} />

        {/* Weather Cards Grid */}
        <div className="space-y-4 mt-8">
          <HourlyForecast forecast={hourlyForecast} />
          <DailyForecast forecast={dailyForecast} />
          <WeatherDetails weather={weather} />
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-10 pb-6"
        >
          <p className="text-xs text-muted-foreground">
            Dados fornecidos por OpenWeatherMap • Atualizado agora
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
