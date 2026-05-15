/* ========================================
   APP COMPONENT - Main Application
   
   React Approach:
   1. Component-based architecture
   2. State management with hooks
   3. Props for data flow
   4. Composition over inheritance
   ======================================== */

import { useState } from 'react'
import PollWidget from './components/PollWidget'
import InfoPanel from './components/InfoPanel'
import './App.css'

// Sample poll data
const initialPollData = {
  id: 1,
  question: "What's your favorite JavaScript framework?",
  options: [
    { id: 'a', text: 'React', votes: 0 },
    { id: 'b', text: 'Vue.js', votes: 0 },
    { id: 'c', text: 'Angular', votes: 0 },
    { id: 'd', text: 'Svelte', votes: 0 }
  ]
}

function App() {
  const [pollData, setPollData] = useState(initialPollData)
  
  // Reset handler - lift state up
  const handleReset = () => {
    setPollData(initialPollData)
    localStorage.removeItem('pollData')
  }
  
  return (
    <div className="container">
      <h1 className="page-title">Poll Voting System (React)</h1>
      
      <PollWidget 
        pollData={pollData} 
        onPollUpdate={setPollData}
      />
      
      <InfoPanel onReset={handleReset} />
    </div>
  )
}

export default App
