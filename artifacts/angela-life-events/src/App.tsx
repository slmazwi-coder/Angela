import React from 'react';
import { Home } from './pages/home';

export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Home />
    </div>
  );
}

export default App;
