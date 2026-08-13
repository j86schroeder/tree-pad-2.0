import { useContext, useEffect } from 'react';
import {
  AppDataContext,
  MaxViewZoomVal,
  MinViewZoom,
} from '../../context/AppDataContext.tsx';
import { AppDataType } from '../../types/AppDataTypes.ts';
import { useStyles } from './ZoomControl.styles.ts';
import { IconButton, Slider } from '@fluentui/react';

function ZoomControl() {
  const { viewZoom, saveViewZoom, zoomInOutView } = useContext(
    AppDataContext,
  ) as AppDataType;

  const classes = useStyles();

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      zoomInOutView(event.deltaY < 0);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [zoomInOutView]);

  return (
    <div className={classes.wrapper}>
      <IconButton
        iconProps={{ iconName: 'ZoomOut' }}
        title="Zoom out"
        ariaLabel="Zoom out"
        onClick={() => zoomInOutView(false)}
        disabled={viewZoom === MinViewZoom}
      />
      <Slider
        value={viewZoom}
        onChange={(value) => saveViewZoom(value)}
        min={MinViewZoom}
        max={MaxViewZoomVal}
        styles={{ root: classes.sliderRoot, valueLabel: classes.sliderValue }}
        step={5}
        showValue={false}
        ariaLabel="Editor zoom"
      />
      <IconButton
        iconProps={{ iconName: 'ZoomIn' }}
        title="Zoom in"
        ariaLabel="Zoom in"
        onClick={() => zoomInOutView(true)}
        disabled={viewZoom === MaxViewZoomVal}
      />
      <div className={classes.sliderValue}>{viewZoom}%</div>
    </div>
  );
}

export default ZoomControl;
