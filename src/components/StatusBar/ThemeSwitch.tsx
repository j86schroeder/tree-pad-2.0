import { useContext } from 'react';
import { AppDataContext } from '../../context/AppDataContext.tsx';
import { AppDataType } from '../../types/AppDataTypes.ts';

import { IconButton } from '@fluentui/react';
import { lightTheme } from '../../theme.ts';

function ThemeSwitch() {
  const { theme, switchTheme } = useContext(AppDataContext) as AppDataType;

  const toggleTheme = () => {
    switchTheme(theme === lightTheme ? 'dark' : 'light');
  };

  return (
    <div>
      <IconButton
        iconProps={{ iconName: 'Light' }}
        title="Toggle light/dark mode"
        ariaLabel="Toggle light/dark mode"
        onClick={() => toggleTheme()}
      />
    </div>
  );
}

export default ThemeSwitch;
