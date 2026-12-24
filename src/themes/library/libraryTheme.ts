import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

import {libraryIcons} from './icons';

/** Light mode only. */
export const colorModes = ['light'];

export const libraryTheme = defineTheme({
  name: 'library',
  extends: neutralTheme,
  icons: libraryIcons,
  typography: {
    scale: {base: 16, ratio: 1.22},
    body: {family: 'Atkinson Hyperlegible Next', fallbacks: 'Verdana, sans-serif'},
    heading: {family: 'Besley', fallbacks: 'Rockwell, Georgia, serif', weight: '700'},
    code: {family: 'Atkinson Hyperlegible Mono', fallbacks: 'Consolas, monospace'},
  },
  tokens: {
    '--color-accent': '#1f5f4a',
    '--color-on-accent': '#ffffff',
    '--color-accent-muted': '#d9e8e0',
    '--color-text-primary': '#14261f',
    '--color-text-secondary': '#4b5f57',
    '--color-text-accent': '#1f5f4a',
    '--color-icon-primary': '#14261f',
    '--color-icon-secondary': '#4b5f57',
    '--color-background-body': '#e6eeea',
    '--color-background-surface': '#ffffff',
    '--color-background-muted': '#e6eeea',
    '--color-border': '#d3ded8',
  },
  // Each shelf has a cover color and a text color that is readable on it.
  localTokens: {
    '--shelf-plank': '#c79a62',
    '--shelf-prompts': '#1f5f4a',
    '--shelf-prompts-ink': '#ffffff',
    '--shelf-learning-style': '#b93a55',
    '--shelf-learning-style-ink': '#ffffff',
    '--shelf-subagents': '#4b408f',
    '--shelf-subagents-ink': '#ffffff',
    '--shelf-checklists': '#f3c33c',
    '--shelf-checklists-ink': '#14261f',
    '--shelf-design': '#93306f',
    '--shelf-design-ink': '#ffffff',
    '--shelf-security': '#1d2f4f',
    '--shelf-security-ink': '#ffffff',
    '--shelf-react': '#0b6f8c',
    '--shelf-react-ink': '#ffffff',
    '--shelf-typescript': '#2a5db0',
    '--shelf-typescript-ink': '#ffffff',
    '--shelf-nodejs': '#47752a',
    '--shelf-nodejs-ink': '#ffffff',
    '--shelf-postgresql': '#3a566f',
    '--shelf-postgresql-ink': '#ffffff',
    '--shelf-software-engineering': '#7c4a26',
    '--shelf-software-engineering-ink': '#ffffff',
    '--shelf-system-design': '#f29a6b',
    '--shelf-system-design-ink': '#14261f',
    '--shelf-testing': '#8ccdb8',
    '--shelf-testing-ink': '#14261f',
    '--shelf-git-and-deployment': '#a83a22',
    '--shelf-git-and-deployment-ink': '#ffffff',
  },
});
