// @dsCard group="Actions" height=168
import { Button, Icon } from 'opaline';

export function Example() {
  return (
    <div className="example_row">
      <Button variant="filled">Save the cut</Button>
      <Button>Compare</Button>
      <Button icon={<Icon name="copy" />} aria-label="Copy the values" />
      <Button destructive>Remove the cut</Button>
      <Button variant="filled" loading>Save the cut</Button>
      <Button disabled>Not ready</Button>
    </div>
  );
}
