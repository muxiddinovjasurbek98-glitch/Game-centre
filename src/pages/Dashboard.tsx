import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Gamepad2, TrendingUp, BookOpen } from 'lucide-react';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';

interface DashboardProps {
  isAuthenticated: boolean;
  onLogout: () => void;
}

interface GameStats {
  status: string;
  count: number;
}

export default function Dashboard({ isAuthenticated, onLogout }: DashboardProps) {
  const navigate = useNavigate();
  const [stats, setStats] = useState<GameStats[]>([
    { status: 'Backlog', count: 12 },
    { status: 'Playing', count: 5 },
    { status: 'Completed', count: 8 },
  ]);

  if (!isAuthenticated) {
    navigate('/auth');
    return null;
  }

  const totalGames = stats.reduce((sum, stat) => sum + stat.count, 0);
  const avgRating = 4.2;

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
            <h1 className="text-4xl font-bold text-foreground mb-2 font-serif">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's your gaming overview.</p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Gamepad2,
                label: 'Total Games',
                value: totalGames,
                color: 'text-blue-600',
              },
              {
                icon: TrendingUp,
                label: 'Average Rating',
                value: avgRating.toFixed(1),
                color: 'text-green-600',
              },
              {
                icon: BookOpen,
                label: 'Completed',
                value: stats.find((s) => s.status === 'Completed')?.count || 0,
                color: 'text-purple-600',
              },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 rounded-lg border border-border/40 bg-card hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Chart Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-8 rounded-lg border border-border/40 bg-card mb-12"
          >
            <h2 className="text-xl font-bold text-foreground mb-6">Games by Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="status" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <button
              onClick={() => navigate('/discover')}
              className="p-8 rounded-lg border border-border/40 bg-card hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left"
            >
              <h3 className="text-lg font-semibold text-foreground mb-2">Discover Games</h3>
              <p className="text-sm text-muted-foreground">
                Explore new free-to-play games and add them to your library.
              </p>
            </button>
            <button
              onClick={() => navigate('/library')}
              className="p-8 rounded-lg border border-border/40 bg-card hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left"
            >
              <h3 className="text-lg font-semibold text-foreground mb-2">View Library</h3>
              <p className="text-sm text-muted-foreground">
                Manage your game collection and update game statuses.
              </p>
            </button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}