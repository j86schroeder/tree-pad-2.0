import { makeStyles, shorthands } from '@fluentui/react-components';

export const useStyles = makeStyles({
  wrapper: {
    display: 'flex',
  },
  sliderRoot: {
    width: '6rem',
  },
  sliderValue: {
    display: 'flex',
    alignItems: 'center',
    width: '2.2rem',
    ...shorthands.margin(0, 0, 0, '0.5rem'),
  },
});
