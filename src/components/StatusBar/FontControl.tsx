import { useContext } from 'react';
import { AppDataContext } from '../../context/AppDataContext.tsx';
import { AppDataType } from '../../types/AppDataTypes.ts';

import { Dropdown, IDropdownOption, IconButton } from '@fluentui/react';
import { makeStyles, shorthands } from '@fluentui/react-components';

export const useStyles = makeStyles({
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    ...shorthands.gap('1rem'),
  },
  dropdown: { width: '8rem' },
  fontWeight: { color: 'gray' },
});

const fontOptions: IDropdownOption[] = [
  { key: 'Roboto', text: 'Roboto' },
  { key: 'Lato', text: 'Lato' },
  { key: 'Montserrat', text: 'Montserrat' },
  { key: 'Open Sans', text: 'Open Sans' },
  { key: 'Oswald', text: 'Oswald' },
  { key: 'Raleway', text: 'Raleway' },
  { key: 'PT Sans', text: 'PT Sans' },
  { key: 'Merriweather', text: 'Merriweather' },
  { key: 'Noto Sans', text: 'Noto Sans' },
];

function FontControl() {
  const classes = useStyles();

  const { fontFamily, saveFontFamily, fontWeight, saveFontWeight } = useContext(
    AppDataContext,
  ) as AppDataType;

  const options = fontOptions.map((f) => ({
    ...f,
    selected: (f?.key as string) === fontFamily,
  }));

  return (
    <div className={classes.wrapper}>
      <Dropdown
        onChange={(event, option) =>
          saveFontFamily((option?.key as string) || '')
        }
        placeholder="Select a font"
        options={options}
        styles={{
          dropdown: classes.dropdown,
        }}
      />
      <div>
        <IconButton
          iconProps={{ iconName: 'LightWeight' }}
          title="Light font weight"
          ariaLabel="Light font weight"
          onClick={() => {
            saveFontWeight('light');
          }}
          styles={{
            icon: fontWeight < 400 ? null : classes.fontWeight,
          }}
        />
        <IconButton
          iconProps={{ iconName: 'NormalWeight' }}
          title="Normal font weight"
          ariaLabel="Normal font weight"
          onClick={() => {
            saveFontWeight('normal');
          }}
          styles={{
            icon: fontWeight === 400 ? null : classes.fontWeight,
          }}
        />
        <IconButton
          iconProps={{ iconName: 'Bold' }}
          title="Bold font weight"
          ariaLabel="Bold font weight"
          onClick={() => {
            saveFontWeight('bold');
          }}
          styles={{
            icon: fontWeight > 400 ? null : classes.fontWeight,
          }}
        />
      </div>
    </div>
  );
}

export default FontControl;
