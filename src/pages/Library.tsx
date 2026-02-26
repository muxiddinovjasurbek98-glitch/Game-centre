import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import GameCard from '../components/GameCard.tsx';

interface LibraryGame {
  id: number;
  title: string;
  thumbnail: string;
  genre: string;
  platform: string;
  status: 'Backlog' | 'Playing' | 'Completed';
  rating: number;
}

interface LibraryProps {
  isAuthenticated: boolean;
  onLogout: () => void;
}

export default function Library({ isAuthenticated, onLogout }: LibraryProps) {
  const navigate = useNavigate();
  const [selectedStatus, setSelectedStatus] = useState<'All' | 'Backlog' | 'Playing' | 'Completed'>('All');

  const [libraryGames] = useState<LibraryGame[]>([
    {
      id: 1,
      title: 'Dota 2',
      thumbnail: 'https://placehold.co/400x300',
      genre: 'MOBA',
      platform: 'PC',
      status: 'Playing',
      rating: 5,
    },
    {
      id: 2,
      title: 'Valorant',
      thumbnail: 'https://placehold.co/400x300',
      genre: 'FPS',
      platform: 'PC',
      status: 'Playing',
      rating: 4,
    },
    {
      id: 3,
      title: 'Lost Ark',
      thumbnail: 'https://placehold.co/400x300',
      genre: 'MMORPG',
      platform: 'PC',
      status: 'Backlog',
      rating: 0,
    },
  ]);

  if (!isAuthenticated) {
    navigate('/auth');
    return null;
  }

  const filteredGames =
    selectedStatus === 'All'
      ? libraryGames
      : libraryGames.filter((game) => game.status === selectedStatus);

  const statuses: Array<'All' | 'Backlog' | 'Playing' | 'Completed'> = [
    'All',
    'Backlog',
    'Playing',
    'Completed',
  ];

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
            <h1 className="text-4xl font-bold text-foreground mb-2 font-serif">My Library</h1>
            <p className="text-muted-foreground">
              Manage your game collection and track your progress.
            </p>
          </motion.div>

          {/* Filter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Filter by Status:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedStatus === status
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Games Grid */}
          {filteredGames.length > 0 ? (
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
                  isInLibrary={true}
                  rating={game.rating}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12"
            >
              <p className="text-lg text-muted-foreground mb-4">
                No games in {selectedStatus === 'All' ? 'your library' : `${selectedStatus} status`}
              </p>
              <button
                onClick={() => navigate('/discover')}
                className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-transform font-medium"
              >
                Discover Games
              </button>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}