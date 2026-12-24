import {AppShell} from '@astryxdesign/core/AppShell';
import {Button} from '@astryxdesign/core/Button';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {Layout, LayoutContent, LayoutFooter, LayoutHeader} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {Markdown} from '@astryxdesign/core/Markdown';
import {Section} from '@astryxdesign/core/Section';
import {SideNav, SideNavHeading, SideNavItem, SideNavSection} from '@astryxdesign/core/SideNav';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {useToast} from '@astryxdesign/core/Toast';
import {BooksIcon, DownloadSimpleIcon, HouseIcon} from '@phosphor-icons/react';
import {useCallback, useEffect, useRef, useState} from 'react';

import {copyToClipboard, saveFile, useRoute, useSavedText} from './browser';
import {buildShelves, copyMany, copyText, searchEntries, type Entry, type Shelf} from './content';
import {Bookshelf, Cover, ShelfIcon} from './Shelf';

const files = import.meta.glob<string>('/library/*/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const shelves = buildShelves(files);
const allEntries = shelves.flatMap(shelf => shelf.entries);
const APP_NAME = 'My tools and library';
const guide = allEntries.find(entry => entry.slug === 'master-guide');

const saveIcon = <DownloadSimpleIcon size={16} weight="bold" aria-hidden />;
const HOME_ICON = {
  '--cloth': 'var(--color-accent-muted)',
  '--ink': 'var(--color-accent)',
} as React.CSSProperties;

const idOf = (entry: Entry) => `${entry.shelf}/${entry.slug}`;
const linkTo = (entry: Entry) => `#/${idOf(entry)}`;
const shelfName = (id: string) => shelves.find(shelf => shelf.id === id)?.name ?? id;

export function App() {
  const [query, setQuery] = useState('');
  const clearSearch = useCallback(() => setQuery(''), []);
  const [shelfId, slug, ...rest] = useRoute(clearSearch);
  const [project, setProject] = useSavedText('my-library-project');
  const [picked, setPicked] = useState<string[]>([]);
  const showToast = useToast();

  const shelf = shelves.find(s => s.id === shelfId);
  const entry = shelf?.entries.find(e => e.slug === slug);
  const notFound = Boolean(shelfId && (!shelf || (slug && !entry) || rest.length));
  const pageTitle = notFound ? 'Page not found' : (entry?.title ?? shelf?.name);

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${APP_NAME}` : APP_NAME;
  }, [pageTitle]);

  // After moving to another page, start reading from its heading.
  const headingRef = useRef<HTMLHeadingElement>(null);
  const path = [shelfId, slug, ...rest].join('/');
  const lastPath = useRef(path);
  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    const heading = headingRef.current;
    if (!heading) return;
    heading.tabIndex = -1;
    heading.style.outline = 'none';
    heading.focus();
  }, [path]);

  const copy = async (text: string, message: string) => {
    const ok = await copyToClipboard(text);
    showToast(
      ok
        ? {body: message, uniqueID: 'copy', collisionBehavior: 'overwrite', autoHideDuration: 3000}
        : {body: 'Your browser blocked copying. Open the page and use Save as file.', type: 'error'},
    );
  };
  const copyEntry = (e: Entry) => copy(copyText(e, project), `Copied: ${e.title}`);
  const togglePick = (e: Entry) =>
    setPicked(now => (now.includes(idOf(e)) ? now.filter(id => id !== idOf(e)) : [...now, idOf(e)]));

  const pickedEntries = picked.flatMap(id => allEntries.find(e => idOf(e) === id) ?? []);
  const listProps = {picked, onPick: togglePick, onCopy: copyEntry};
  const results = query.trim() ? searchEntries(shelves, query) : null;

  let page;
  if (results) {
    page = (
      <VStack gap={4}>
        <Heading level={1} ref={headingRef}>
          Search results
        </Heading>
        {results.length ? (
          <>
            <Text color="secondary" as="p">
              {results.length === 1 ? '1 match' : `${results.length} matches`} for “{query.trim()}”
            </Text>
            <EntryList entries={results} hasShelfName {...listProps} />
          </>
        ) : (
          <EmptyState
            title={`Nothing matches “${query.trim()}”`}
            description="Try one simpler word, such as login or index."
            headingLevel={2}
            actions={<Button label="Clear search" onClick={clearSearch} />}
          />
        )}
      </VStack>
    );
  } else if (notFound) {
    page = (
      <VStack gap={4}>
        <Heading level={1} ref={headingRef}>
          Page not found
        </Heading>
        <Text as="p">This page is not in your library. It may have been renamed or removed.</Text>
        <HStack>
          <Button label="Go to the library" href="#/" />
        </HStack>
      </VStack>
    );
  } else if (shelf && entry) {
    page = (
      <VStack gap={6} as="article">
        <Cover shelf={shelf} title={entry.title} about={entry.summary} headingRef={headingRef} isEntry>
          <HStack gap={2} wrap="wrap">
            <Button
              label="Copy"
              variant="primary"
              icon={<Icon icon="copy" size="sm" />}
              onClick={() => copyEntry(entry)}
            />
            <Button
              label="Save as file"
              icon={saveIcon}
              onClick={() => saveFile(`${entry.slug}.md`, copyText(entry, project))}
            />
          </HStack>
        </Cover>
        {/* The page already shows the title, so skip a first "# Title" line. */}
        <Markdown contentWidth="100%">{copyText(entry, project).replace(/^# .*\n+/, '')}</Markdown>
      </VStack>
    );
  } else if (shelf) {
    page = (
      <Cover shelf={shelf} title={shelf.name} about={shelf.about} headingRef={headingRef}>
        <EntryList entries={shelf.entries} {...listProps} />
      </Cover>
    );
  } else {
    page = (
      <VStack gap={8}>
        <VStack gap={2}>
          <Heading level={1} ref={headingRef}>
            {APP_NAME}
          </Heading>
          <Text color="secondary" as="p">
            {allEntries.length} notes on {shelves.length} shelves. Pull out a book to open it.
          </Text>
          <Bookshelf shelves={shelves} />
        </VStack>
        {guide && (
          <Section variant="muted" padding={6}>
            <VStack gap={4}>
              <VStack gap={1}>
                <Heading level={2}>
                  Start a new app
                </Heading>
                <Text color="secondary" as="p">
                  Describe your idea, copy the guide, and paste it into your AI tool.
                </Text>
              </VStack>
              <TextArea
                label="What do you want to build?"
                placeholder="A booking website for my sister’s hair salon"
                value={project}
                onChange={setProject}
                rows={3}
                width="100%"
              />
              <HStack gap={4} vAlign="center" wrap="wrap">
                <Button
                  label="Copy the master guide"
                  variant="primary"
                  size="lg"
                  icon={<Icon icon="copy" size="sm" />}
                  onClick={() =>
                    copy(
                      copyText(guide, project),
                      project.trim()
                        ? 'Copied the master guide with your idea'
                        : 'Copied. Your AI tool will ask what to build.',
                    )
                  }
                />
                <Link hasUnderline href={linkTo(guide)}>Read it first</Link>
              </HStack>
            </VStack>
          </Section>
        )}
        {shelves.map(s => (
          <ShelfView key={s.id} shelf={s} {...listProps} />
        ))}
      </VStack>
    );
  }

  return (
    <AppShell
      sideNav={
        <SideNav
          resizable={{defaultWidth: 304, minWidth: 260, maxWidth: 400}}
          header={<SideNavHeading
              heading={APP_NAME}
              headingHref="#/"
              icon={<BooksIcon size={28} weight="duotone" color="var(--color-accent)" aria-hidden />}
            />}>
          <SideNavSection title="Shelves" isHeaderHidden>
            <SideNavItem
              label="Everything"
              icon={
                <HStack className="shelf-icon" style={HOME_ICON} hAlign="center" vAlign="center">
                  <HouseIcon size={18} weight="duotone" aria-hidden />
                </HStack>
              }
              href="#/" isSelected={!shelfId && !results} />
            {shelves.map(s => (
              <SideNavItem
                key={s.id}
                label={s.name}
                icon={<ShelfIcon id={s.id} />}
                href={`#/${s.id}`}
                isSelected={s.id === shelfId && !results}
                endContent={
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    {s.entries.length}
                  </Text>
                }
              />
            ))}
          </SideNavSection>
        </SideNav>
      }>
      <Layout
        height="fill"
        contentWidth={800}
        header={
          <LayoutHeader hasDivider>
            <TextInput
              type="search"
              label="Search the library"
              isLabelHidden
              placeholder="Search the library"
              startIcon="search"
              hasClear
              value={query}
              onChange={setQuery}
              width="100%"
            />
          </LayoutHeader>
        }
        content={
          <LayoutContent key={results ? 'search' : path} padding={6}>
            {page}
          </LayoutContent>
        }
        footer={
          pickedEntries.length > 0 && (
            <LayoutFooter hasDivider label="Selected items" role="region">
              <HStack gap={2} vAlign="center" wrap="wrap">
                <Text weight="semibold">{pickedEntries.length} selected</Text>
                <Button
                  label="Copy together"
                  variant="primary"
                  icon={<Icon icon="copy" size="sm" />}
                  onClick={() =>
                    copy(
                      copyMany(pickedEntries, project),
                      pickedEntries.length === 1 ? 'Copied 1 item' : `Copied ${pickedEntries.length} items together`,
                    )
                  }
                />
                <Button
                  label="Save as file"
                  icon={saveIcon}
                  onClick={() => saveFile('my-guide.md', copyMany(pickedEntries, project))}
                />
                <Button label="Clear" variant="ghost" onClick={() => setPicked([])} />
              </HStack>
            </LayoutFooter>
          )
        }
      />
    </AppShell>
  );
}

