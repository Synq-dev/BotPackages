import { useState, useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import PackagesSection from '@/components/PackagesSection';
import FeaturesSection from '@/components/FeaturesSection';
import ContactSection from '@/components/ContactSection';
import PaymentModal from '@/components/PaymentModal';
import { Package } from '@/components/PackageCard';

export default function HomePage() {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const handleCTAClick = () => {
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBuyNow = (pkg: Package) => {
    console.log('Selected package:', pkg.name, 'Payment Link:', pkg.paymentLink);
    setSelectedPackage(pkg);
    setIsPaymentModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsPaymentModalOpen(false);
    // Reset selectedPackage after modal animation completes
    setTimeout(() => setSelectedPackage(null), 300);
  };

  return (
    <div className="min-h-screen">
      <HeroSection onCTAClick={handleCTAClick} />
      <PackagesSection onBuyNow={handleBuyNow} />
      <FeaturesSection />
      <ContactSection />
      
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={handleCloseModal}
        selectedPackage={selectedPackage}
      />

      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Discord Bot Packages. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
