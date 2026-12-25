// @dsCard group="Inputs" height=168
import { Icon, Input } from 'opaline';

export function Example() {
  return (
    <div className="example_row">
      <Input aria-label="Name" placeholder="Name of the cut" icon={<Icon name="stone" />} />
      <Input aria-label="Weight" defaultValue="4.20" inputMode="decimal" trailing="ct" clearable />
    </div>
  );
}
