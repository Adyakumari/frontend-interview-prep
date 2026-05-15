/* ========================================
   INFO PANEL - Informational sidebar
   ======================================== */

function InfoPanel({ onReset }) {
  return (
    <div className="info-panel">
      <h3>Features Implemented:</h3>
      <ul>
        <li>✅ Single vote per user</li>
        <li>✅ Real-time result visualization</li>
        <li>✅ Percentage calculation</li>
        <li>✅ Animated progress bars</li>
        <li>✅ Responsive design</li>
        <li>✅ Keyboard accessible</li>
        <li>✅ Loading & error states</li>
        <li>✅ Empty state handling</li>
        <li>✅ React hooks (useState, useEffect, useMemo)</li>
        <li>✅ Component composition</li>
      </ul>
      
      <button className="reset-btn" onClick={onReset}>
        🔄 Reset Poll
      </button>
    </div>
  )
}

export default InfoPanel
