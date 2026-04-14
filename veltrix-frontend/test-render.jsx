import React from 'react';
import { renderToString } from 'react-dom/server';
import Studio from './src/pages/Studio.jsx';

try {
  const html = renderToString(<Studio tokens={1000} setTokens={() => {}} />);
  console.log("INITIAL RENDER SUCCESS!");
} catch (e) {
  console.error("CRASH ON RENDER:");
  console.error(e);
}
