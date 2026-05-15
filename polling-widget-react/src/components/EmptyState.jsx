/* ========================================
   EMPTY STATE - Shows when no data available
   ======================================== */

function EmptyState() {
  return (
    <div className="poll-widget">
      <div className="empty-state">
        <div className="empty-state-icon">📊</div>
        <div className="empty-state-text">No poll available</div>
      </div>
    </div>
  )
}

export default EmptyState
