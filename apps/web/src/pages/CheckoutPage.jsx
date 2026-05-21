import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import CheckoutForm from '@/components/CheckoutForm.jsx';

const CheckoutPage = () => {
  return (
    <>
      <Helmet>
        <title>Checkout - FER_QU</title>
        <meta name="description" content="Complete your purchase securely." />
      </Helmet>

      <div className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Checkout
          </motion.h1>

          <CheckoutForm />
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;