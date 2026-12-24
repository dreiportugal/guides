/**
 * The library's content lives in /library as Markdown files:
 *
 *   library/<shelf>/<entry>.md
 *
 * Add a file and it appears. Add a folder and it becomes a shelf.
 */

export type Entry = {
  shelf: string;
  slug: string;
  title: string;
  summary: string;
  order: number;
  body: string;
};

export type Shelf = {id: string; name: string; about: string; entries: Entry[]};

/** Order, name and description of the shelves. A folder not listed here still shows, at the end. */
const SHELVES: Record<string, [name: string, about: string]> = {
  prompts: ['Prompts', 'Copy one, paste it into your AI tool, and fill in the blanks.'],
  'learning-style': ['My learning style', 'How you like things explained, so any AI teaches you your way.'],
  subagents: ['Subagents', 'Helpers that do one job and report back.'],
  checklists: ['Checklists', 'What to check for each kind of project.'],
  design: ['UI and motion', 'Layout, states, accessibility and animation.'],
  security: ['Security', 'Protect your users, your data and your keys.'],
  react: ['React', 'Components, state, effects and speed.'],
  typescript: ['TypeScript', 'Types that catch mistakes before you run the code.'],
  nodejs: ['Node.js', 'Servers, errors and safe defaults.'],
  postgresql: ['PostgreSQL', 'Tables, indexes, queries and migrations.'],
  'software-engineering': ['Software engineering', 'Habits that keep code easy to change.'],
  'system-design': ['System design', 'Think through a system before you build it.'],
  testing: ['Testing', 'Prove that it works.'],
  'git-and-deployment': ['Git and deployment', 'Save your work and put it online safely.'],
};

export function parseEntry(path: string, raw: string): Entry {
  const [shelf = '', file = ''] = path.split('/').slice(-2);
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  const meta: Record<string, string> = {};
  for (const line of match?.[1]?.split('\n') ?? []) {
    const colon = line.indexOf(':');
    if (colon > 0) meta[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  const slug = file.replace(/\.md$/, '');
  return {
    shelf,
    slug,
    title: meta.title || toName(slug),
    summary: meta.summary ?? '',
    order: Number(meta.order) || 100,
    body: text.slice(match?.[0].length ?? 0).trim(),
  };
}

export function buildShelves(files: Record<string, string>): Shelf[] {
  const entries = Object.entries(files).map(([path, raw]) => parseEntry(path, raw));
  const known = Object.keys(SHELVES);
  const extra = [...new Set(entries.map(e => e.shelf))].filter(id => !known.includes(id)).sort();
  return [...known, ...extra]
    .map(id => ({
      id,
      name: SHELVES[id]?.[0] ?? toName(id),
      about: SHELVES[id]?.[1] ?? '',
      entries: entries
        .filter(e => e.shelf === id)
        .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title)),
    }))
    .filter(shelf => shelf.entries.length > 0);
}

/** Every word must appear somewhere. Title matches come first. */
export function searchEntries(shelves: Shelf[], query: string): Entry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const has = (text: string) => words.every(word => text.toLowerCase().includes(word));
  const all = shelves.flatMap(shelf => shelf.entries.map(entry => ({entry, shelfName: shelf.name})));
  const rank = ({entry, shelfName}: (typeof all)[number]) =>
    has(entry.title) ? 0
    : has(`${shelfName} ${entry.title} ${entry.summary}`) ? 1
    : has(`${shelfName} ${entry.title} ${entry.summary} ${entry.body}`) ? 2
    : 3;
  return all
    .map(item => ({entry: item.entry, rank: rank(item)}))
    .filter(item => item.rank < 3)
    .sort((a, b) => a.rank - b.rank)
    .map(item => item.entry);
}

const BLANK_PROJECT = 'Not described yet. Ask me what I want to build.';

/** The text that gets copied. A project description fills in {{PROJECT}}. */
export function copyText(entry: Entry, project = ''): string {
  return entry.body.replaceAll('{{PROJECT}}', () => project.trim() || BLANK_PROJECT) + '\n';
}

export function copyMany(entries: Entry[], project = ''): string {
  return entries.map(entry => copyText(entry, project)).join('\n---\n\n');
}

function toName(id: string): string {
  const words = id.replaceAll('-', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}
