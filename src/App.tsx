import React from 'react';
import { initializeIcons } from '@fluentui/react/lib/Icons';
import './App.css';
import Home from './components/Home/Home.tsx';
import AppDataContextProvider from './context/AppDataContext.tsx';
import DataLoader from './DataLoader.tsx';

initializeIcons();

const App: React.FC = () => (
  <AppDataContextProvider>
    <DataLoader>
      <Home />
    </DataLoader>
  </AppDataContextProvider>
);

export default App;
