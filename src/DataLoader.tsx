import React, { useContext, useEffect } from 'react';
import { FluentProvider } from '@fluentui/react-components';
import { ThemeProvider } from '@fluentui/react';
import { NodeModel } from '@minoru/react-dnd-treeview';
import { lightTheme, lightFTheme, darkFTheme } from './theme.ts';
import { AppDataContext } from './context/AppDataContext.tsx';
import { AppDataType } from './types/AppDataTypes.ts';
import { NodeDataType } from './types/nodeTypes.ts';
import { ConfirmProvider } from './context/ConfirmContext.tsx';
import { defaultTreeData } from './data/defaultTree.ts';
import config from './config/config.ts';
import { MenuStoreDefault, MenuStoreType } from './types/menuTypes.ts';

const DataLoader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { saveTreeData, selectNode, theme, switchTheme } = useContext(AppDataContext) as AppDataType;

  useEffect(() => {
    try {
      const storedTreeData = localStorage.getItem(config.storage.tree);
      if (storedTreeData) {
        const parsedTreeData = JSON.parse(storedTreeData) as NodeModel<NodeDataType>[];
        const initialTree = Array.isArray(parsedTreeData) && parsedTreeData.length > 0
          ? parsedTreeData
          : defaultTreeData;
        saveTreeData(initialTree, false);
        selectNode(initialTree[0]?.id ?? null);
      } else {
        saveTreeData(defaultTreeData, false);
        selectNode(defaultTreeData[0]?.id ?? null);
      }
    } catch {
      saveTreeData(defaultTreeData, false);
      selectNode(defaultTreeData[0]?.id ?? null);
    }

    try {
      const storedMenu = localStorage.getItem(config.storage.menu);
      const menu = storedMenu ? (JSON.parse(storedMenu) as MenuStoreType) : MenuStoreDefault;
      switchTheme(menu.theme);
    } catch {
      switchTheme(MenuStoreDefault.theme);
    }
    // Initial hydration should only run once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ThemeProvider
      theme={theme === lightTheme ? lightFTheme : darkFTheme}
      style={{ height: '100%' }}
    >
      <FluentProvider theme={theme}>
        <ConfirmProvider>{children}</ConfirmProvider>
      </FluentProvider>
    </ThemeProvider>
  );
};

export default DataLoader;
