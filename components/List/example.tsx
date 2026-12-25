// @dsCard group="Containers" height=280
import { Badge, Checkbox, Glass, List } from 'opaline';

const ITEMS = [
  { id: 'ridge', title: 'Blue ridge 7', note: '4.20 ct, Queensland', start: <Checkbox aria-label="Blue ridge 7" defaultChecked />, end: <Badge state="good">Set</Badge> },
  { id: 'vein', title: 'Night vein 2', note: '2.85 ct, New South Wales', start: <Checkbox aria-label="Night vein 2" />, end: <Badge state="warn">In work</Badge> },
  { id: 'line', title: 'Coral line 11', note: '6.10 ct, Wollo', start: <Checkbox aria-label="Coral line 11" />, end: <Badge state="bad">Cracked</Badge> },
];

export function Example() {
  return <Glass variant="regular" className="example_pane"><List items={ITEMS} /></Glass>;
}
