import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Star, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input.jsx';
import { Button } from '@/components/ui/button.jsx';
import { getProducts, searchProducts } from '@/utils/productData.js';
import { useWishlist } from '@/contexts/WishlistContext.jsx';
import { useToast } from '@/hooks/use-toast.js';

const DiscoverPage = () => {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [displayedProducts, setDisplayedProducts] = useState([]);

  const categories = ['All', 'Floral', 'Woody', 'Fresh', 'Night'];

  useEffect(() => {
    if (searchQuery) {
      setDisplayedProducts(searchProducts(searchQuery));
    } else {
      setDisplayedProducts(getProducts(selectedCategory));
    }
  }, [searchQuery, selectedCategory]);

  const handleWishlistToggle = (product) => {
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

  return (
    <>
      <Helmet>
        <title>Discover luxury perfumes - FER_QU</title>
        <meta name="description" content="Browse our complete collection of luxury perfumes. Find your signature scent." />
      </Helmet>

      <div className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-8"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Discover perfumes
          </motion.h1>

          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="text"
                placeholder="Search perfumes, notes, collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-lg bg-card text-card-foreground border-border"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map(category => (
              <Button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setSearchQuery('');
                }}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className={`transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border-border text-foreground hover:bg-muted'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 group"
              >
                <Link to={`/product/${product.id}`} className="block relative">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleWishlistToggle(product);
                    }}
                    className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-all duration-200"
                  >
                    <Heart
                      size={20}
                      className={isInWishlist(product.id) ? 'text-primary fill-primary' : 'text-foreground'}
                    />
                  </button>
                </Link>
                <div className="p-5">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-lg font-semibold text-card-foreground mb-1 group-hover:text-primary transition-colors duration-200">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mb-3">{product.type} • {product.size}</p>
                  <div className="flex items-center mb-3">
                    <Star size={14} className="text-primary fill-primary" />
                    <span className="text-sm text-card-foreground ml-1 font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground ml-1">({product.reviews})</span>
                  </div>
                  <div className="text-xl font-bold text-primary">${product.price.toFixed(2)}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {displayedProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No perfumes found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default DiscoverPage;