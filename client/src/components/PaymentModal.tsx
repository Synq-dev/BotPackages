import { ExternalLink, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Package } from './PackageCard';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: Package | null;
}

export default function PaymentModal({ isOpen, onClose, selectedPackage }: PaymentModalProps) {
  if (!selectedPackage) return null;

  const handleProceed = () => {
    window.open(selectedPackage.paymentLink, '_blank');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-payment">
        <DialogHeader>
          <DialogTitle className="text-2xl">Confirm Your Purchase</DialogTitle>
          <DialogDescription>
            You're about to purchase the {selectedPackage.name}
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

          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground">
              You'll be redirected to OxaPay for secure payment processing. After payment, you'll receive setup instructions via email within 24 hours.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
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
