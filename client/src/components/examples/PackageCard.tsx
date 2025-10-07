import PackageCard, { Package } from '../PackageCard';

const samplePackage: Package = {
  id: 'starter',
  name: 'Starter Package',
  price: 40,
  accentColor: 'purple',
  domain: '.dev domain',
  vps: 'Coding & running projects 24/7',
  templates: 'Starter templates, project structure, sample files',
  extras: [
    'Pre-configured DB (MongoDB/SQLite)',
    'Sample folder structure',
    'Hosting setup scripts',
    'Optional SSL/HTTPS'
  ],
  paymentLink: 'https://oxapay.com/payment/starter-package',
};

export default function PackageCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <PackageCard 
        pkg={samplePackage}
        onBuyNow={(pkg) => console.log('Buy now:', pkg)}
      />
    </div>
  );
}
