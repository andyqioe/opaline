// @dsCard group="Inputs" height=200
import { Checkbox, Glass } from 'opaline';

export function Example() {
  return (
    <Glass variant="regular" className="example_pane">
      <label className="example_line"><Checkbox indeterminate />All cuts</label>
      <label className="example_line"><Checkbox defaultChecked />Blue ridge 7</label>
      <label className="example_line"><Checkbox />Night vein 2</label>
    </Glass>
  );
}
