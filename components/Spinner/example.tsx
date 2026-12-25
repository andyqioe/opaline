// @dsCard group="Status" height=128
import { Glass, Spinner } from 'opaline';

export function Example() {
  return (
    <Glass variant="regular" className="example_pane">
      <span className="example_line" style={{ justifyContent: 'center' }}><Spinner size="sm" /><Spinner size="md" /><Spinner size="lg" aria-label="The GPU carves the stone" /></span>
    </Glass>
  );
}
