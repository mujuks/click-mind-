import { Breadcrumbs } from '../components/Breadcrumbs';
import { Classes } from '../sections/Classes';

export function ClassesPage() {
  return (
    <div className="bg-[#fbfbfd] pt-[72px] dark:bg-[#0b1220]">
      <Breadcrumbs items={[{ label: 'Classes' }]} />
      <Classes />
    </div>
  );
}

