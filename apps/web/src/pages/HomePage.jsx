import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flower2, Trees, Droplets, Moon, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { getProducts } from '@/utils/productData.js';
import { useCart } from '@/hooks/useCart.jsx';
import { useToast } from '@/hooks/use-toast.js';

const HomePage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addToCart } = useCart();
  const products = getProducts();
  const bestSellers = products.slice(0, 3);

  const categories = [
    { name: 'Floral', icon: Flower2, color: 'text-pink-400' },
    { name: 'Woody', icon: Trees, color: 'text-amber-600' },
    { name: 'Fresh', icon: Droplets, color: 'text-cyan-400' },
    { name: 'Night', icon: Moon, color: 'text-indigo-400' },
    { name: 'Signature', icon: Sparkles, color: 'text-primary' }
  ];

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

  return (
    <>
      <Helmet>
        <title>FER_QU - Luxury perfumes crafted for presence</title>
        <meta name="description" content="Experience the art of fine perfumery with FER_QU. Luxury in every drop." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1601193908723-7bd3d509224d?w=1920&q=80"
              alt="Luxury perfume bottle"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left"
          >
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
              style={{ fontFamily: 'Georgia, serif', letterSpacing: '-0.02em' }}
            >
              Crafted for presence.<br />
              Luxury in every drop.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Experience the art of fine perfumery with FER_QU
            </p>
            <Button
              onClick={() => navigate('/discover')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg transition-all duration-200 active:scale-[0.98]"
            >
              SHOP NOW
            </Button>
          </motion.div>
        </section>

        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-center text-card-foreground mb-12"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Explore collections
            </motion.h2>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {categories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={`/discover?category=${category.name}`}
                    className="flex flex-col items-center p-6 bg-background rounded-xl border border-border hover:border-primary transition-all duration-200 hover:shadow-lg group"
                  >
                    <category.icon size={48} className={`${category.color} mb-4 group-hover:scale-110 transition-transform duration-200`} />
                    <span className="text-foreground font-medium">{category.name}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Best sellers
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {bestSellers.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 group"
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
                  <div className="p-6">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mb-3">{product.type} • {product.size}</p>
                    <div className="flex items-center mb-4">
                      <Star size={16} className="text-primary fill-primary" />
                      <span className="text-sm text-card-foreground ml-1 font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground ml-1">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
                      <Button
                        onClick={() => handleAddToCart(product)}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all duration-200 active:scale-[0.98]"
                      >
                        ADD TO BAG
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;