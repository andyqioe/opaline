// @dsCard height=288
import { Glass, Icon, Slider, Switch, TabBar } from 'opaline';
import './example.css';

const TABS = [
  { value: 'lens', label: 'Lens', icon: <Icon name="lens" /> },
  { value: 'cuts', label: 'Cuts', icon: <Icon name="stone" /> },
  { value: 'light', label: 'Light', icon: <Icon name="light" /> },
];

export function Example() {
  return (
    <div className="cover">
      <Glass variant="regular" className="cover_name">
        <p className="note">The Glisse components, cut from an opal</p>
        <h1 className="display">Opaline</h1>
      </Glass>
      <Glass className="cover_lens" role="img" aria-label="A lens on the vein of the opal" />
      <div className="cover_parts">
        <TabBar aria-label="Sections" items={TABS} defaultValue="cuts" />
        <Slider aria-label="Light" defaultValue={64} />
        <Switch aria-label="Focus" defaultChecked />
      </div>
    </div>
  );
}
