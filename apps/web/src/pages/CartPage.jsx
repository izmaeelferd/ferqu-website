import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Trash2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { useCart } from '@/hooks/useCart.jsx';

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <>
        <Helmet>
          <title>Shopping cart - FER_QU</title>
          <meta name="description" content="Your shopping cart is empty. Browse our luxury perfume collection." />
        </Helmet>

        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <ShoppingBag size={64} className="text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add some luxury perfumes to get started</p>
            <Button onClick={() => navigate('/discover')} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Browse Products
            </Button>
          </div>
        </div>
      </>
    );
  }

  const subtotal = getCartTotal();

  return (
    <>
      <Helmet>
        <title>{`Cart (${cartItems.length}) - FER_QU`}</title>
        <meta name="description" content="Review your shopping cart and proceed to checkout." />
      </Helmet>

      <div className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-2"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Your cart
          </motion.h1>
          <p className="text-muted-foreground mb-8">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.variant.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card p-6 rounded-xl border border-border"
                >
                  <div className="flex gap-6">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-card-foreground mb-1">{item.product.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{item.variant.title}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-border rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.variant.id, Math.max(1, item.quantity - 1))}
                            className="px-3 py-1 text-card-foreground hover:bg-muted transition-all duration-200"
                          >
                            -
                          </button>
                          <span className="px-4 py-1 text-card-foreground font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                            className="px-3 py-1 text-card-foreground hover:bg-muted transition-all duration-200"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.variant.id)}
                          className="text-destructive hover:text-destructive/80 transition-colors duration-200 flex items-center gap-2"
                        >
                          <Trash2 size={18} />
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">{item.variant.price_formatted}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card p-6 rounded-xl border border-border sticky top-24">
                <h2 className="text-xl font-semibold text-card-foreground mb-6">Order summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-card-foreground">
                    <span>Subtotal</span>
                    <span className="font-medium">{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-card-foreground">
                    <span>Shipping</span>
                    <span className="font-medium">Free</span>
                  </div>
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-card-foreground">
                      <span className="text-lg font-semibold">Total</span>
                      <span className="text-2xl font-bold text-primary">{subtotal}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <Input
                    placeholder="Promo code"
                    className="bg-background text-foreground"
                  />
                </div>

                <Button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg transition-all duration-200 active:scale-[0.98]"
                >
                  <Lock size={20} className="mr-2" />
                  SECURE CHECKOUT
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Secure payment processing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPage;