// @dsCard group="Status" height=128
import { Badge, Glass } from 'opaline';

export function Example() {
  return (
    <Glass variant="regular" className="example_pane" style={{ inlineSize: 'auto' }}>
      <div className="example_row"><Badge state="good">Set</Badge><Badge state="warn">In work</Badge><Badge state="bad">Cracked</Badge></div>
    </Glass>
  );
}
