// @dsCard group="Containers" height=360
import { Glass, Icon, List, ScrollArea, Toolbar, ToolbarTitle } from 'opaline';
import './example.css';

const BAR_PX = 60;
const ROWS = [
  ['Blue ridge 7', '4.20 ct'], ['Night vein 2', '2.85 ct'], ['Coral line 11', '6.10 ct'], ['Cold star 3', '1.95 ct'],
  ['Green reef 5', '3.30 ct'], ['Red creek 9', '5.75 ct'], ['White fold 4', '2.10 ct'], ['Deep field 6', '7.40 ct'],
].map(([title, note]) => ({ id: title!, title, note, start: <Icon name="stone" /> }));

export function Example() {
  return (
    <Glass variant="regular" className="example_window scroll_window">
      <Toolbar aria-label="Cutting list" items={[<ToolbarTitle title="Cutting list" subtitle="8 cuts" />, 'spacer', [{ label: 'Add a cut', icon: <Icon name="plus" /> }]]} />
      <ScrollArea bar={BAR_PX} tabIndex={0} aria-label="Cuts"><List items={ROWS} /></ScrollArea>
    </Glass>
  );
}
