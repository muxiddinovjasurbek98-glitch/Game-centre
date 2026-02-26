import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gamepad2, Zap, Users } from 'lucide-react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';

interface HomeProps {
  isAuthenticated: boolean;
  onLogout: () => void;
}

export default function Home({ isAuthenticated, onLogout }: HomeProps) {
  const navigate = useNavigate();

  const features = [
    {
      icon: Gamepad2,
      title: 'Track Your Games',
      description: 'Keep track of your game library with custom statuses and ratings.',
    },
    {
      icon: Zap,
      title: 'Discover New Games',
      description: 'Explore thousands of free-to-play games from our curated database.',
    },
    {
      icon: Users,
      title: 'Manage Collections',
      description: 'Organize your games by status: Backlog, Playing, or Completed.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated={isAuthenticated} onLogout={onLogout} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-24 md:py-32 px-6 bg-gradient-to-b from-secondary/30 to-background">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 font-serif">
                Your Game Library, Perfected
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Track, discover, and manage your game collection with GameVault. Explore thousands of free-to-play games and build your perfect library.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="px-8 py-4 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-transform font-semibold flex items-center justify-center gap-2"
                  >
                    Go to Dashboard
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => navigate('/discover')}
                    className="px-8 py-4 rounded-lg border border-primary text-primary hover:bg-primary/10 transition-colors font-semibold"
                  >
                    Discover Games
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/auth')}
                    className="px-8 py-4 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-transform font-semibold flex items-center justify-center gap-2"
                  >
                    Get Started
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => navigate('/discover')}
                    className="px-8 py-4 rounded-lg border border-primary text-primary hover:bg-primary/10 transition-colors font-semibold"
                  >
                    Browse Games
                  </button>
                </>
              )}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12 font-serif"
            >
              Why Choose GameVault?
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="p-8 rounded-lg border border-border/40 bg-card hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-6 bg-secondary/30">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">
                Ready to Start?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of gamers managing their libraries with GameVault.
              </p>
              {!isAuthenticated && (
                <button
                  onClick={() => navigate('/auth')}
                  className="px-8 py-4 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-transform font-semibold inline-flex items-center gap-2"
                >
                  Create Your Account
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}