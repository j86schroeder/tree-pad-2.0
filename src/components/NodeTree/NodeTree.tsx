import React, { useContext, useEffect, useState } from 'react';
import { Tree, getBackendOptions, MultiBackend, NodeModel, getDescendants } from '@minoru/react-dnd-treeview';
import { DndProvider } from 'react-dnd';
import { useNodeTreeStyles } from './NodeTree.styles.ts';
import { NodeItem } from './NodeItem.tsx';
import { NodeAddType, NodeDataType, TREE_ROOT_ID } from '../../types/nodeTypes.ts';
import { NodePlaceholder } from './NodePlaceholder.tsx';
import { NodeTreeSpaceContext } from './NodeTreeSpaceContext.tsx';
import { AppDataContext } from '../../context/AppDataContext.tsx';
import { AppDataType } from '../../types/AppDataTypes.ts';
import { useConfirm } from '../../context/ConfirmContext.tsx';

type NodeTreeProps = {
  onSelectTopic: (topic: string) => void;
};

const createNodeId = () =>
  globalThis.crypto?.randomUUID?.() ??
  `node-${Date.now()}-${Math.random().toString(16).slice(2)}`;

function NodeTree({ onSelectTopic }: NodeTreeProps) {
  const classes = useNodeTreeStyles();

  const { treeData, saveTreeData, selectedNode, selectNode } = useContext(
    AppDataContext,
  ) as AppDataType;

  const { showConfirm } = useConfirm();

  const [openIDs, setOpenIDs] = useState<(string | number)[]>(
    treeData.filter((v) => v.data?.open).map((v) => v.id),
  );

  useEffect(() => {
    const newOpenIDs = treeData.filter((v) => v.data?.open).map((v) => v.id);
    if (JSON.stringify(newOpenIDs) !== JSON.stringify(openIDs)) {
      setOpenIDs(newOpenIDs);
    }
  }, [treeData]);

  const handleDrop = (newTree: any) => {
    saveTreeData(newTree);
  };

  const onSelect = (nodeId: NodeModel['id'] | null) => {
    const node = treeData.find((n) => n.id === nodeId);
    if (node) {
      onSelectTopic(node.text); // Call onSelectTopic with the node text
    }
    selectNode(nodeId);
  };

  const onAddItem = (
    baseNodeId: NodeModel['id'] | null,
    action: NodeAddType,
  ) => {
    const baseNode = treeData.find((n) => n.id === baseNodeId);
    let parent: string | number = TREE_ROOT_ID;
    const newItemBase = {
      id: createNodeId(),
      droppable: true,
      text: '',
      data: {
        open: true,
        edit: true,
      },
    };

    let newTreeData: NodeModel<NodeDataType>[];
    if (baseNode) {
      parent = action.isChild ? baseNode.id : baseNode.parent;
      const baseNodeIndex = treeData.findIndex((v) => v.id === baseNode.id);
      if (baseNodeIndex === -1) {
        return;
      }
      const nextNodeIndex = treeData.findIndex(
        (v, index) =>
          index > baseNodeIndex &&
          v.parent !== baseNode.id &&
          v.id !== baseNode.id,
      );
      let insertIndex = 0;
      if (action.isChild) {
        if (action.atTop) {
          insertIndex = baseNodeIndex + 1;
        } else {
          insertIndex = nextNodeIndex !== -1 ? nextNodeIndex : treeData.length;
        }
      } else {
        insertIndex = baseNodeIndex + (action.atTop ? 0 : 1);
      }
      newTreeData = [...treeData];
      newTreeData.splice(insertIndex, 0, {
        ...newItemBase,
        parent: action.isChild ? baseNode.id : baseNode.parent,
      });
    } else {
      newTreeData = [...treeData];
      newTreeData.splice(action.atTop ? 0 : newTreeData.length, 0, {
        ...newItemBase,
        parent: TREE_ROOT_ID,
      });
    }
    saveTreeData(newTreeData);
    setOpenIDs(newTreeData.filter((v) => v.data?.open).map((v) => v.id));
    selectNode(newItemBase.id);
  };

  const onDeleteItem = async (id: NodeModel['id']) => {
    showConfirm({
      title: 'Are you sure to delete this node?',
      buttons: {
        ok: 'Okay',
        cancel: 'Cancel',
      },
      callback: (confirm: boolean) => {
        if (!confirm) {
          return;
        }

        const deleteIds = [
          id,
          ...getDescendants(treeData, id).map((node) => node.id),
        ];
        const newTree = treeData.filter((node) => !deleteIds.includes(node.id));

        saveTreeData(newTree);
        if (id === selectedNode?.id) {
          onSelect(null);
        }
      },
    });
  };

  const onCopyItem = (id: NodeModel['id']) => {
    const newNodeId = createNodeId();
    const targetNode = treeData.find((n) => n.id === id);
    if (!targetNode) {
      return;
    }

    saveTreeData([
      ...treeData,
      {
        ...targetNode,
        id: newNodeId,
      },
    ]);
  };

  return (
    <div className={classes.wrapper}>
      <DndProvider backend={MultiBackend} options={getBackendOptions()}>
        <div className={classes.wrapperTree}>
          {treeData.length > 0 && (
            <>
              <NodeTreeSpaceContext
                height="1rem"
                minHeight="1rem"
                onAddItem={onAddItem}
              />
              <Tree
                tree={treeData}
                rootId={TREE_ROOT_ID}
                onDrop={handleDrop}
                render={(
                  node: NodeModel<NodeDataType>,
                  { isDropTarget, depth, isOpen, onToggle },
                ) => (
                  <NodeItem
                    node={node}
                    depth={depth}
                    isOpen={isOpen}
                    isDropTarget={isDropTarget}
                    onToggle={onToggle}
                    onCopy={onCopyItem}
                    onDelete={onDeleteItem}
                    onSelect={onSelect}
                    onAddItem={onAddItem}
                  />
                )}
                classes={{
                  root: classes.treeWrapper,
                  draggingSource: classes.draggingSource,
                  dropTarget: classes.dropTarget,
                  placeholder: classes.placeholderContainer,
                }}
                sort={false}
                insertDroppableFirst={false}
                canDrop={(tree, { dragSource, dropTargetId, dropTarget }) => {
                  if (dragSource?.parent === dropTargetId) {
                    return true;
                  }
                }}
                dropTargetOffset={5}
                placeholderRender={(node, { depth }) => (
                  <NodePlaceholder node={node} depth={depth} />
                )}
                initialOpen={openIDs}
              />
            </>
          )}
          <NodeTreeSpaceContext
            height="auto"
            minHeight="2rem"
            onAddItem={onAddItem}
            style={{ flexGrow: 1000 }}
          />
        </div>
      </DndProvider>
    </div>
  );
}

export default NodeTree;
