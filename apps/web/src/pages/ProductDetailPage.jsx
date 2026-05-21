import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Star, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { getProduct } from '@/utils/productData.js';
import { useCart } from '@/hooks/useCart.jsx';
import { useWishlist } from '@/contexts/WishlistContext.jsx';
import { useToast } from '@/hooks/use-toast.js';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const product = getProduct(id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Product not found</h2>
          <Button onClick={() => navigate('/discover')}>Browse Products</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = async () => {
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

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast({
        title: 'Removed from wishlist',
        description: `${product.name} has been removed from your wishlist.`
      });
    } else {
      addToWishlist(product);
      toast({
        title: 'Added to wishlist',
        description: `${product.name} has been added to your wishlist.`
      });
    }
  };

  const images = [product.image];

  return (
    <>
      <Helmet>
        <title>{`${product.name} - FER_QU`}</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-foreground hover:text-primary transition-colors duration-200 mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-card mb-4">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1
                    className="text-3xl md:text-4xl font-bold text-foreground mb-2"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    {product.name}
                  </h1>
                  <p className="text-lg text-muted-foreground">{product.type} • {product.size}</p>
                </div>
                <button
                  onClick={handleWishlistToggle}
                  className="p-3 bg-card rounded-full border border-border hover:border-primary transition-all duration-200"
                >
                  <Heart
                    size={24}
                    className={isInWishlist(product.id) ? 'text-primary fill-primary' : 'text-foreground'}
                  />
                </button>
              </div>

              <div className="flex items-center mb-6">
                <Star size={20} className="text-primary fill-primary" />
                <span className="text-lg text-foreground ml-2 font-medium">{product.rating}</span>
                <span className="text-muted-foreground ml-2">({product.reviews} reviews)</span>
              </div>

              <div className="text-4xl font-bold text-primary mb-6">${product.price.toFixed(2)}</div>

              <p className="text-foreground leading-relaxed mb-8">{product.description}</p>

              <div className="bg-card p-6 rounded-xl border border-border mb-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-4 flex items-center">
                  <Sparkles size={20} className="text-primary mr-2" />
                  Scent notes
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-card-foreground mb-2 uppercase tracking-wide">Top Notes</h4>
                    <p className="text-muted-foreground">{product.notes.top.join(', ')}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-card-foreground mb-2 uppercase tracking-wide">Heart Notes</h4>
                    <p className="text-muted-foreground">{product.notes.heart.join(', ')}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-card-foreground mb-2 uppercase tracking-wide">Base Notes</h4>
                    <p className="text-muted-foreground">{product.notes.base.join(', ')}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-auto">
                <Button
                  onClick={handleWishlistToggle}
                  variant="outline"
                  className="flex-1 py-6 text-lg font-semibold border-border text-foreground hover:bg-muted transition-all duration-200 active:scale-[0.98]"
                >
                  {isInWishlist(product.id) ? 'REMOVE FROM WISHLIST' : 'ADD TO WISHLIST'}
                </Button>
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold transition-all duration-200 active:scale-[0.98]"
                >
                  ADD TO CART
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetailPage;