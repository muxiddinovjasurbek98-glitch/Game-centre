import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import SearchBar from '../components/SearchBar.tsx';
import GameCard from '../components/GameCard.tsx';

interface Game {
  id: number;
  title: string;
  thumbnail: string;
  genre: string;
  platform: string;
}

interface DiscoverProps {
  isAuthenticated: boolean;
  onLogout: () => void;
}

export default function Discover({ isAuthenticated, onLogout }: DiscoverProps) {
  const [games, setGames] = useState<Game[]>([]);
  const [filteredGames, setFilteredGames] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://www.freetogame.com/api/games');
      if (!response.ok) throw new Error('Failed to fetch games');
      const data = await response.json();
      setGames(data);
      setFilteredGames(data);
    } catch (error) {
      toast.error('Failed to load games. Please try again.');
      setGames([]);
      setFilteredGames([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setHasSearched(true);

    if (!query.trim()) {
      setFilteredGames(games);
      return;
    }

    const filtered = games.filter(
      (game) =>
        game.title.toLowerCase().includes(query.toLowerCase()) ||
        game.genre.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
      toast.info('No games found, try another title');
    }

    setFilteredGames(filtered);
  };

  const handleAddToLibrary = (game: Game) => {
    if (!isAuthenticated) {
      toast.warning('Please sign in to add games to your library');
      return;
    }
    toast.success(`${game.title} added to your library!`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated={isAuthenticated} onLogout={onLogout} />

      <main className="flex-1 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-bold text-foreground mb-2 font-serif">Discover Games</h1>
            <p className="text-muted-foreground">
              Explore thousands of free-to-play games from our curated database.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <SearchBar
              onSearch={handleSearch}
              placeholder="Search by game title or genre..."
              isLoading={isLoading}
            />
          </motion.div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full border-4 border-border border-t-primary animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">Loading games...</p>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && filteredGames.length === 0 && hasSearched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12"
            >
              <p className="text-lg text-muted-foreground mb-4">
                No games found for "{searchQuery}"
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setHasSearched(false);
                  setFilteredGames(games);
                }}
                className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-transform font-medium"
              >
                Clear Search
              </button>
            </motion.div>
          )}

          {/* Games Grid */}
          {!isLoading && filteredGames.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredGames.map((game) => (
                <GameCard
                  key={game.id}
                  id={game.id}
                  title={game.title}
                  thumbnail={game.thumbnail}
                  genre={game.genre}
                  platform={game.platform}
                  onAddToLibrary={() => handleAddToLibrary(game)}
                />
              ))}
            </motion.div>
          )}

          {/* No Results Initial State */}
          {!isLoading && games.length === 0 && !hasSearched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12"
            >
              <p className="text-lg text-muted-foreground mb-4">
                Unable to load games at this time
              </p>
              <button
                onClick={fetchGames}
                className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-transform font-medium"
              >
                Try Again
              </button>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}