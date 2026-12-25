// @dsCard group="Foundation" height=340
import { Glass } from 'opaline';
import './example.css';

export function Example() {
  return (
    <div className="glass_shelf">
      <Glass variant="regular"><strong>Regular</strong><small>For text of all sizes</small></Glass>
      <Glass><strong>Default</strong><small>For short text</small></Glass>
      <Glass variant="clear" interactive className="glass_large"><strong>Clear</strong></Glass>
      <Glass className="glass_lens" role="img" aria-label="A lens" />
    </div>
  );
}
