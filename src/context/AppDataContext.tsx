import React, { useEffect, useState } from 'react';
import { AppDataType } from '../types/AppDataTypes.ts';
import { NodeModel } from '@minoru/react-dnd-treeview';
import { NodeDataType } from '../types/nodeTypes.ts';
import { IBreadcrumbItem } from '@fluentui/react';
import config from '../config/config.ts';
import { Theme } from '@fluentui/react-components';
import { darkTheme, lightTheme } from '../theme.ts';

import { MenuStoreDefault, MenuStoreType } from '../types/menuTypes.ts';

export const AppDataContext = React.createContext<AppDataType | null>(null);

export const ViewZoomStep = 25;
export const MinViewZoom = 25;
export const MaxViewZoomVal = 500;

const AppDataContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<Theme>(darkTheme);
  const [treeData, setTreeData] = useState<NodeModel<NodeDataType>[]>([]);
  const [selectedNode, setSelectedNode] =
    useState<NodeModel<NodeDataType> | null>(null);
  const [nodeIdToSelect, setNodeIdToSelect] = useState<number | string | null>(
    null,
  );
  const [selectedNodeBread, setSelectedNodeBread] = useState<IBreadcrumbItem[]>(
    [],
  );
  const [viewZoom, setViewZoom] = useState<number>(100);
  const [fontFamily, setFontFamily] = useState<string>('Roboto');
  const [fontWeight, setFontWeight] = useState<number>(400);

  // Calculate the selected node breadcrumb
  useEffect(() => {
    if (!selectedNode) {
      setSelectedNodeBread([]);
      return;
    }

    try {
      let parentNode = treeData.find((v) => v.id === selectedNode.id);
      const bread: IBreadcrumbItem[] = [];
      let loopCount = 0;
      while (parentNode && loopCount < 500) {
        bread.unshift({
          text: parentNode.text,
          key: parentNode.id as string,
        });
        parentNode = treeData.find((v) => v.id === parentNode?.parent);
        loopCount++;
      }
      setSelectedNodeBread(bread);
    } catch (e) {
      setSelectedNodeBread([]);
    }
  }, [selectedNode, treeData]);

  // Select node with delay
  useEffect(() => {
    if (nodeIdToSelect === null) {
      setSelectedNode(null);
      return;
    }
    if (nodeIdToSelect === selectedNode?.id) {
      return;
    }
    const node = treeData.find((v) => v.id === nodeIdToSelect);
    setSelectedNode(node ?? null);
  }, [treeData, nodeIdToSelect, selectedNode]);

  /**
   * Save tree data
   *
   * @param newTreeData
   * @param saveData
   * @returns
   */
  const saveTreeData = (
    newTreeData: NodeModel<NodeDataType>[],
    saveData = true,
  ) => {
    if (JSON.stringify(newTreeData) === JSON.stringify(treeData)) {
      return;
    }
    setTreeData(newTreeData);
    if (!saveData) return;
    const originalIDs = treeData.map((v) => v.id);
    const newIDs = newTreeData.map((v) => v.id);
    const deletedNodes = originalIDs.filter((id) => !newIDs.includes(id));
    for (const id of deletedNodes) {
      localStorage.removeItem(`${config.dataStorePrefix}${id}`);
    }
    localStorage.setItem(config.storage.tree, JSON.stringify(newTreeData));
  };

  /**
   * Update tree data
   *
   * @param id
   * @param value
   */
  const updateTreeData = (id: number | string, value: object) => {
    const newTreeData = treeData.map((v) => {
      if (v.id === id)
        return {
          ...v,
          ...value,
        };
      return v;
    });
    saveTreeData(newTreeData);
  };

  /**
   * select Node
   *
   * @param id
   * @returns
   */
  const selectNode = (id: number | string | null) => {
    setNodeIdToSelect(id);
  };

  /**
   * Zoom In/Out view
   *
   * @param increase
   * @returns
   */
  const zoomInOutView = (increase: boolean) => {
    const zoomStep = Math.floor(viewZoom / ViewZoomStep);
    const newZoomVal = Math.max(
      Math.min(ViewZoomStep * (zoomStep + (increase ? 1 : -1)), MaxViewZoomVal),
      MinViewZoom,
    );

    if (viewZoom === newZoomVal) return;

    saveViewZoom(newZoomVal);
  };

  /**
   * Save view zoom value
   *
   * @param newVal
   */
  const saveViewZoom = (newVal: number) => {
    setViewZoom(newVal);
  };

  /**
   * Swith theme
   *
   * @param themeMode
   */
  const switchTheme = (themeMode: string) => {
    setTheme(themeMode !== 'dark' ? lightTheme : darkTheme);

    // Retrieve menu information from localStorage
    const storedMenuInfo = localStorage.getItem(config.storage.menu);
    const menuInfo: MenuStoreType = storedMenuInfo ? JSON.parse(storedMenuInfo) : MenuStoreDefault;

    // Update the theme in menuInfo
    menuInfo.theme = themeMode === 'light' ? 'light' : 'dark';

    // Save updated menuInfo back to localStorage
    localStorage.setItem(config.storage.menu, JSON.stringify(menuInfo));
  };

  /**
   * saveFontFamily
   */
  const saveFontFamily = (newVal: string) => {
    setFontFamily(newVal);
  };

  /**
   * Save font weight
   * @param weight
   */
  const saveFontWeight = (weight: 'light' | 'normal' | 'bold') => {
    setFontWeight(weight === 'light' ? 100 : weight === 'normal' ? 400 : 700);
  };

  return (
    <AppDataContext.Provider
      value={{
        theme,
        switchTheme,
        treeData,
        saveTreeData,
        updateTreeData,
        selectedNode,
        selectedNodeBread,
        selectNode,
        viewZoom,
        saveViewZoom,
        zoomInOutView,
        fontFamily,
        saveFontFamily,
        fontWeight,
        saveFontWeight,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export default AppDataContextProvider;
