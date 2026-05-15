/* ========================================
   POLL WIDGET - Main Poll Component
   
   React Pattern:
   - Controlled components
   - Hooks for state and effects
   - Conditional rendering
   - Event handlers
   ======================================== */

import { useState, useEffect } from 'react'
import PollQuestion from './PollQuestion'
import PollOptions from './PollOptions'
import PollResults from './PollResults'
import LoadingState from './LoadingState'
import EmptyState from './EmptyState'
import ErrorState from './ErrorState'
import './PollWidget.css'

function PollWidget({ pollData, onPollUpdate }) {
  // Local state for UI interactions
  const [selectedOption, setSelectedOption] = useState(null)
  const [hasVoted, setHasVoted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [totalVotes, setTotalVotes] = useState(0)
  
  // Calculate total votes from options
  useEffect(() => {
    const total = pollData.options.reduce((sum, opt) => sum + opt.votes, 0)
    setTotalVotes(total)
  }, [pollData.options])
  
  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pollData')
      if (saved) {
        const parsed = JSON.parse(saved)
        onPollUpdate(parsed.pollData)
        setHasVoted(parsed.hasVoted)
        setSelectedOption(parsed.selectedOption)
      }
    } catch (err) {
      console.error('Failed to load from localStorage:', err)
    }
  }, [])
  
  // Save to localStorage when state changes
  useEffect(() => {
    if (hasVoted) {
      try {
        localStorage.setItem('pollData', JSON.stringify({
          pollData,
          hasVoted,
          selectedOption
        }))
      } catch (err) {
        console.error('Failed to save to localStorage:', err)
      }
    }
  }, [pollData, hasVoted, selectedOption])
  
  // Handle option selection
  const handleOptionSelect = (optionId) => {
    if (!hasVoted) {
      setSelectedOption(optionId)
    }
  }
  
  // Handle vote submission
  const handleVoteSubmit = async () => {
    if (!selectedOption || hasVoted) return
    
    // Simulate API call
    setIsLoading(true)
    setError(null)
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Update vote count
      const updatedOptions = pollData.options.map(option => {
        if (option.id === selectedOption) {
          return { ...option, votes: option.votes + 1 }
        }
        return option
      })
      
      onPollUpdate({
        ...pollData,
        options: updatedOptions
      })
      
      setHasVoted(true)
      
    } catch (err) {
      setError('Failed to submit vote. Please try again.')
      console.error('Vote submission error:', err)
    } finally {
      setIsLoading(false)
    }
  }
  
  // Empty state
  if (!pollData.options || pollData.options.length === 0) {
    return <EmptyState />
  }
  
  // Error state
  if (error) {
    return <ErrorState message={error} />
  }
  
  // Loading state
  if (isLoading) {
    return <LoadingState />
  }
  
  // Main render
  return (
    <div className="poll-widget">
      <PollQuestion question={pollData.question} />
      
      {!hasVoted ? (
        <>
          <PollOptions 
            options={pollData.options}
            selectedOption={selectedOption}
            onOptionSelect={handleOptionSelect}
            disabled={hasVoted}
          />
          
          <button 
            className="poll-submit"
            onClick={handleVoteSubmit}
            disabled={!selectedOption || hasVoted}
          >
            Submit Vote
          </button>
        </>
      ) : (
        <PollResults 
          options={pollData.options}
          totalVotes={totalVotes}
          selectedOption={selectedOption}
        />
      )}
    </div>
  )
}

export default PollWidget
