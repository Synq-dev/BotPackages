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
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our packages come loaded with professional tools and resources to help you build, deploy, and scale your Discord bots.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group p-6 rounded-xl bg-card border border-card-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
                data-testid={`card-feature-${idx}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
