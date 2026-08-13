// src/components/Map/Map.styles.ts
import { makeStyles, shorthands, tokens } from '@fluentui/react-components';

export const useMapStyles = makeStyles({
  container: {
    padding: '1rem',
    overflow: 'auto',
    height: '100%',
    backgroundColor: tokens.colorNeutralBackground1,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralBackground6),
    position: 'relative', // Ensure the container can position children absolutely
    backgroundImage: `
      radial-gradient(circle, #ccc 1px, transparent 1px),
      radial-gradient(circle, #ccc 1px, transparent 1px)`,
    backgroundPosition: '0 0, 20px 20px',
    backgroundSize: '20px 20px',
    userSelect: 'none', // Disable text selection
    display: 'flex', // Center content
    justifyContent: 'center', // Center content horizontally
    alignItems: 'center', // Center content vertically
  },
  centerContent: {
    textAlign: 'center',
  },
  topic: {
    padding: '0.5rem 1rem',
    ...shorthands.border('2px', 'solid', tokens.colorNeutralForeground1),
    borderRadius: '4px',
    backgroundColor: tokens.colorNeutralBackground1,
    position: 'absolute', // Position elements absolutely within the container
    cursor: 'move', // Change cursor to indicate draggable
    whiteSpace: 'nowrap', // Ensure the text does not wrap
    overflow: 'hidden', // Hide overflow
    textOverflow: 'ellipsis', // Add ellipsis if text overflows
    userSelect: 'none', // Disable text selection
  },
});
