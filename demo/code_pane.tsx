// A pane with code that a person can copy.

import { Button, Glass, Icon, Toast } from 'opaline';
import { useState } from 'react';

const COPIED = 'The code is copied.';
const NOT_COPIED = 'The browser did not permit the copy. Select the code and copy it.';

export interface CodePaneProps {
  label: string;
  code: string;
}

async function copy_text(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function CodePane({ label, code }: CodePaneProps) {
  const [is_open, set_open] = useState(false);
  const [message, set_message] = useState(COPIED);
  const copy_code = async (): Promise<void> => {
    set_message((await copy_text(code)) ? COPIED : NOT_COPIED);
    set_open(true);
  };
  return (
    <>
      <Glass variant="regular" className="pane">
        <div className="code_bar">
          <h2 className="label">{label}</h2>
          <Button size="sm" icon={<Icon name="copy" />} onClick={copy_code}>Copy</Button>
        </div>
        <pre tabIndex={0} aria-label={label}><code>{code}</code></pre>
      </Glass>
      <Toast open={is_open} onOpenChange={set_open}>{message}</Toast>
    </>
  );
}
