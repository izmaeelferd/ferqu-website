import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { useWishlist } from '@/contexts/WishlistContext.jsx';
import { useCart } from '@/hooks/useCart.jsx';
import { useToast } from '@/hooks/use-toast.js';

const WishlistPage = () => {
  const { toast } = useToast();
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = async (product) => {
    try {
      await addToCart(
        { id: product.id, title: product.name, image: product.image },
        product.variants[0],
        1,
        999
      );
      toast({
        title: 'Added to cart',
        description: `${product.name} has been added to your cart.`
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  };

  const handleRemove = (product) => {
    removeFromWishlist(product.id);
    toast({
      title: 'Removed from wishlist',
      description: `${product.name} has been removed from your wishlist.`
    });
  };

  if (wishlistItems.length === 0) {
    return (
      <>
        <Helmet>
          <title>Wishlist - FER_QU</title>
          <meta name="description" content="Your saved perfumes." />
        </Helmet>

        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <Heart size={64} className="text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">Save your favorite perfumes here</p>
            <Button onClick={() => window.location.href = '/discover'} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Browse Products
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`Wishlist (${wishlistItems.length}) - FER_QU`}</title>
        <meta name="description" content="Your saved perfumes." />
      </Helmet>

      <div className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-2"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Your wishlist
          </motion.h1>
          <p className="text-muted-foreground mb-8">{wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 group"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>
                <div className="p-5">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-lg font-semibold text-card-foreground mb-1 group-hover:text-primary transition-colors duration-200">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mb-3">{product.type} • {product.size}</p>
                  <div className="flex items-center mb-4">
                    <Star size={14} className="text-primary fill-primary" />
                    <span className="text-sm text-card-foreground ml-1 font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground ml-1">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all duration-200 active:scale-[0.98]"
                    >
                      ADD TO CART
                    </Button>
                    <Button
                      onClick={() => handleRemove(product)}
                      variant="outline"
                      size="icon"
                      className="border-border text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all duration-200"
                    >
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default WishlistPage;