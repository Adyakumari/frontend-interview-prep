/* ========================================
   POLL RESULTS - Display voting results
   
   React Pattern:
   - Computed values (useMemo for optimization)
   - Conditional rendering
   - Dynamic styling
   ======================================== */

import { useMemo } from 'react'

function PollResults({ options, totalVotes, selectedOption }) {
  // Find the winning option(s)
  const maxVotes = useMemo(() => {
    return Math.max(...options.map(opt => opt.votes), 0)
  }, [options])
  
  return (
    <div className="poll-results">
      <h3 className="poll-results-title">📊 Poll Results</h3>
      
      <div className="results-list">
        {options.map(option => (
          <ResultItem
            key={option.id}
            option={option}
            totalVotes={totalVotes}
            isWinner={option.votes === maxVotes && maxVotes > 0}
            isUserChoice={option.id === selectedOption}
          />
        ))}
      </div>
      
      <div className="total-votes">
        Total votes: <strong>{totalVotes}</strong>
      </div>
    </div>
  )
}

// Individual result item
function ResultItem({ option, totalVotes, isWinner, isUserChoice }) {
  const percentage = totalVotes > 0 
    ? Math.round((option.votes / totalVotes) * 100) 
    : 0
  
  return (
    <div className={`result-item ${isWinner ? 'winner' : ''}`}>
      <div className="result-header">
        <span className="result-label">
          {option.text}
          {isUserChoice && ' ✓'}
        </span>
        <span className="result-percentage">{percentage}%</span>
        <span className="result-votes">
          ({option.votes} {option.votes === 1 ? 'vote' : 'votes'})
        </span>
      </div>
      
      <div className="result-bar-container">
        <div 
          className="result-bar" 
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
        />
      </div>
    </div>
  )
}

export default PollResults
