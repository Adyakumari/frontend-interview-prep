/* ========================================
   POLL QUESTION - Simple Presentational Component
   
   React Pattern: Pure component (no state)
   ======================================== */

function PollQuestion({ question }) {
  return (
    <h2 className="poll-question">{question}</h2>
  )
}

export default PollQuestion
