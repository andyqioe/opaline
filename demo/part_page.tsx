// The page of one component: what it does, a live example and the code.

import { PARTS, type Part } from 'catalog';
import { Button, Glass, Icon } from 'opaline';
import '../components/example.css';
import { CodePane } from './code_pane.tsx';

export interface PartPageProps {
  part: Part;
  open_page: (page_id: string) => void;
}

export function PartPage({ part, open_page }: PartPageProps) {
  const { name, summary, height, sample, Example } = part;
  const index = PARTS.indexOf(part);
  const previous = PARTS[index - 1];
  const next = PARTS[index + 1];
  return (
    <>
      <Glass variant="regular" className="pane">
        <h1 className="title">{name}</h1>
        <p className="body">{summary}</p>
      </Glass>
      <div className="part_stage" style={{ minBlockSize: height }}><Example /></div>
      <CodePane label="Code" code={sample} />
      <nav className="bench_line" aria-label="Components">
        {previous && <Button icon={<Icon name="chevron_left" />} onClick={() => open_page(previous.name)}>{previous.name}</Button>}
        {next && <Button className="part_next" onClick={() => open_page(next.name)}>{next.name}<Icon name="chevron_right" /></Button>}
      </nav>
    </>
  );
}
