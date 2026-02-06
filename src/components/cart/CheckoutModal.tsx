'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import { CreditCard, Truck, CheckCircle2, Package, MapPin } from 'lucide-react';
import { toast } from 'sonner';

interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CheckoutModal({ open, onOpenChange }: CheckoutModalProps) {
  const { items, totalPrice, clearCart } = useCartStore();
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const shipping = totalPrice > 100000 ? 0 : 5000;
  const tax = totalPrice * 0.075;
  const total = totalPrice + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDetailsNext = () => {
    if (!formData.email || !formData.firstName || !formData.lastName || !formData.address || !formData.phone) {
      toast.error('Please fill in all shipping details');
      return;
    }
    setStep('payment');
  };

  const handlePayment = () => {
    if (!formData.cardNumber || !formData.expiry || !formData.cvv) {
      toast.error('Please fill in all payment details');
      return;
    }
    setStep('success');
    setTimeout(() => {
      clearCart();
      onOpenChange(false);
      setStep('details');
      toast.success('Order placed successfully!');
    }, 3000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white p-0">
        {step === 'details' && (
          <div className="bg-white">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-50 to-pink-50 px-6 py-6 border-b">
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                    <Truck className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-bold">Shipping Details</DialogTitle>
                    <DialogDescription className="text-base">Where should we send your order?</DialogDescription>
                  </div>
                </div>
              </DialogHeader>
            </div>

            {/* Form */}
            <div className="px-6 py-6 space-y-4 bg-white">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="font-semibold">First Name *</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="h-11 bg-gray-50 border-gray-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="font-semibold">Last Name *</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="h-11 bg-gray-50 border-gray-200"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="h-11 bg-gray-50 border-gray-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="font-semibold">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+234 800 000 0000"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="h-11 bg-gray-50 border-gray-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="font-semibold">Address *</Label>
                <Input
                  id="address"
                  name="address"
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="h-11 bg-gray-50 border-gray-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city" className="font-semibold">City *</Label>
                  <Input
                    id="city"
                    name="city"
                    placeholder="Lagos"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="h-11 bg-gray-50 border-gray-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zipCode" className="font-semibold">ZIP Code</Label>
                  <Input
                    id="zipCode"
                    name="zipCode"
                    placeholder="100001"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="h-11 bg-gray-50 border-gray-200"
                  />
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 px-6 py-6 border-t">
              <div className="bg-white rounded-xl p-4 space-y-3 shadow-sm">
                <h3 className="font-bold text-lg mb-3">Order Summary</h3>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal ({items.length} items)</span>
                  <span className="font-semibold">{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : ''}`}>
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold">{formatCurrency(tax)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-xl">
                  <span className="font-bold">Total</span>
                  <span className="font-bold text-orange-500">{formatCurrency(total)}</span>
                </div>
              </div>

              <Button 
                className="w-full mt-4 h-12 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg" 
                size="lg" 
                onClick={handleDetailsNext}
              >
                <Truck className="mr-2 h-5 w-5" />
                Continue to Payment
              </Button>
            </div>
          </div>
        )}

        {step === 'payment' && (
          <div className="bg-white">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-6 border-b">
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <CreditCard className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-bold">Payment Information</DialogTitle>
                    <DialogDescription className="text-base">Secure payment processing</DialogDescription>
                  </div>
                </div>
              </DialogHeader>
            </div>

            {/* Form */}
            <div className="px-6 py-6 space-y-4 bg-white">
              <div className="space-y-2">
                <Label htmlFor="cardNumber" className="font-semibold">Card Number *</Label>
                <Input
                  id="cardNumber"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  className="h-11 bg-gray-50 border-gray-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry" className="font-semibold">Expiry Date *</Label>
                  <Input
                    id="expiry"
                    name="expiry"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={formData.expiry}
                    onChange={handleInputChange}
                    className="h-11 bg-gray-50 border-gray-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv" className="font-semibold">CVV *</Label>
                  <Input
                    id="cvv"
                    name="cvv"
                    placeholder="123"
                    maxLength={3}
                    value={formData.cvv}
                    onChange={handleInputChange}
                    className="h-11 bg-gray-50 border-gray-200"
                  />
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-gradient-to-r from-orange-50 to-pink-50 border-2 border-orange-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">Shipping Address:</p>
                    <p className="text-sm text-gray-700">
                      {formData.firstName} {formData.lastName}
                      <br />
                      {formData.address}
                      <br />
                      {formData.city}, {formData.zipCode}
                      <br />
                      {formData.phone}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-6 py-6 border-t">
              <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">Total Amount</span>
                  <span className="font-bold text-2xl text-orange-500">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 h-12 border-2 rounded-xl font-semibold" 
                  onClick={() => setStep('details')}
                >
                  Back
                </Button>
                <Button 
                  className="flex-1 h-12 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg" 
                  size="lg" 
                  onClick={handlePayment}
                >
                  <CreditCard className="mr-2 h-5 w-5" />
                  Pay {formatCurrency(total)}
                </Button>
              </div>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="bg-white">
            <div className="flex flex-col items-center justify-center py-16 px-6 space-y-6">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-2xl">
                <CheckCircle2 className="h-14 w-14 text-white" />
              </div>
              <div className="text-center">
                <DialogTitle className="text-3xl font-bold mb-2">Order Confirmed!</DialogTitle>
                <DialogDescription className="text-base max-w-md">
                  Thank you for your purchase. You will receive a confirmation email at <span className="font-semibold text-orange-500">{formData.email}</span> shortly.
                </DialogDescription>
              </div>
              <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-6 w-full border-2 border-orange-200">
                <div className="flex items-start gap-3">
                  <Package className="h-6 w-6 text-orange-500 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold mb-2">Order Summary:</p>
                    <p className="text-sm text-gray-700">
                      {items.length} item(s) • Total: <span className="font-bold text-orange-500">{formatCurrency(total)}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}