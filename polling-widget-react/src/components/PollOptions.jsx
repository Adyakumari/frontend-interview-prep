/* ========================================
   POLL OPTIONS - List of votable options
   
   React Pattern: 
   - Map array to components
   - Controlled inputs
   - Event bubbling
   ======================================== */

function PollOptions({ options, selectedOption, onOptionSelect, disabled }) {
  return (
    <div className="poll-options">
      {options.map((option, index) => (
        <PollOption
          key={option.id}
          option={option}
          isSelected={selectedOption === option.id}
          onSelect={onOptionSelect}
          disabled={disabled}
          index={index}
        />
      ))}
    </div>
  )
}

// Individual poll option component
function PollOption({ option, isSelected, onSelect, disabled, index }) {
  const handleClick = () => {
    if (!disabled) {
      onSelect(option.id)
    }
  }
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }
  
  return (
    <div 
      className={`poll-option ${isSelected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={disabled ? -1 : 0}
      role="radio"
      aria-checked={isSelected}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <input 
        type="radio"
        id={`option-${option.id}`}
        name="poll"
        value={option.id}
        checked={isSelected}
        onChange={handleClick}
        disabled={disabled}
      />
      <label htmlFor={`option-${option.id}`}>
        {option.text}
      </label>
    </div>
  )
}

export default PollOptions
