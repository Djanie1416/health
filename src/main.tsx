import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { MockDataProvider } from './components/MockDataProvider'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MockDataProvider>
      <App />
    </MockDataProvider>
  </React.StrictMode>,
)
