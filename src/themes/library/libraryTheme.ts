import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// [light, dark]
export const libraryTheme = defineTheme({
  name: 'library',
  extends: neutralTheme,
  tokens: {
    '--color-accent': ['#0b5cad', '#8cc2f7'],
    '--color-on-accent': ['#ffffff', '#0b1c2b'],
  },
});
