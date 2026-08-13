// src/components/Home/Home.tsx
import React, { useState, useRef, useEffect } from 'react';
import SplitPane, { Pane } from 'split-pane-react';
import 'split-pane-react/esm/themes/default.css';
import { useHomeStyles } from './Home.styles.ts';
import NodeTree from '../NodeTree/NodeTree.tsx';
import StatusBar from '../StatusBar/StatusBar.tsx';
import Article from '../Article/Article.tsx';
import Map from '../Map/Map.tsx';
import MenuContext from '../MenuContext/MenuContext.tsx';
import config from '../../config/config.ts';

function Home() {
  const classes = useHomeStyles();
  const [sizes, setSizes] = useState<(string | number)[]>(['20%', '40%', '40%']);
  const [selectedTopic, setSelectedTopic] = useState<{ text: string, x: number, y: number } | null>(null); 
  const [mapNodes, setMapNodes] = useState<{ [key: string]: { text: string, x: number, y: number }[] }>({});
  const [topicPositions, setTopicPositions] = useState<{ [key: string]: { x: number, y: number } }>({});
  const mapContainerRef = useRef<HTMLDivElement>(null);

  // Load map nodes from local storage
  useEffect(() => {
    const storedMapNodes = localStorage.getItem(config.storage.mapNodes);
    if (!storedMapNodes) return;

    try {
      const parsedMapNodes = JSON.parse(storedMapNodes);
      if (parsedMapNodes && typeof parsedMapNodes === 'object') {
        setMapNodes(parsedMapNodes);
      }
    } catch {
      // Ignore malformed local data and start with a clean map.
    }
  }, []);

  // Save map nodes to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem(config.storage.mapNodes, JSON.stringify(mapNodes));
  }, [mapNodes]);

  const sRender = () => {
    return <div className={classes.split} />;
  };

  const handleTopicSelect = (topic: string) => {
    if (topicPositions[topic]) {
      setSelectedTopic({ text: topic, ...topicPositions[topic] });
    } else {
      const mapContainer = mapContainerRef.current;
      if (mapContainer) {
        const centerX = mapContainer.clientWidth / 2 - 50;
        const centerY = mapContainer.clientHeight / 2 - 50;
        setSelectedTopic({ text: topic, x: centerX, y: centerY });
        setTopicPositions((prevPositions) => ({
          ...prevPositions,
          [topic]: { x: centerX, y: centerY },
        }));
      }
    }
  };

  const handleAddToMap = (text: string) => {
    if (selectedTopic) {
      setMapNodes((prevNodes) => {
        const nodesForCurrentTopic = prevNodes[selectedTopic.text] || [];
        return {
          ...prevNodes,
          [selectedTopic.text]: [...nodesForCurrentTopic, { text, x: 50, y: 50 }],
        };
      });
    }
  };

  const handleUpdateTopicPosition = (x: number, y: number) => {
    setSelectedTopic((prev) => prev ? { ...prev, x, y } : null);
    if (selectedTopic) {
      setTopicPositions((prevPositions) => ({
        ...prevPositions,
        [selectedTopic.text]: { x, y },
      }));
    }
  };

  const handleUpdateNodePosition = (index: number, x: number, y: number) => {
    if (selectedTopic) {
      setMapNodes((prevNodes) => {
        const nodesForCurrentTopic = prevNodes[selectedTopic.text] || [];
        const updatedNodes = [...nodesForCurrentTopic];
        updatedNodes[index] = { ...updatedNodes[index], x, y };
        return {
          ...prevNodes,
          [selectedTopic.text]: updatedNodes,
        };
      });
    }
  };

  const handleDeleteNode = (index: number) => {
    if (selectedTopic) {
      setMapNodes((prevNodes) => {
        const nodesForCurrentTopic = prevNodes[selectedTopic.text] || [];
        const updatedNodes = nodesForCurrentTopic.filter((_, i) => i !== index);
        return {
          ...prevNodes,
          [selectedTopic.text]: updatedNodes,
        };
      });
    }
  };

  return (
    <div className={classes.wrapper}>
      <div className={classes.layoutSection}>
        <SplitPane
          split="vertical"
          sizes={sizes}
          onChange={(newSizes) => setSizes(newSizes)}
          sashRender={sRender}
        >
          <Pane minSize="5%">
            <MenuContext
              menuItems={[]}
              showAddToMap={false}
            >
              <div className={classes.layoutCSS}>
                <NodeTree onSelectTopic={handleTopicSelect} />
              </div>
            </MenuContext>
          </Pane>
          <Pane minSize="5%">
            <MenuContext
              menuItems={[]}
              showAddToMap={true} 
              onAddToMap={handleAddToMap}
            >
              <div className={classes.layoutCSS}>
                <Article />
              </div>
            </MenuContext>
          </Pane>
          <Pane minSize="5%">
            <MenuContext
              menuItems={[]}
              showAddToMap={false} 
            >
              <div className={classes.layoutCSS} ref={mapContainerRef}>
                {selectedTopic && (
                  <Map
                    topic={selectedTopic}
                    nodes={mapNodes[selectedTopic.text] || []}
                    onUpdateTopicPosition={handleUpdateTopicPosition}
                    onUpdateNodePosition={handleUpdateNodePosition}
                    onDeleteNode={handleDeleteNode}
                  />
                )}
              </div>
            </MenuContext>
          </Pane>
        </SplitPane>
      </div>
      <div className={classes.layoutStatusBar}>
        <StatusBar />
      </div>
    </div>
  );
}

export default Home;

