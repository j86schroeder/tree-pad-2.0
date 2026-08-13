// src/components/Map/Map.tsx
import React, { useState } from 'react';
import { ContextualMenu, IContextualMenuItem } from '@fluentui/react';
import { useMapStyles } from './Map.styles.ts';

type MapProps = {
  topic: { text: string, x: number, y: number };
  nodes: { text: string, x: number, y: number }[];
  onUpdateTopicPosition: (x: number, y: number) => void;
  onUpdateNodePosition: (index: number, x: number, y: number) => void;
  onDeleteNode: (index: number) => void; // New prop to handle node deletion
};

const Map: React.FC<MapProps> = ({ topic, nodes, onUpdateTopicPosition, onUpdateNodePosition, onDeleteNode }) => {
  const classes = useMapStyles();
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [dragStart, setDragStart] = useState<{ x: number, y: number } | null>(null);
  const [isDraggingTopic, setIsDraggingTopic] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ visible: boolean, x: number, y: number, index: number | null }>({
    visible: false,
    x: 0,
    y: 0,
    index: null,
  });

  const handleDragStart = (index: number | 'topic', event: React.MouseEvent) => {
    if (index === 'topic') {
      setIsDraggingTopic(true);
    } else {
      setDraggingIndex(index);
    }
    setDragStart({ x: event.clientX, y: event.clientY });
  };

  const handleDragEnd = () => {
    setDraggingIndex(null);
    setIsDraggingTopic(false);
    setDragStart(null);
  };

  const handleDrag = (event: React.MouseEvent) => {
    if (dragStart !== null) {
      const dx = event.clientX - dragStart.x;
      const dy = event.clientY - dragStart.y;

      if (isDraggingTopic) {
        onUpdateTopicPosition(topic.x + dx, topic.y + dy);
      } else if (draggingIndex !== null) {
        const node = nodes[draggingIndex];
        onUpdateNodePosition(draggingIndex, node.x + dx, node.y + dy);
      }

      setDragStart({ x: event.clientX, y: event.clientY });
    }
  };

  const handleContextMenu = (event: React.MouseEvent, index: number) => {
    event.preventDefault();
    setContextMenu({ visible: true, x: event.clientX, y: event.clientY, index });
  };

  const handleContextMenuDismiss = () => {
    setContextMenu({ visible: false, x: 0, y: 0, index: null });
  };

  const handleDeleteNode = () => {
    if (contextMenu.index !== null) {
      onDeleteNode(contextMenu.index);
      handleContextMenuDismiss();
    }
  };

  const menuItems: IContextualMenuItem[] = [
    {
      key: 'deleteNode',
      text: 'Delete Node',
      onClick: handleDeleteNode,
    },
  ];

  return (
    <div
      className={classes.container}
      onMouseMove={handleDrag}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
    >
      {topic && (
        <div
          className={classes.topic}
          style={{ left: topic.x, top: topic.y }}
          onMouseDown={(event) => handleDragStart('topic', event)}
        >
          <h2>{topic.text}</h2>
        </div>
      )}
      {nodes.map((node, index) => (
        <div
          key={index}
          className={classes.topic}
          style={{ left: node.x, top: node.y }}
          onMouseDown={(event) => handleDragStart(index, event)}
          onContextMenu={(event) => handleContextMenu(event, index)}
        >
          <h2>{node.text}</h2>
        </div>
      ))}
      <ContextualMenu
        items={menuItems}
        hidden={!contextMenu.visible}
        target={{ x: contextMenu.x, y: contextMenu.y }}
        onDismiss={handleContextMenuDismiss}
      />
    </div>
  );
};

export default Map;