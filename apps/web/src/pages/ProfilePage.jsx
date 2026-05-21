import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Package, Heart, MapPin, CreditCard, Award, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useLoyalty } from '@/contexts/LoyaltyContext.jsx';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { points, getTier } = useLoyalty();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { icon: Package, label: 'Order History', path: '/orders' },
    { icon: Heart, label: 'Wishlist', path: '/wishlist' },
    { icon: MapPin, label: 'Addresses', path: '/addresses' },
    { icon: CreditCard, label: 'Payment Methods', path: '/payment-methods' },
    { icon: Award, label: 'Loyalty & Rewards', path: '/loyalty' }
  ];

  return (
    <>
      <Helmet>
        <title>Profile - FER_QU</title>
        <meta name="description" content="Manage your FER_QU account and preferences." />
      </Helmet>

      <div className="min-h-screen bg-background py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card p-8 rounded-2xl border border-border mb-8"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="w-24 h-24 rounded-full bg-primary/20 border-4 border-primary flex items-center justify-center">
                <User size={48} className="text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-card-foreground mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                  {user?.name || 'Guest User'}
                </h1>
                <p className="text-muted-foreground mb-2">{user?.email || 'guest@example.com'}</p>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                    {user?.membershipStatus || getTier() + ' Member'}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {points} loyalty points
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl border border-border overflow-hidden mb-8"
          >
            {menuItems.map((item, index) => (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center gap-4 p-6 text-left hover:bg-muted transition-all duration-200 border-b border-border last:border-b-0"
              >
                <item.icon size={24} className="text-primary" />
                <span className="text-lg text-card-foreground font-medium">{item.label}</span>
              </button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full py-6 text-lg font-semibold border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all duration-200"
            >
              <LogOut size={20} className="mr-2" />
              Log Out
            </Button>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;