// @dsCard group="Inputs" height=300
import { Field, Glass, Input } from 'opaline';

export function Example() {
  return (
    <Glass variant="regular" className="example_pane">
      <Field label="Name" note="Enter a name of 40 letters or fewer."><Input defaultValue="Blue ridge 7" /></Field>
      <Field label="Weight" error="Enter a number, for example 4.20."><Input defaultValue="four" trailing="ct" /></Field>
    </Glass>
  );
}
