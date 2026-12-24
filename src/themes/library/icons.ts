import {
  CaretDownIcon,
  CheckIcon,
  ChecksIcon,
  CopyIcon,
  ListIcon,
  MagnifyingGlassIcon,
  XIcon,
  type Icon,
} from '@phosphor-icons/react';
import {createElement} from 'react';

const bold = (icon: Icon) => createElement(icon, {size: '1em', weight: 'bold', 'aria-hidden': true});

/** Replaces Astryx's built-in icons, so every icon comes from one family. */
export const libraryIcons = {
  check: bold(CheckIcon),
  checkDouble: bold(ChecksIcon),
  chevronDown: bold(CaretDownIcon),
  close: bold(XIcon),
  copy: bold(CopyIcon),
  menu: bold(ListIcon),
  search: bold(MagnifyingGlassIcon),
};
