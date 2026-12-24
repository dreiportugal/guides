import {Link} from '@astryxdesign/core/Link';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {
  AtomIcon,
  BookIcon,
  ChatTeardropTextIcon,
  DatabaseIcon,
  FileTsIcon,
  FlaskIcon,
  GitBranchIcon,
  HardDrivesIcon,
  ListChecksIcon,
  PaletteIcon,
  RobotIcon,
  ShieldCheckIcon,
  StudentIcon,
  TreeStructureIcon,
  WrenchIcon,
  type Icon,
} from '@phosphor-icons/react';
import type {CSSProperties, ReactNode, Ref} from 'react';

import type {Shelf} from './content';

/** Colors are `--shelf-<id>` and `--shelf-<id>-ink` in src/themes/library/libraryTheme.ts. */
const ICONS: Record<string, Icon> = {
  prompts: ChatTeardropTextIcon,
  'learning-style': StudentIcon,
  subagents: RobotIcon,
  checklists: ListChecksIcon,
  design: PaletteIcon,
  security: ShieldCheckIcon,
  react: AtomIcon,
  typescript: FileTsIcon,
  nodejs: HardDrivesIcon,
  postgresql: DatabaseIcon,
  'software-engineering': WrenchIcon,
  'system-design': TreeStructureIcon,
  testing: FlaskIcon,
  'git-and-deployment': GitBranchIcon,
};

/** A shelf you add yourself gets the plain book icon and the default color. */
function clothOf(id: string, extra?: Record<string, number>): CSSProperties {
  return {
    '--cloth': `var(--shelf-${id}, var(--color-accent))`,
    '--ink': `var(--shelf-${id}-ink, var(--color-on-accent))`,
    ...extra,
  } as CSSProperties;
}

function ShelfGlyph({id, size}: {id: string; size: number}) {
  const Glyph = ICONS[id] ?? BookIcon;
  return <Glyph size={size} weight="duotone" aria-hidden />;
}

/** The shelf's icon on a small piece of its cover. */
export function ShelfIcon({id, size = 'sm'}: {id: string; size?: 'sm' | 'lg'}) {
  return (
    <HStack className={`shelf-icon shelf-icon-${size}`} style={clothOf(id)} hAlign="center" vAlign="center">
      <ShelfGlyph id={id} size={size === 'lg' ? 24 : 18} />
    </HStack>
  );
}

/** Every shelf as a book you can pull out. */
export function Bookshelf({shelves}: {shelves: Shelf[]}) {
  return (
    <HStack as="nav" aria-label="Shelves" className="bookshelf" vAlign="end">
      {shelves.map((shelf, i) => (
        <Link
          key={shelf.id}
          href={`#/${shelf.id}`}
          color="inherit"
          className="spine"
          style={clothOf(shelf.id, {'--i': i, '--tall': (i * 5) % 4})}>
          <Text color="inherit" className="spine-title">
            {shelf.name}
          </Text>
          <ShelfGlyph id={shelf.id} size={26} />
        </Link>
      ))}
    </HStack>
  );
}

/** The front cover at the top of a shelf or an entry. */
export function Cover({
  shelf,
  title,
  about,
  isEntry,
  headingRef,
  children,
}: {
  shelf: Shelf;
  title: string;
  about: string;
  isEntry?: boolean;
  headingRef: Ref<HTMLHeadingElement>;
  children?: ReactNode;
}) {
  return (
    <VStack gap={4}>
      <HStack className="cover" style={clothOf(shelf.id)} gap={5} vAlign="center" hAlign="between">
        <VStack gap={2}>
          {isEntry && (
            <Link href={`#/${shelf.id}`} color="inherit" hasUnderline>
              {shelf.name}
            </Link>
          )}
          <Heading level={1} ref={headingRef} color="inherit" textWrap="balance">
            {title}
          </Heading>
          <Text color="inherit" as="p">
            {about}
          </Text>
        </VStack>
        <HStack className="cover-icon">
          <ShelfGlyph id={shelf.id} size={88} />
        </HStack>
      </HStack>
      {children}
    </VStack>
  );
}
