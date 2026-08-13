import { useContext } from 'react';
import { AppDataContext } from '../../context/AppDataContext.tsx';
import { AppDataType } from '../../types/AppDataTypes.ts';
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
} from '@fluentui/react-components';
import { useStyles } from './StatusBar.styles.ts';
import ZoomControl from './ZoomControl.tsx';
import ThemeSwitch from './ThemeSwitch.tsx';
import FontControl from './FontControl.tsx';

function StatusBar() {
  const { selectedNodeBread, selectNode } = useContext(
    AppDataContext,
  ) as AppDataType;

  const classes = useStyles();

  return (
    <div className={classes.wrapper}>
      <Breadcrumb aria-label="Current note path">
        {selectedNodeBread.map((item, index) => (
          <BreadcrumbItem key={index}>
            <BreadcrumbButton
              current={false}
              onClick={() => {
                selectNode(item.key);
              }}
            >
              {item.text}
            </BreadcrumbButton>
            {index !== selectedNodeBread.length - 1 && <BreadcrumbDivider />}
          </BreadcrumbItem>
        ))}
      </Breadcrumb>
      <div className={classes.rightWrapper}>
        <ThemeSwitch />
        <FontControl />
        <ZoomControl />
      </div>
    </div>
  );
}

export default StatusBar;
