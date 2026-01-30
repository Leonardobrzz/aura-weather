import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MapPin } from 'lucide-react';

interface SearchLocationProps {
  onSearch: (city: string) => void;
  currentCity: string;
}

const popularCities = [
  'São Paulo',
  'Rio de Janeiro',
  'New York',
  'London',
  'Tokyo',
  'Paris',
  'Dubai',
  'Sydney',
];

export const SearchLocation = ({ onSearch, currentCity }: SearchLocationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQuery = query.trim();
    
    if (!trimmedQuery) {
      return;
    }
    
    if (trimmedQuery.length < 2) {
      alert('Por favor, digite pelo menos 2 caracteres');
      return;
    }
    
    onSearch(trimmedQuery);
    setQuery('');
    setIsOpen(false);
  };

  const handleCityClick = (city: string) => {
    onSearch(city);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="glass-card-light p-3 rounded-full hover:bg-white/10 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Search className="w-5 h-5 text-foreground" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Search Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="absolute right-0 top-14 w-80 sm:w-96 glass-card p-5 z-50"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-display font-medium text-foreground">
                  Buscar Cidade
                </h3>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Digite o nome da cidade..."
                    className="w-full bg-secondary/50 border border-border rounded-xl py-3 pl-11 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
              </form>

              <div className="mt-5">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                  Cidades Populares
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularCities.map((city) => (
                    <motion.button
                      key={city}
                      onClick={() => handleCityClick(city)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors ${
                        city === currentCity
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary/50 text-foreground hover:bg-secondary'
                      }`}
                    >
                      <MapPin className="w-3 h-3" />
                      {city}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
