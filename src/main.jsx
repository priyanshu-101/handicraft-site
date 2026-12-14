import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import ErrorBoundary from './components/ErrorBoundary'
import { ThemeProvider } from './context/ThemeContext'
import './styles.css'
createRoot(document.getElementById('root')).render(
  <ErrorBoundary><ThemeProvider><App /></ThemeProvider></ErrorBoundary>
)
