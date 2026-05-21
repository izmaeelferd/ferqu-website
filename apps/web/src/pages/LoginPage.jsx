import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useToast } from '@/hooks/use-toast.js';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const from = location.state?.from?.pathname || '/profile';

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      const result = signup(formData.name, formData.email, formData.password);
      if (result.success) {
        toast({
          title: 'Account created',
          description: 'Welcome to FER_QU!'
        });
        navigate(from, { replace: true });
      } else {
        toast({
          title: 'Signup failed',
          description: result.error,
          variant: 'destructive'
        });
      }
    } else {
      const result = login(formData.email, formData.password);
      if (result.success) {
        toast({
          title: 'Welcome back',
          description: 'You have successfully logged in.'
        });
        navigate(from, { replace: true });
      } else {
        toast({
          title: 'Login failed',
          description: result.error,
          variant: 'destructive'
        });
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${isSignup ? 'Sign up' : 'Login'} - FER_QU`}</title>
        <meta name="description" content="Access your FER_QU account." />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-foreground font-bold text-2xl">FQ</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: 'Georgia, serif' }}>
              {isSignup ? 'Create account' : 'Welcome back'}
            </h1>
            <p className="text-muted-foreground">
              {isSignup ? 'Join FER_QU luxury perfume club' : 'Sign in to your account'}
            </p>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              {isSignup && (
                <div>
                  <Label htmlFor="name" className="text-card-foreground">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="mt-1 bg-background text-foreground"
                  />
                </div>
              )}

              <div>
                <Label htmlFor="email" className="text-card-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="mt-1 bg-background text-foreground"
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-card-foreground">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="mt-1 bg-background text-foreground"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg transition-all duration-200 active:scale-[0.98]"
              >
                {isSignup ? 'Create Account' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsSignup(!isSignup)}
                className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium"
              >
                {isSignup ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default LoginPage;