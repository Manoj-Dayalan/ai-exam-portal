import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ExamPage from './pages/ExamPage'
import Dashboard from './pages/Dashboard'

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/exam/:id" element={<ExamPage/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
