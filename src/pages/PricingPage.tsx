import { Breadcrumbs } from '../components/Breadcrumbs';
import { Pricing } from '../sections/Pricing';

export function PricingPage() {
  return (
    <div className="bg-[#fbfbfd] pt-[72px] dark:bg-[#0b1220]">
      <Breadcrumbs items={[{ label: 'Pricing' }]} />
      <Pricing />
    </div>
  );
}

