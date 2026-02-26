import React from 'react';
import { Star, Plus, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface GameCardProps {
  id: number;
  title: string;
  thumbnail: string;
  genre: string;
  platform: string;
  isInLibrary?: boolean;
  rating?: number;
  onAddToLibrary?: () => void;
  onRateGame?: (rating: number) => void;
}

const GameCard: React.FC<GameCardProps> = ({
  id,
  title,
  thumbnail,
  genre,
  platform,
  isInLibrary = false,
  rating = 0,
  onAddToLibrary,
  onRateGame,
}) => {
  const [showRating, setShowRating] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group bg-card border border-border/40 rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-secondary h-48">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          {isInLibrary ? (
            <button
              onClick={() => setShowRating(!showRating)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-transform text-sm font-medium"
            >
              <Star className="w-4 h-4" />
              Rate
            </button>
          ) : (
            <button
              onClick={onAddToLibrary}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-transform text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Add to Library
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground text-sm line-clamp-2 mb-2">{title}</h3>
        <div className="space-y-1 mb-4">
          <p className="text-xs text-muted-foreground">{genre}</p>
          <p className="text-xs text-muted-foreground">{platform}</p>
        </div>

        {/* Rating Display */}
        {isInLibrary && rating > 0 && (
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                }`}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">{rating}/5</span>
          </div>
        )}

        {/* Rating Input */}
        {showRating && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex gap-1 mb-3"
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => {
                  onRateGame?.(star);
                  setShowRating(false);
                }}
                className="p-1 hover:scale-110 transition-transform"
              >
                <Star
                  className={`w-4 h-4 ${
                    star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                  }`}
                />
              </button>
            ))}
          </motion.div>
        )}

        {/* Status Badge */}
        {isInLibrary && (
          <div className="flex items-center gap-1 text-xs text-green-600 bg-green-50 dark:bg-green-950 px-2 py-1 rounded w-fit">
            <Check className="w-3 h-3" />
            In Library
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default GameCard;