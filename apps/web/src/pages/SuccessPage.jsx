import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Package, Award } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const SuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderNumber, pointsEarned } = location.state || {};

  return (
    <>
      <Helmet>
        <title>Order confirmed - FER_QU</title>
        <meta name="description" content="Your order has been successfully placed." />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full text-center"
        >
          <div className="bg-card p-8 rounded-2xl border border-border">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-primary" />
            </div>

            <h1 className="text-3xl font-bold text-card-foreground mb-2" style={{ fontFamily: 'Georgia, serif' }}>
              Order confirmed
            </h1>
            <p className="text-muted-foreground mb-8">
              Thank you for your purchase! Your order has been successfully placed.
            </p>

            {orderNumber && (
              <div className="bg-muted/50 p-4 rounded-xl mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Package size={20} className="text-primary" />
                  <span className="text-sm font-medium text-card-foreground">Order Number</span>
                </div>
                <p className="text-2xl font-bold text-primary">{orderNumber}</p>
              </div>
            )}

            {pointsEarned && (
              <div className="bg-primary/10 p-4 rounded-xl mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Award size={20} className="text-primary" />
                  <span className="text-sm font-medium text-card-foreground">Points Earned</span>
                </div>
                <p className="text-xl font-bold text-primary">+{pointsEarned} points</p>
              </div>
            )}

            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                <strong className="text-card-foreground">Estimated delivery:</strong> 3-5 business days
              </p>
              <p className="text-sm text-muted-foreground">
                A confirmation email has been sent to your email address.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <Button
                onClick={() => navigate('/discover')}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg transition-all duration-200 active:scale-[0.98]"
              >
                CONTINUE SHOPPING
              </Button>
              <Button
                onClick={() => navigate('/profile')}
                variant="outline"
                className="w-full py-6 text-lg font-semibold border-border text-foreground hover:bg-muted transition-all duration-200"
              >
                View Profile
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SuccessPage;