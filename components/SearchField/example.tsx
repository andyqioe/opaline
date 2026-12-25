// @dsCard group="Inputs" height=128
import { SearchField } from 'opaline';

export function Example() {
  return <SearchField aria-label="Search the cuts" placeholder="Search the cuts" trailing={<kbd>/</kbd>} style={{ inlineSize: 300 }} />;
}
