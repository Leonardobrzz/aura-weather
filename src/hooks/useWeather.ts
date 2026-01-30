import { useState, useEffect } from 'react';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '4d8fb5b93d4af21d66a2948710284366';

export interface WeatherData {
  location: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'snowy' | 'night';
  pressure: number;
  visibility: number;
  uvIndex: number;
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  icon: string;
  condition: string;
}

export interface DailyForecast {
  day: string;
  date: string;
  high: number;
  low: number;
  icon: string;
  condition: string;
}

const getCondition = (iconCode: string): WeatherData['condition'] => {
  if (iconCode.includes('n')) return 'night';
  if (iconCode.includes('01') || iconCode.includes('02')) return 'sunny';
  if (iconCode.includes('03') || iconCode.includes('04')) return 'cloudy';
  if (iconCode.includes('09') || iconCode.includes('10')) return 'rainy';
  if (iconCode.includes('11')) return 'stormy';
  if (iconCode.includes('13')) return 'snowy';
  return 'cloudy';
};

export const useWeather = (city: string = 'São Paulo') => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecast[]>([]);
  const [dailyForecast, setDailyForecast] = useState<DailyForecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      // Validação básica do nome da cidade
      if (!city || city.trim().length < 2) {
        setError('Por favor, digite um nome de cidade válido');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      
      try {
        // Current weather
        const currentRes = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=pt_br`
        );
        
        if (!currentRes.ok) {
          if (currentRes.status === 404) {
            throw new Error('Cidade não encontrada. Verifique o nome e tente novamente.');
          } else if (currentRes.status === 401) {
            throw new Error('Chave da API inválida. Verifique suas configurações.');
          } else {
            throw new Error('Erro ao buscar dados do clima. Tente novamente mais tarde.');
          }
        }
        
        const currentData = await currentRes.json();
        
        // Forecast
        const forecastRes = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=pt_br`
        );
        
        if (!forecastRes.ok) {
          throw new Error('Erro ao buscar previsão do tempo');
        }
        
        const forecastData = await forecastRes.json();
        
        setWeather({
          location: currentData.name,
          country: currentData.sys.country,
          temperature: Math.round(currentData.main.temp),
          feelsLike: Math.round(currentData.main.feels_like),
          humidity: currentData.main.humidity,
          windSpeed: Math.round(currentData.wind.speed * 3.6), // Convert m/s to km/h
          description: currentData.weather[0].description,
          icon: currentData.weather[0].icon,
          condition: getCondition(currentData.weather[0].icon),
          pressure: currentData.main.pressure,
          visibility: Math.round(currentData.visibility / 1000),
          uvIndex: 5, // OpenWeather free API doesn't include UV, using placeholder
        });
        
        // Process hourly forecast (next 24 hours - 8 entries × 3 hours)
        const hourly: HourlyForecast[] = forecastData.list.slice(0, 8).map((item: any) => ({
          time: new Date(item.dt * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          temperature: Math.round(item.main.temp),
          icon: item.weather[0].icon,
          condition: item.weather[0].description,
        }));
        setHourlyForecast(hourly);
        
        // Process daily forecast (next 5 days)
        const dailyMap = new Map<string, any[]>();
        forecastData.list.forEach((item: any) => {
          const date = new Date(item.dt * 1000).toLocaleDateString('pt-BR');
          if (!dailyMap.has(date)) {
            dailyMap.set(date, []);
          }
          dailyMap.get(date)!.push(item);
        });
        
        const daily: DailyForecast[] = Array.from(dailyMap.entries()).slice(0, 5).map(([date, items]) => {
          const temps = items.map((i: any) => i.main.temp);
          const middleItem = items[Math.floor(items.length / 2)];
          const dateObj = new Date(items[0].dt * 1000);
          
          return {
            day: dateObj.toLocaleDateString('pt-BR', { weekday: 'short' }),
            date: date,
            high: Math.round(Math.max(...temps)),
            low: Math.round(Math.min(...temps)),
            icon: middleItem.weather[0].icon,
            condition: middleItem.weather[0].description,
          };
        });
        setDailyForecast(daily);
        
      } catch (err) {
        console.error('Erro ao buscar dados do clima:', err);
        setError(err instanceof Error ? err.message : 'Erro desconhecido ao buscar dados do clima');
        setWeather(null);
        setHourlyForecast([]);
        setDailyForecast([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchWeather();
  }, [city]);
  
  return { weather, hourlyForecast, dailyForecast, loading, error };
};
