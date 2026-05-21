import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Gift, TrendingUp, Clock } from 'lucide-react';
import { useLoyalty } from '@/contexts/LoyaltyContext.jsx';

const LoyaltyPage = () => {
  const { points, history, getTier } = useLoyalty();
  const tier = getTier();

  const redemptionOptions = [
    { points: 500, reward: '$5 off your next purchase', icon: Gift },
    { points: 1000, reward: '$10 off your next purchase', icon: Gift },
    { points: 2000, reward: 'Free luxury sample set', icon: Award },
    { points: 5000, reward: 'Exclusive VIP event access', icon: Award }
  ];

  return (
    <>
      <Helmet>
        <title>Loyalty & Rewards - FER_QU</title>
        <meta name="description" content="Track your loyalty points and redeem exclusive rewards." />
      </Helmet>

      <div className="min-h-screen bg-background py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Loyalty & Rewards
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-primary/20 to-accent/20 p-8 rounded-2xl border border-primary/30 mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-1">{tier} Member</h2>
                <p className="text-muted-foreground">Your current tier status</p>
              </div>
              <Award size={48} className="text-primary" />
            </div>
            <div className="text-5xl font-bold text-primary mb-2">{points}</div>
            <p className="text-foreground">loyalty points available</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card p-6 rounded-2xl border border-border mb-8"
          >
            <h3 className="text-xl font-semibold text-card-foreground mb-6 flex items-center">
              <TrendingUp size={24} className="text-primary mr-2" />
              How to earn points
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">$1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground mb-1">Make a purchase</h4>
                  <p className="text-sm text-muted-foreground">Earn 1 point for every dollar spent</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card p-6 rounded-2xl border border-border mb-8"
          >
            <h3 className="text-xl font-semibold text-card-foreground mb-6 flex items-center">
              <Gift size={24} className="text-primary mr-2" />
              Redemption options
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {redemptionOptions.map((option, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl border transition-all duration-200 ${
                    points >= option.points
                      ? 'border-primary bg-primary/5 hover:bg-primary/10'
                      : 'border-border bg-muted/30 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <option.icon size={24} className="text-primary flex-shrink-0" />
                    <div>
                      <div className="font-bold text-primary mb-1">{option.points} points</div>
                      <p className="text-sm text-card-foreground">{option.reward}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card p-6 rounded-2xl border border-border"
          >
            <h3 className="text-xl font-semibold text-card-foreground mb-6 flex items-center">
              <Clock size={24} className="text-primary mr-2" />
              Points history
            </h3>
            {history.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No points history yet</p>
            ) : (
              <div className="space-y-3">
                {history.slice(0, 10).map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
                    <div>
                      <p className="text-card-foreground font-medium">{entry.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(entry.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className={`font-bold ${entry.type === 'earned' ? 'text-primary' : 'text-destructive'}`}>
                      {entry.type === 'earned' ? '+' : '-'}{entry.amount}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default LoyaltyPage;