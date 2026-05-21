import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { useCart } from '@/hooks/useCart.jsx';
import { useLoyalty } from '@/contexts/LoyaltyContext.jsx';
import { useToast } from '@/hooks/use-toast.js';

const CheckoutForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { addPoints } = useLoyalty();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.address || !formData.city || !formData.zipCode) {
        toast({
          title: 'Missing information',
          description: 'Please fill in all shipping details.',
          variant: 'destructive'
        });
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.cardNumber || !formData.expiryDate || !formData.cvv) {
        toast({
          title: 'Missing information',
          description: 'Please fill in all payment details.',
          variant: 'destructive'
        });
        return;
      }
      setStep(3);
    } else if (step === 3) {
      const orderNumber = `FQ${Date.now().toString().slice(-8)}`;
      const totalAmount = parseFloat(getCartTotal().replace('$', ''));
      const pointsEarned = Math.floor(totalAmount);

      const order = {
        id: orderNumber,
        items: cartItems,
        total: getCartTotal(),
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          zipCode: formData.zipCode
        },
        date: new Date().toISOString(),
        status: 'Processing'
      };

      const orders = JSON.parse(localStorage.getItem('ferqu_orders') || '[]');
      orders.push(order);
      localStorage.setItem('ferqu_orders', JSON.stringify(orders));

      addPoints(pointsEarned, `Purchase - Order ${orderNumber}`);
      clearCart();

      navigate('/success', { state: { orderNumber, pointsEarned } });
    }
  };

  const totalAmount = getCartTotal();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3].map(num => (
            <div key={num} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-200 ${
                step >= num ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {num}
              </div>
              {num < 3 && (
                <div className={`flex-1 h-1 mx-2 transition-all duration-200 ${
                  step > num ? 'bg-primary' : 'bg-muted'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Shipping</span>
          <span>Payment</span>
          <span>Review</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {step === 1 && (
          <div className="bg-card p-6 rounded-xl border border-border space-y-4">
            <h2 className="text-xl font-semibold text-card-foreground mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Shipping Address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="fullName" className="text-card-foreground">Full Name</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="mt-1 bg-background text-foreground"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="email" className="text-card-foreground">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="mt-1 bg-background text-foreground"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address" className="text-card-foreground">Address</Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="mt-1 bg-background text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="city" className="text-card-foreground">City</Label>
                <Input
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  className="mt-1 bg-background text-foreground"
                />
              </div>
              <div>
                <Label htmlFor="zipCode" className="text-card-foreground">ZIP Code</Label>
                <Input
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  required
                  className="mt-1 bg-background text-foreground"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-card p-6 rounded-xl border border-border space-y-4">
            <h2 className="text-xl font-semibold text-card-foreground mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Payment Method
            </h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="cardNumber" className="text-card-foreground">Card Number</Label>
                <div className="relative mt-1">
                  <Input
                    id="cardNumber"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    required
                    className="bg-background text-foreground pl-10"
                  />
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiryDate" className="text-card-foreground">Expiry Date</Label>
                  <Input
                    id="expiryDate"
                    name="expiryDate"
                    placeholder="MM/YY"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    required
                    className="mt-1 bg-background text-foreground"
                  />
                </div>
                <div>
                  <Label htmlFor="cvv" className="text-card-foreground">CVV</Label>
                  <Input
                    id="cvv"
                    name="cvv"
                    placeholder="123"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    required
                    className="mt-1 bg-background text-foreground"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-card p-6 rounded-xl border border-border space-y-6">
            <h2 className="text-xl font-semibold text-card-foreground mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Order Review
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-card-foreground mb-2">Shipping Address</h3>
                <p className="text-sm text-muted-foreground">
                  {formData.fullName}<br />
                  {formData.address}<br />
                  {formData.city}, {formData.zipCode}
                </p>
              </div>
              <div>
                <h3 className="font-medium text-card-foreground mb-2">Payment Method</h3>
                <p className="text-sm text-muted-foreground">
                  Card ending in {formData.cardNumber.slice(-4)}
                </p>
              </div>
              <div>
                <h3 className="font-medium text-card-foreground mb-2">Order Items</h3>
                <div className="space-y-2">
                  {cartItems.map(item => (
                    <div key={item.variant.id} className="flex justify-between text-sm">
                      <span className="text-card-foreground">{item.product.title} × {item.quantity}</span>
                      <span className="text-card-foreground">{item.variant.price_formatted}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-card p-6 rounded-xl border border-border">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-card-foreground">Total</span>
            <span className="text-2xl font-bold text-primary">{totalAmount}</span>
          </div>
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg transition-all duration-200 active:scale-[0.98]"
          >
            {step === 3 ? (
              <>
                <Lock size={20} className="mr-2" />
                Pay {totalAmount}
              </>
            ) : (
              'Continue'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;