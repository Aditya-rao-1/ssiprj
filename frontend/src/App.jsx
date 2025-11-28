import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Tryitnow from './pages/Tryitnow'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tryitnow" element={<Tryitnow />} />
      </Routes>
    </Router>
  )
}

export default App
