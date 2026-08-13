import { makeStyles, shorthands, tokens } from '@fluentui/react-components';

export const useStyles = makeStyles({
  wrapper: {
    display: 'flex',
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
    ...shorthands.gap('1rem'),
  },
  rightWrapper: {
    display: 'flex',
    ...shorthands.gap('1rem'),
  },
});
