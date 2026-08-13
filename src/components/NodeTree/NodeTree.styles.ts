import { makeStyles, shorthands, tokens } from '@fluentui/react-components';

export const useNodeTreeStyles = makeStyles({
  wrapper: {
    height: '100%',
  },
  wrapperTree: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    ...shorthands.padding('0', '0'),
    ...shorthands.overflow('auto'),
    '& li[role="listitem"] ul': {
      ...shorthands.padding(0),
    },
  },
  treeWrapper: {
    display: 'block',
    flexGrow: '1',
    minHeight: 'calc(100% - 1rem)',
    ...shorthands.margin(0),
    ...shorthands.padding(0, 0, '0.5rem', 0),
    '& li': {
      listStyleType: 'none',
    },
  },
  draggingSource: {
    opacity: 0.3,
  },
  placeholderContainer: {
    position: 'relative',
  },
  selectedItem: {
    backgroundColor: 'rgba(0, 120, 212, 0.20)',
  },
  dropTarget: {
    backgroundColor: 'rgba(0, 120, 212, 0.08)',
  },
  treeNode: {
    alignItems: 'center',
    display: 'grid',
    gridTemplateColumns: 'auto auto 1fr auto',
    height: '2rem',
    ...shorthands.margin(0, 0, 0, 0),
  },
  treeNodeExpand: {
    alignItems: 'center',
    display: 'flex',
    width: '1.75rem',
    cursor: 'pointer',
    justifyContent: 'center',
    transform: 'rotate(0deg)',
    ...shorthands.transition('transform linear', '.1s'),
    '&.isOpen': {
      transform: 'rotate(90deg)',
    },
  },
  treeNodeIconWrapper: {
    alignItems: 'center',
    display: 'flex',
    width: '1.5rem',
    cursor: 'pointer',
    transform: 'rotate(0deg)',
    ...shorthands.transition('transform linear', '.1s'),
    '&.isOpen': {
      transform: 'rotate(90deg)',
    },
  },
  treeNodeIcon: {
    fontSize: '1.125rem',
  },
  labelGridItem: {
    ...shorthands.padding(0, '0.5rem', 0, 0),
  },
});
