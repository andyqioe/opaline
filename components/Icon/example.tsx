// @dsCard group="Foundation" height=200
import { Glass, Icon, type IconName } from 'opaline';
import './example.css';

const NAMES: readonly IconName[] = [
  'check', 'close', 'alert', 'plus', 'minus', 'remove', 'copy',
  'search', 'sliders', 'light', 'lens', 'stone', 'chevron_down', 'chevron_left', 'chevron_right',
];

export function Example() {
  return <Glass variant="regular" className="icon_tray">{NAMES.map((name) => <Icon key={name} name={name} />)}</Glass>;
}
