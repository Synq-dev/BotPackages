import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Discord_bot_dashboard_hero_illustration_585976ff.png';

interface HeroSectionProps {
  onCTAClick: () => void;
}

export default function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 -z-10" />
      
      <div className="absolute inset-0 opacity-30 -z-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-chart-2/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Digital Products • Instant Delivery</span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Start Your Discord Bot Journey{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-4">
                Today!
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Complete development packages with domain, VPS server, premium templates, and professional resources. Get everything you need to build and deploy your Discord bot.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={onCTAClick}
                className="text-lg px-8 py-6 bg-chart-2 hover:bg-chart-2/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                data-testid="button-choose-package"
              >
                Choose Your Package
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 backdrop-blur-sm"
                data-testid="button-learn-more"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4 flex-wrap">
              <div>
                <div className="text-3xl font-bold text-foreground">3</div>
                <div className="text-sm text-muted-foreground">Packages</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">Instant</div>
                <div className="text-sm text-muted-foreground">Delivery</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-chart-4/20 rounded-2xl blur-3xl" />
            <img 
              src={heroImage} 
              alt="Discord Bot Dashboard" 
              className="relative rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
