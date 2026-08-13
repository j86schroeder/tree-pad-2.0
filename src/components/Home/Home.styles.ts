import { makeStyles, shorthands, tokens } from '@fluentui/react-components';

export const useHomeStyles = makeStyles({
  wrapper: {
    height: '100%',
    ...shorthands.overflow('hidden'),
    ...shorthands.borderTop('1px', 'solid', tokens.colorNeutralBackground6),
  },
  layoutCSS: {
    height: '100%',
    overflow: 'auto',
  },
  layoutSection: {
    height: 'calc(100% - 2.5rem)',
    display: 'flex',
  },
  layoutStatusBar: {
    minHeight: '2.5rem',
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '1rem',
    paddingRight: '1rem',
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.borderTop('1px', 'solid', tokens.colorNeutralBackground6),
  },
  split: {
    width: '100%',
    height: '100%',
    backgroundColor: tokens.colorNeutralBackground6,
  },
});
