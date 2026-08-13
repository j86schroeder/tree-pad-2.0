export type NodeDataType = {
  open?: boolean;
  edit?: boolean;
};

export const NodeIndentSize = 1.5; // Rem size (16px = 1rem)

export type NodeAddType = {
  isChild: boolean;
  atTop: boolean;
};

export const TREE_ROOT_ID = 0;
