/* ========================================
   LOADING STATE - Shows during async operations
   ======================================== */

function LoadingState() {
  return (
    <div className="poll-widget">
      <div className="loading">
        <div className="spinner" />
        <div className="loading-text">Loading poll...</div>
      </div>
    </div>
  )
}

export default LoadingState
