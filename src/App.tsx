import React from 'react';
import './App.css';
import SupersetIframe from './SupersetIframe';

function App() {
  const handleSupersetLoad = () => {
    console.log('Superset loaded successfully');
  };

  const handleSupersetError = () => {
    console.error('Failed to load Superset');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Dashboard Portal</h1>
        <p>Embedded Superset Analytics</p>
      </header>
      
      <main className="App-main">
        <SupersetIframe 
          dashboardUrl="http://localhost:8088"
          width="100%"
          height="800px"
          onLoad={handleSupersetLoad}
          onError={handleSupersetError}
        />
      </main>
    </div>
  );
}

export default App;
