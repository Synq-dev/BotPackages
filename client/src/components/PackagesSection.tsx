import PackageCard, { Package } from './PackageCard';

interface PackagesSectionProps {
  onBuyNow: (pkg: Package) => void;
}

export const packages: Package[] = [
  {
    id: 'starter',
    name: 'Starter Package',
    price: 40,
    accentColor: 'purple',
    domain: '.dev domain',
    vps: 'Coding & running projects 24/7',
    templates: 'Starter templates, project structure, sample files, environment setup',
    extras: [
      'Pre-configured DB (MongoDB/SQLite)',
      'Sample folder structure',
      'Hosting setup scripts',
      'Optional SSL/HTTPS'
    ],
    paymentLink: 'https://oxapay.com/payment/starter-package',
  },
  {
    id: 'advanced',
    name: 'Advanced Package',
    price: 70,
    accentColor: 'blue',
    domain: '.com or .dev domain',
    vps: 'Higher-tier server for better performance',
    templates: 'Advanced templates, API integrations, cloud-ready setups',
    extras: [
      'Multiple DB templates',
      'Cloud storage/backup scripts',
      'Pre-configured Docker setup',
      'SSL/HTTPS ready',
      'Optional analytics/logging'
    ],
    paymentLink: 'https://oxapay.com/payment/advanced-package',
    popular: true,
  },
  {
    id: 'pro',
    name: 'Pro Package',
    price: 100,
    accentColor: 'green',
    domain: 'Premium .com or .io domain',
    vps: 'Powerful server for multiple projects',
    templates: 'Full dev environment templates, team collaboration ready',
    extras: [
      'Multiple VPS configurations',
      'Full cloud DB setup (MongoDB Atlas/Supabase)',
      'Docker & deployment scripts',
      'SSL/HTTPS & webhook-ready setup',
      'CI/CD templates',
      'Cloud backup scripts'
    ],
    paymentLink: 'https://oxapay.com/payment/pro-package',
  },
];

export default function PackagesSection({ onBuyNow }: PackagesSectionProps) {
  return (
    <section id="packages" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Choose Your Perfect Package
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            All packages include domain, VPS server, premium templates, and complete setup. Select the plan that matches your project needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onBuyNow={onBuyNow} />
          ))}
        </div>
      </div>
    </section>
  );
}
