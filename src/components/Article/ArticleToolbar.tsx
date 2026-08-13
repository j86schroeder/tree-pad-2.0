import { useContext } from 'react';
import { useStyles } from './ArticleToolbar.styles.ts';
import { AppDataContext } from '../../context/AppDataContext.tsx';
import { AppDataType } from '../../types/AppDataTypes.ts';

function ArticleToolbar() {
  const classes = useStyles();

  const { selectedNode } = useContext(AppDataContext) as AppDataType;

  return <div className={classes.wrapper}>Toolbar</div>;
}

export default ArticleToolbar;
