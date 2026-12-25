// @dsCard group="Inputs" height=200
import { Glass, Switch } from 'opaline';

export function Example() {
  return (
    <Glass variant="regular" className="example_pane">
      <label className="example_line">Follow the pointer<Switch defaultChecked /></label>
      <label className="example_line">Show the grid<Switch /></label>
      <label className="example_line">Lock the lens<Switch disabled /></label>
    </Glass>
  );
}
