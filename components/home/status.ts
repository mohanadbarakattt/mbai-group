import { useI18n } from '../../i18n';
import type { Product } from '../data/products';

export function useStatusLabel() {
  const { dict } = useI18n();
  return (s: Product['status']) =>
    ({ Live: dict.ventures.statusLive, Preview: dict.ventures.statusPreview, Building: dict.ventures.statusBuilding, 'Open source': dict.nav.openSource })[s];
}
