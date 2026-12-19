import { Breadcrumbs } from '../components/Breadcrumbs';
import { Contact } from '../sections/Contact';

export function ContactPage() {
  return (
    <div className="bg-[#fbfbfd] pt-[72px] dark:bg-[#0b1220]">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />
      <Contact />
    </div>
  );
}

