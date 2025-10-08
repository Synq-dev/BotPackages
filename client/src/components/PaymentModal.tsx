import { useState } from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Package } from './PackageCard';
import { useToast } from '@/hooks/use-toast';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: Package | null;
}

export default function PaymentModal({ isOpen, onClose, selectedPackage }: PaymentModalProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const { toast } = useToast();

  if (!selectedPackage) return null;

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (emailError && validateEmail(value)) {
      setEmailError('');
    }
  };

  const handleProceed = () => {
    if (!email.trim()) {
      setEmailError('Email is required for delivery');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    // Store email for delivery
    localStorage.setItem('customerEmail', email);
    
    console.log('Proceeding to payment:', {
      package: selectedPackage.name,
      price: selectedPackage.price,
      paymentLink: selectedPackage.paymentLink,
      email: email
    });
    
    toast({
      title: 'Email saved!',
      description: 'Redirecting to payment...',
    });

    // Redirect to payment
    window.open(selectedPackage.paymentLink, '_blank');
    
    // Reset and close
    setEmail('');
    setEmailError('');
    onClose();
  };

  const handleClose = () => {
    setEmail('');
    setEmailError('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-payment">
        <DialogHeader>
          <DialogTitle className="text-2xl">Confirm Your Purchase</DialogTitle>
          <DialogDescription>
            Enter your email to receive the {selectedPackage.name}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="p-4 rounded-lg bg-card border border-card-border">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-lg" data-testid="text-modal-package-name">
                  {selectedPackage.name}
                </h3>
                <p className="text-sm text-muted-foreground">One-time payment</p>
              </div>
              <div className="text-2xl font-bold" data-testid="text-modal-price">
                ${selectedPackage.price}
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Domain:</span>
                <span className="font-medium">{selectedPackage.domain}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">VPS Server:</span>
                <span className="font-medium">Included</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Templates:</span>
                <span className="font-medium">Included</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="delivery-email" className="text-sm font-medium flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email for Product Delivery
            </label>
            <Input
              id="delivery-email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={handleEmailChange}
              className={emailError ? 'border-destructive' : ''}
              data-testid="input-delivery-email"
            />
            {emailError && (
              <p className="text-sm text-destructive" data-testid="text-email-error">
                {emailError}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Your digital products will be delivered to this email address within 24 hours after payment confirmation.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground">
              You'll be redirected to OxaPay for secure payment processing. After payment, setup instructions will be sent to your email.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleClose}
            className="flex-1"
            data-testid="button-cancel-payment"
          >
            Cancel
          </Button>
          <Button
            onClick={handleProceed}
            className="flex-1 bg-chart-2 hover:bg-chart-2/90 text-white"
            data-testid="button-proceed-payment"
          >
            Proceed to Payment
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
