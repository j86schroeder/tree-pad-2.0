import React, { useContext } from 'react';
import { NodeAddType } from '../../types/nodeTypes.ts';
import MenuContext, { MenucontextActionType } from '../MenuContext/MenuContext.tsx';
import { IContextualMenuItem } from '@fluentui/react';
import { getNodeTreeContextMenu } from './NodeItemContextMenu.ts';
import { NodeModel } from '@minoru/react-dnd-treeview';
import { AppDataType } from '../../types/AppDataTypes.ts';
import { AppDataContext } from '../../context/AppDataContext.tsx';

type Props = {
  height?: string;
  minHeight?: string;
  style?: React.CSSProperties;
  onAddItem?: (id: NodeModel['id'] | null, action: NodeAddType) => void;
};

export const NodeTreeSpaceContext: React.FC<Props> = (props) => {
  const { height, minHeight, style, onAddItem } = props;

  const { treeData } = useContext(AppDataContext) as AppDataType;

  const onContextEvent = (type: MenucontextActionType, data?: NodeAddType) => {
    if (type === MenucontextActionType.New) {
      onAddItem && onAddItem(null, data || { isChild: true, atTop: false });
    }
  };

  const menuItems: IContextualMenuItem[] = getNodeTreeContextMenu(
    onContextEvent,
    treeData.length > 0,
  );

  return (
    <div
      data-area="tree-empty-space"
      style={{
        height: height || '1rem',
        minHeight: minHeight || 'inherit',
        ...(style || {}),
      }}
    >
      <MenuContext menuItems={menuItems}></MenuContext>
    </div>
  );
};
