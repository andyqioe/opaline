// @dsCard group="Foundation" height=360
import { SegmentedControl, Stone } from 'opaline';
import { useState } from 'react';
import './example.css';

const FOCUS_ITEMS = [{ value: '1', label: 'In focus' }, { value: '0', label: 'Out of focus' }];

export function Example() {
  const [focus, set_focus] = useState('1');
  return (
    <div className="stone_box">
      <Stone is_boxed style={{ '--stone_focus': Number(focus) }} />
      <SegmentedControl aria-label="Focus of the lens" items={FOCUS_ITEMS} value={focus} onValueChange={set_focus} />
    </div>
  );
}
