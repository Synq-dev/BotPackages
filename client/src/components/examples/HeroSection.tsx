import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onCTAClick={() => {
        document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
      }}
    />
  );
}
