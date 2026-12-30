import React from 'react';
import ReactDOM from 'react-dom/client';
import { ReactLenis } from 'lenis/react';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ReactLenis
      root
      options={{
        autoRaf: true,
        smoothWheel: true,
        duration: 1.2,
        wheelMultiplier: 0.9,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        syncTouch: false,
        anchors: true,
      }}
    >
      <App />
    </ReactLenis>
  </React.StrictMode>,
);
