import { NodeModel } from '@minoru/react-dnd-treeview';
import { NodeDataType } from './nodeTypes';
import { Dispatch, SetStateAction } from 'react';
import { IBreadcrumbItem } from '@fluentui/react';
import { Theme } from '@fluentui/react-components';

export type AppDataType = {
  theme: Theme;
  switchTheme: (themeMode: string) => void;
  treeData: NodeModel<NodeDataType>[];
  saveTreeData: (
    treeData: NodeModel<NodeDataType>[],
    saveData?: boolean,
  ) => void;
  updateTreeData: (id: number | string, value: object) => void;
  selectedNode: NodeModel<NodeDataType> | null;
  selectNode: (id: number | string | null) => void;
  selectedNodeBread: IBreadcrumbItem[];
  viewZoom: number;
  saveViewZoom: (value: number) => void;
  zoomInOutView: (increase: boolean) => void;
  fontFamily: string;
  saveFontFamily: (value: string) => void;
  fontWeight: number;
  saveFontWeight: (weight: 'light' | 'normal' | 'bold') => void;
};
