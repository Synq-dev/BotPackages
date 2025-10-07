import { useState } from 'react';
import PaymentModal from '../PaymentModal';
import { Package } from '../PackageCard';
import { Button } from '@/components/ui/button';

const samplePackage: Package = {
  id: 'advanced',
  name: 'Advanced Package',
  price: 70,
  accentColor: 'blue',
  domain: '.com or .dev domain',
  vps: 'Higher-tier server for better performance',
  templates: 'Advanced templates, API integrations, cloud-ready setups',
  extras: ['Multiple DB templates', 'Cloud storage/backup scripts'],
  paymentLink: 'https://oxapay.com/payment/advanced-package',
};

export default function PaymentModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>
        Open Payment Modal
      </Button>
      <PaymentModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        selectedPackage={samplePackage}
      />
    </div>
  );
}
