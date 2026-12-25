// @dsCard group="Inputs" height=128
import { Select } from 'opaline';

const SHAPES = [{ value: 'cabochon', label: 'Cabochon' }, { value: 'freeform', label: 'Freeform' }, { value: 'inlay', label: 'Inlay' }];
const TONES = [{ value: 'light', label: 'Light opal' }, { value: 'dark', label: 'Black opal' }];

export function Example() {
  return (
    <div className="example_row">
      <Select aria-label="Shape" items={SHAPES} defaultValue="cabochon" />
      <Select aria-label="Body tone" items={TONES} defaultValue="dark" />
    </div>
  );
}
