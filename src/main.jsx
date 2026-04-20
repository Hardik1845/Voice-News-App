import { createRoot } from 'react-dom/client';
import React from "react";
import ReactDOM from "react-dom";
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root');
const root = createRoot(container); // Create a root
root.render(<App />); // Render your app