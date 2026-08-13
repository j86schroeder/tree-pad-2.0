import React from 'react';
import { NodeModel } from '@minoru/react-dnd-treeview';
import { makeStyles, tokens } from '@fluentui/react-components';
import { NodeIndentSize } from '../../types/nodeTypes.ts';

export const useStyles = makeStyles({
  root: {
    backgroundColor: tokens.colorBrandBackground,
    height: '0.2rem',
    position: 'absolute',
    right: '0',
    transform: 'translateY(-50%)',
    top: '0',
  },
});
type Props = {
  node: NodeModel;
  depth: number;
};

export const NodePlaceholder: React.FC<Props> = (props) => {
  const classes = useStyles();
  const left = props.depth * NodeIndentSize;
  return <div className={classes.root} style={{ left }}></div>;
};
