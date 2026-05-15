import React, { useState } from 'react';
import './App.css';

/* ============================================
   POLLING WIDGET - 45 MINUTE REACT VERSION
   
   TIME BREAKDOWN:
   - Setup (5 min): Create React app, clean boilerplate
   - Data & State (5 min): Define structure, useState
   - Voting UI (10 min): Options list, selection
   - Submit Logic (5 min): Handle vote, update state
   - Results UI (10 min): Calculate percentages, progress bars
   - Styling (8 min): Make it look good
   - Polish (2 min): Test, fix bugs
   ============================================ */

function App() {
  // STEP 1: State (5 min)
  const [options, setOptions] = useState([
    { id: 'react', text: 'React', votes: 0 },
    { id: 'vue', text: 'Vue.js', votes: 0 },
    { id: 'angular', text: 'Angular', votes: 0 },
    { id: 'svelte', text: 'Svelte', votes: 0 }
  ]);
  
  const [selectedId, setSelectedId] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);

  // STEP 2: Event Handlers (5 min)
  const handleSelect = (id) => {
    if (!hasVoted) {
      setSelectedId(id);
    }
  };

  const handleSubmit = () => {
    if (!selectedId || hasVoted) return;
    
    // Update votes
    setOptions(prev => prev.map(opt => 
      opt.id === selectedId 
        ? { ...opt, votes: opt.votes + 1 }
        : opt
    ));
    
    setHasVoted(true);
  };

  const handleReset = () => {
    setOptions(prev => prev.map(opt => ({ ...opt, votes: 0 })));
    setSelectedId(null);
    setHasVoted(false);
  };

  // STEP 3: Calculate Results (2 min)
  const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0);

  // STEP 4: Render (20 min total for JSX + CSS)
  return (
    <div className="container">
      <div className="poll-card">
        <h2 className="poll-question">
          What's your favorite JavaScript framework?
        </h2>

        {!hasVoted ? (
          // VOTING VIEW
          <>
            <div className="poll-options">
              {options.map(option => (
                <div
                  key={option.id}
                  className={`poll-option ${selectedId === option.id ? 'selected' : ''}`}
                  onClick={() => handleSelect(option.id)}
                >
                  <input
                    type="radio"
                    checked={selectedId === option.id}
                    onChange={() => handleSelect(option.id)}
                  />
                  <label>{option.text}</label>
                </div>
              ))}
            </div>

            <button
              className="btn"
              onClick={handleSubmit}
              disabled={!selectedId}
            >
              Submit Vote
            </button>
          </>
        ) : (
          // RESULTS VIEW
          <>
            <div className="results">
              {options.map(option => {
                const percentage = totalVotes > 0 
                  ? Math.round((option.votes / totalVotes) * 100) 
                  : 0;

                return (
                  <div key={option.id} className="result-item">
                    <div className="result-header">
                      <span>
                        {option.text} {option.id === selectedId && '✓'}
                      </span>
                      <span>{percentage}% ({option.votes})</span>
                    </div>
                    <div className="result-bar-bg">
                      <div 
                        className="result-bar" 
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="btn mt-20" onClick={handleReset}>
              Reset Poll
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
