import {readdirSync, readFileSync} from 'node:fs';

import {describe, expect, it} from 'vitest';

import {buildShelves, copyMany, copyText, parseEntry, searchEntries} from './content';

const files = Object.fromEntries(
  readdirSync('library', {recursive: true, encoding: 'utf8'})
    .filter(path => path.endsWith('.md'))
    .map(path => [`/library/${path.replaceAll('\\', '/')}`, readFileSync(`library/${path}`, 'utf8')]),
);
const shelves = buildShelves(files);
const all = shelves.flatMap(shelf => shelf.entries);

describe('library files', () => {
  it.each(all.map(entry => [`${entry.shelf}/${entry.slug}`, entry] as const))('%s is complete', (_, entry) => {
    expect(entry.title).not.toBe('');
    expect(entry.summary).not.toBe('');
    expect(entry.body.length).toBeGreaterThan(100);
    expect(entry.body.match(/^```/gm)?.length ?? 0).toSatisfy((n: number) => n % 2 === 0);
  });

  it('keeps every checklist item from the first version', () => {
    const lists = shelves.find(shelf => shelf.id === 'checklists')!.entries;
    const count = lists.reduce((sum, e) => sum + (e.body.match(/^- \[ \]/gm)?.length ?? 0), 0);
    expect(count).toBe(118);
  });
});

describe('parseEntry', () => {
  it('reads details saved with Windows line endings', () => {
    const entry = parseEntry('/library/react/hooks.md', '---\r\ntitle: Hooks: a guide\r\nsummary: Short\r\n---\r\n\r\nText');
    expect(entry).toMatchObject({shelf: 'react', slug: 'hooks', title: 'Hooks: a guide', summary: 'Short', body: 'Text'});
  });

  it('works without details at the top', () => {
    expect(parseEntry('/library/new-shelf/my-note.md', 'Text')).toMatchObject({title: 'My note', body: 'Text'});
    expect(buildShelves({'/library/new-shelf/my-note.md': 'Text'})[0]?.name).toBe('New shelf');
  });
});

describe('copying', () => {
  const guide = all.find(entry => entry.slug === 'master-guide')!;

  it('puts the idea in the master guide exactly as typed', () => {
    expect(copyText(guide, ' A shop for $& and $1 ')).toContain('**The project:** A shop for $& and $1\n');
  });

  it('asks for the idea when it is empty', () => {
    expect(copyText(guide)).toContain('Ask me what I want to build');
    expect(copyText(guide)).not.toContain('{{PROJECT}}');
  });

  it('joins several entries', () => {
    const text = copyMany(all.slice(0, 2));
    expect(text).toContain(all[0]!.body.slice(-40));
    expect(text).toContain(all[1]!.body.slice(0, 40));
  });
});

describe('search', () => {
  it('puts title matches first and finds text inside entries', () => {
    expect(searchEntries(shelves, 'git commands')[0]?.slug).toBe('git-commands');
    expect(searchEntries(shelves, 'idempotency key').map(e => e.slug)).toContain('building-blocks');
    expect(searchEntries(shelves, 'zzzz')).toEqual([]);
    expect(searchEntries(shelves, '  ')).toEqual([]);
  });
});
