// @dsCard group="Status" height=168
import { Glass, Progress } from 'opaline';

export function Example() {
  return (
    <Glass variant="regular" className="example_pane">
      <span className="example_line">Cuts that are set<output>2 of 3</output></span>
      <Progress aria-label="Cuts that are set" value={2} max={3} style={{ maxInlineSize: 'none' }} />
      <Progress aria-label="The GPU carves the stone" style={{ maxInlineSize: 'none' }} />
    </Glass>
  );
}
