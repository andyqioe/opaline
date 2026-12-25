// @dsCard group="Inputs" height=200
import { Glass, RadioGroup } from 'opaline';

const ITEMS = [{ value: 'vein', label: 'Follow the vein' }, { value: 'field', label: 'Follow the field' }, { value: 'none', label: 'No direction' }];

export function Example() {
  return (
    <Glass variant="regular" className="example_pane">
      <RadioGroup aria-label="Direction of the cut" items={ITEMS} defaultValue="vein" />
    </Glass>
  );
}
