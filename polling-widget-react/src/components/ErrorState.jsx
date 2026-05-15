/* ========================================
   ERROR STATE - Shows when something goes wrong
   ======================================== */

function ErrorState({ message }) {
  return (
    <div className="poll-widget">
      <div className="error-state">
        <div className="error-icon">⚠️</div>
        <div>Error: {message}</div>
      </div>
    </div>
  )
}

export default ErrorState
