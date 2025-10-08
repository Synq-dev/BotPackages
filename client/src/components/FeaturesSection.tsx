import { Server, Code2, Database, Shield, Zap, Cloud, Lock, GitBranch } from 'lucide-react';

const features = [
  {
    icon: Server,
    title: 'VPS Hosting',
    description: '24/7 server access for running your bots without interruption',
  },
  {
    icon: Code2,
    title: 'Premium Templates',
    description: 'Production-ready code templates to jumpstart your project',
  },
  {
    icon: Database,
    title: 'Database Setup',
    description: 'Pre-configured databases with backup and migration scripts',
  },
  {
    icon: Shield,
    title: 'SSL/HTTPS Ready',
    description: 'Secure connections with automatic SSL certificate setup',
  },
  {
    icon: Zap,
    title: 'Fast Deployment',
    description: 'Launch your bot in minutes with automated deployment scripts',
  },
  {
    icon: Cloud,
    title: 'Cloud Integration',
    description: 'Ready-to-use cloud storage and backup solutions',
  },
  {
    icon: Lock,
    title: 'Security First',
    description: 'Best practices and secure configurations built-in',
  },
  {
    icon: GitBranch,
    title: 'CI/CD Ready',
    description: 'Continuous integration and deployment templates included',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our packages include professional tools and resources to help you build, deploy, and scale your Discord bots.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-card-border hover:border-primary/30 hover:bg-card transition-all duration-300"
                data-testid={`card-feature-${idx}`}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-4/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-chart-4/30 transition-all duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
