import { makeStyles, shorthands, tokens } from '@fluentui/react-components';

export const useArticleStyles = makeStyles({
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  toolbarWrapper: {
    flexGrow: 0,
    minHeight: '2rem',
    ...shorthands.borderBottom('2px', 'solid', tokens.colorNeutralBackground3),
  },
  mainWrapper: {
    flexGrow: 10,
    overflowY: 'hidden',
    overflowX: 'hidden',
  },
  fullHeight: {
    height: '100% !important',
  },
  fieldGroup: {
    backgroundColor: 'inherit',
  },
  field: {
    color: 'inherit',
    lineHeight: '1.2',
  },
});
