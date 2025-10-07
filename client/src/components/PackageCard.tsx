import { Check, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface Package {
  id: string;
  name: string;
  price: number;
  accentColor: string;
  domain: string;
  vps: string;
  templates: string;
  extras: string[];
  paymentLink: string;
  popular?: boolean;
}

interface PackageCardProps {
  pkg: Package;
  onBuyNow: (pkg: Package) => void;
}

export default function PackageCard({ pkg, onBuyNow }: PackageCardProps) {
  const accentColorMap: Record<string, string> = {
    purple: 'border-t-chart-3',
    blue: 'border-t-chart-4',
    green: 'border-t-chart-2',
  };

  const accentBgMap: Record<string, string> = {
    purple: 'from-chart-3/20',
    blue: 'from-chart-4/20',
    green: 'from-chart-2/20',
  };

  return (
    <Card 
      className={`relative p-6 md:p-8 border-t-4 ${accentColorMap[pkg.accentColor]} hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full`}
      data-testid={`card-package-${pkg.id}`}
    >
      {pkg.popular && (
        <Badge 
          className="absolute -top-3 left-1/2 -translate-x-1/2 bg-chart-2 text-white px-4 py-1"
          data-testid="badge-popular"
        >
          Most Popular
        </Badge>
      )}

      <div className={`absolute inset-0 bg-gradient-to-br ${accentBgMap[pkg.accentColor]} to-transparent opacity-50 rounded-lg -z-10`} />

      <div className="space-y-6 flex-1 flex flex-col">
        <div>
          <h3 className="text-2xl font-semibold mb-2" data-testid={`text-package-name-${pkg.id}`}>
            {pkg.name}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl md:text-5xl font-bold" data-testid={`text-price-${pkg.id}`}>
              ${pkg.price}
            </span>
            <span className="text-muted-foreground">one-time</span>
          </div>
        </div>

        <div className="space-y-4 flex-1">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-chart-2 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium">Domain</div>
                <div className="text-sm text-muted-foreground">{pkg.domain}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-chart-2 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium">VPS Server</div>
                <div className="text-sm text-muted-foreground">{pkg.vps}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-chart-2 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-medium">Premium Templates</div>
                <div className="text-sm text-muted-foreground">{pkg.templates}</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="font-medium mb-3">Extras Included:</div>
            <ul className="space-y-2">
              {pkg.extras.map((extra, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-chart-2 mt-1 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{extra}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Button 
          className="w-full mt-6 bg-chart-2 hover:bg-chart-2/90 text-white shadow-md hover:shadow-lg transition-all"
          size="lg"
          onClick={() => onBuyNow(pkg)}
          data-testid={`button-buy-${pkg.id}`}
        >
          Buy Now
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
