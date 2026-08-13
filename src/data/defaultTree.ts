import { NodeModel } from '@minoru/react-dnd-treeview';
import { NodeDataType, TREE_ROOT_ID } from '../types/nodeTypes.ts';

export const defaultTreeData: NodeModel<NodeDataType>[] = [
  {
    id: 'tree-pad-2.0-root',
    parent: TREE_ROOT_ID,
    droppable: true,
    text: 'Tree Pad 2.0',
    data: { open: true },
  },
];
