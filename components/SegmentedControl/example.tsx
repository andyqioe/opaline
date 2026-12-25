// @dsCard group="Inputs" height=128
import { SegmentedControl } from 'opaline';

const ITEMS = [{ value: 'vein', label: 'Vein' }, { value: 'field', label: 'Field' }, { value: 'both', label: 'Both' }];

export function Example() {
  return <SegmentedControl aria-label="Part of the stone" items={ITEMS} defaultValue="vein" />;
}
