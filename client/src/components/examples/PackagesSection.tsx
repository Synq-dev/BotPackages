import PackagesSection from '../PackagesSection';

export default function PackagesSectionExample() {
  return (
    <PackagesSection 
      onBuyNow={(pkg) => console.log('Buy package:', pkg)}
    />
  );
}