type ListProps = {
  picked: string[];
  onPick: (entry: Entry) => void;
  onCopy: (entry: Entry) => void;
};

function ShelfView({shelf, ...listProps}: {shelf: Shelf} & ListProps) {
  return (
    <VStack gap={2} as="section">
      <HStack gap={3} vAlign="center">
        <ShelfIcon id={shelf.id} size="lg" />
        <VStack gap={0.5}>
          <Heading level={2}>{shelf.name}</Heading>
          <Text color="secondary" as="p">
            {shelf.about}
          </Text>
        </VStack>
      </HStack>
      <EntryList entries={shelf.entries} {...listProps} />
    </VStack>
  );
}

function EntryList({
  entries,
  hasShelfName,
  picked,
  onPick,
  onCopy,
}: {entries: Entry[]; hasShelfName?: boolean} & ListProps) {
  return (
    <List hasDividers edge="outset">
      {entries.map(entry => (
        <ListItem
          key={idOf(entry)}
          href={linkTo(entry)}
          label={entry.title}
          description={
            <Text type="supporting" color="secondary">
              {hasShelfName ? `${shelfName(entry.shelf)}: ${entry.summary}` : entry.summary}
            </Text>
          }
          startContent={
            <CheckboxInput
              label={`Select ${entry.title}`}
              isLabelHidden
              value={picked.includes(idOf(entry))}
              onChange={() => onPick(entry)}
            />
          }
          endContent={
            <Button
              label={`Copy ${entry.title}`}
              size="sm"
              icon={<Icon icon="copy" size="sm" />}
              onClick={() => onCopy(entry)}>
              Copy
            </Button>
          }
        />
      ))}
    </List>
  );
}
