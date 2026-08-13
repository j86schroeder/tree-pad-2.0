import React, { useContext, useEffect, useState } from 'react';
import { NodeModel } from '@minoru/react-dnd-treeview';
import { Icon } from '@fluentui/react/lib/Icon';

import { useNodeTreeStyles } from './NodeTree.styles.ts';
import { tokens } from '@fluentui/react-components';
import {
  NodeAddType,
  NodeDataType,
  NodeIndentSize,
} from '../../types/nodeTypes.ts';
import MenuContext, { MenucontextActionType } from '../MenuContext/MenuContext.tsx';
import {
  IContextualMenuItem,
  TextField,
  RefObject,
  ITextField,
} from '@fluentui/react';
import { getNodeItemContextMenu } from './NodeItemContextMenu.ts';
import { AppDataType } from '../../types/AppDataTypes.ts';
import { AppDataContext } from '../../context/AppDataContext.tsx';

const newItemTitleProps = '(New node)';

type Props = {
  node: NodeModel<NodeDataType>;
  depth: number;
  isOpen: boolean;
  isDropTarget: boolean;
  onAddItem?: (id: NodeModel['id'] | null, action: NodeAddType) => void;
  onSelect?: (id: NodeModel['id'] | null) => void;
  onDelete?: (id: NodeModel['id']) => void;
  onCopy?: (id: NodeModel['id']) => void;
  onToggle: (id: NodeModel['id']) => void;
};

export const NodeItem: React.FC<Props> = (props) => {
  const { treeData, selectedNode, updateTreeData } = useContext(
    AppDataContext,
  ) as AppDataType;

  const classes = useNodeTreeStyles();
  const {
    node,
    depth,
    isOpen,
    isDropTarget,
    onAddItem,
    onSelect,
    onCopy,
    onDelete,
    onToggle,
  } = props;

  const [title, setTitle] = useState<string>(node.text);
  const textField = React.useRef<ITextField>(null);

  useEffect(() => {
    if (node.data?.open !== isOpen) {
      onToggle(node.id);
    }
  }, []);

  useEffect(() => {
    if (selectedNode?.id === node.id) {
      textField?.current?.focus();
    }
  }, [selectedNode, node]);

  const handleToggle = (currentStatus: boolean) => {
    updateTreeData(node.id, {
      ...node,
      data: { ...(node.data || {}), open: !currentStatus },
    });
    onToggle(node.id);
  };

  const onItemSelected = (selected: boolean) => {
    onSelect && onSelect(selected ? node.id : null);
  };

  const onContextEvent = (type: MenucontextActionType, data?: NodeAddType) => {
    if (type === MenucontextActionType.New) {
      const addOption = data || { isChild: true, atTop: false };
      onAddItem && onAddItem(node.id, addOption);
      if (addOption.isChild) {
        handleToggle(false);
      }
    }
    if (type === MenucontextActionType.Copy) {
      onCopy && onCopy(node.id);
    }
    if (type === MenucontextActionType.Delete) {
      onDelete && onDelete(node.id);
    }
    if (type === MenucontextActionType.Rename) {
      updateTreeData(node.id, {
        ...node,
        data: { ...(node.data || {}), edit: true },
      });
    }
  };

  const onChangeTitle = (val?: string) => {
    setTitle(val || '');
  };

  const submitTitle = () => {
    if (title === '') {
      setTitle(newItemTitleProps);
    }
    updateTreeData(node.id, {
      ...node,
      text: title || newItemTitleProps,
      data: { ...(node.data || {}), edit: false },
    });
  };

  const hasChild =
    treeData.find((item) => item.parent === node.id) !== undefined;

  const menuItems: IContextualMenuItem[] = getNodeItemContextMenu(
    onContextEvent,
    hasChild,
  );

  const indent = depth * NodeIndentSize;

  return (
    <MenuContext
      menuItems={menuItems}
      onTriggered={(opened) => opened && onItemSelected(true)}
    >
      <div
        className={`
            ${classes.treeNode}
            ${selectedNode?.id === node.id ? classes.selectedItem : ''}
            ${isDropTarget ? classes.dropTarget : ''}
        `}
        style={{ paddingInlineStart: `${indent}rem` }}
        onClick={() => onItemSelected(true)}
      >
        <div className={`${classes.treeNodeExpand} ${isOpen ? 'isOpen' : ''}`}>
          <div onClick={() => handleToggle(isOpen)}>
            <Icon iconName="TriangleSolidRight12" style={{ fontSize: 10 }} />
          </div>
        </div>
        <div className={classes.treeNodeIconWrapper}>
          <Icon
            className={classes.treeNodeIcon}
            iconName="FabricFolderFill"
            style={{ color: tokens.colorPaletteYellowBorder2 }}
          />
        </div>
        <div className={classes.labelGridItem}>
          {!node.data?.edit && <span>{node.text || newItemTitleProps}</span>}
          {node.data?.edit && (
            <TextField
              componentRef={textField}
              value={title}
              placeholder={newItemTitleProps}
              onChange={(e, val) => onChangeTitle(val)}
              onKeyDown={(e) => {
                if (['Enter', 'NumpadEnter'].includes(e.code)) submitTitle();
              }}
              onBlur={() => submitTitle()}
              autoFocus={selectedNode?.id === node.id}
            />
          )}
        </div>
      </div>
    </MenuContext>
  );
};
