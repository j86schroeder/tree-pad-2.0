import { useContext, useEffect, useRef, useState } from 'react';
import { useArticleStyles } from './Article.styles.ts';
import { AppDataContext } from '../../context/AppDataContext.tsx';
import { AppDataType } from '../../types/AppDataTypes.ts';
import { TextField } from '@fluentui/react';
import config from '../../config/config.ts';

function Article() {
  const classes = useArticleStyles();
  const viewRef = useRef<HTMLDivElement>(null);

  const { selectedNode, viewZoom, fontFamily, fontWeight } = useContext(
    AppDataContext,
  ) as AppDataType;

  const [text, setText] = useState<string>('');

  useEffect(() => {
    if (selectedNode) {
      const storedText = localStorage.getItem(`${config.dataStorePrefix}${selectedNode.id}`);
      setText(storedText || '');
    } else {
      setText('');
    }
  }, [selectedNode]);
  
  const saveContent = (txt: string) => {
    if (selectedNode) {
      setText(txt);
      localStorage.setItem(`${config.dataStorePrefix}${selectedNode.id}`, txt);
    }
  };  

  return (
    <div className={classes.wrapper}>
      <div className={classes.mainWrapper} ref={viewRef}>
        {selectedNode && (
          <TextField
            value={text}
            onChange={(e, val) => saveContent(val || '')}
            multiline
            styles={{
              root: classes.fullHeight,
              wrapper: classes.fullHeight,
              fieldGroup: `${classes.fieldGroup} ${classes.fullHeight}`,
              field: `${classes.field} ${classes.fullHeight}`,
            }}
            style={{
              fontFamily,
              fontWeight,
              fontSize: `${viewZoom / 100}rem`,
            }}
            borderless
          />
        )}
      </div>
    </div>
  );
}

export default Article;
