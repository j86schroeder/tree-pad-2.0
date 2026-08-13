import React, { useState, useEffect } from 'react';
import { ContextualMenu, IContextualMenuItem } from '@fluentui/react';

export enum MenucontextActionType {
  New,
  Rename,
  Delete,
  Copy,
  AddToMap,
}

type Props = {
  menuItems: IContextualMenuItem[];
  showAddToMap?: boolean;
  children?: any;
  onTriggered?: (selected: boolean) => void;
  onAddToMap?: (text: string) => void;
};

export const MenuContext: React.FC<Props> = ({
  menuItems,
  showAddToMap = false,
  children,
  onTriggered,
  onAddToMap,
}) => {
  const [clicked, setClicked] = useState(false);
  const [points, setPoints] = useState({ x: 0, y: 0 });
  const [highlightedText, setHighlightedText] = useState('');

  useEffect(() => {
    onTriggered && onTriggered(clicked);
  }, [clicked]);

  const onHideContextualMenu = React.useCallback(() => setClicked(false), []);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const selectedText = window.getSelection()?.toString() || '';
setHighlightedText(selectedText);
    setClicked(true);
    setPoints({ x: e.pageX, y: e.pageY });
  };

  const handleAddToMap = () => {
    if (onAddToMap && highlightedText) {
onAddToMap(highlightedText);
    } else {
}
    onHideContextualMenu();
  };

  const items = [
    ...menuItems,
    ...(showAddToMap ? [{
      key: 'addToMap',
      text: 'Add to Map',
      onClick: handleAddToMap,
    }] : []),
  ];

  return (
    <div
      onContextMenu={handleContextMenu}
      style={{ width: '100%', height: '100%' }}
    >
      {children}
      <ContextualMenu
        items={items}
        hidden={!clicked}
        target={{ x: points.x, y: points.y }}
        onDismiss={onHideContextualMenu}
      />
    </div>
  );
};

export default MenuContext;
