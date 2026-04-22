/* ========================================
   POLLING WIDGET - JavaScript Logic
   
   STEP-BY-STEP APPROACH:
   1. Define data structure
   2. Render initial UI
   3. Handle user interactions
   4. Update state
   5. Re-render with new data
   6. Handle edge cases
   ======================================== */

// ========================================
// STEP 1: DATA STRUCTURE
// ========================================
const pollData = {
  id: 1,
  question: "What's your favorite JavaScript framework?",
  options: [
    { id: 'a', text: 'React', votes: 0 },
    { id: 'b', text: 'Vue.js', votes: 0 },
    { id: 'c', text: 'Angular', votes: 0 },
    { id: 'd', text: 'Svelte', votes: 0 }
  ],
  totalVotes: 0,
  userVoted: false,
  selectedOption: null
};

// ========================================
// STEP 2: STATE MANAGEMENT
// ========================================
class PollWidget {
  constructor(data, containerSelector) {
    this.data = data;
    this.container = document.querySelector(containerSelector);
    this.isLoading = false;
    this.error = null;
    
    // Bind methods to maintain 'this' context
    this.handleOptionSelect = this.handleOptionSelect.bind(this);
    this.handleVoteSubmit = this.handleVoteSubmit.bind(this);
    this.handleReset = this.handleReset.bind(this);
    
    // Initial render
    this.render();
    
    // Setup event listeners
    this.setupEventListeners();
  }
  
  // ========================================
  // RENDER METHODS
  // ========================================
  
  render() {
    if (!this.container) {
      console.error('Container not found');
      return;
    }
    
    // Clear container
    this.container.innerHTML = '';
    
    // Render based on state
    if (this.isLoading) {
      this.renderLoading();
    } else if (this.error) {
      this.renderError();
    } else if (!this.data.options || this.data.options.length === 0) {
      this.renderEmptyState();
    } else {
      this.renderPoll();
    }
  }
  
  renderLoading() {
    this.container.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <div class="loading-text">Loading poll...</div>
      </div>
    `;
  }
  
  renderError() {
    this.container.innerHTML = `
      <div class="error-state">
        <div class="error-icon">⚠️</div>
        <div>Error: ${this.error}</div>
      </div>
    `;
  }
  
  renderEmptyState() {
    this.container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📊</div>
        <div class="empty-state-text">No poll available</div>
      </div>
    `;
  }
  
  renderPoll() {
    const { question, options, userVoted } = this.data;
    
    this.container.innerHTML = `
      <h2 class="poll-question">${this.escapeHtml(question)}</h2>
      
      ${!userVoted ? this.renderVotingView() : this.renderResultsView()}
    `;
    
    // Re-attach event listeners after render
    this.attachEventListeners();
  }
  
  renderVotingView() {
    const { options, selectedOption } = this.data;
    
    return `
      <div class="poll-options">
        ${options.map(option => `
          <div class="poll-option ${selectedOption === option.id ? 'selected' : ''}" 
               data-option-id="${option.id}">
            <input 
              type="radio" 
              id="option-${option.id}" 
              name="poll" 
              value="${option.id}"
              ${selectedOption === option.id ? 'checked' : ''}
            />
            <label for="option-${option.id}">${this.escapeHtml(option.text)}</label>
          </div>
        `).join('')}
      </div>
      
      <button 
        class="poll-submit" 
        ${!selectedOption ? 'disabled' : ''}
      >
        Submit Vote
      </button>
    `;
  }
  
  renderResultsView() {
    const { options, totalVotes, selectedOption } = this.data;
    
    // Sort options by votes (descending) to find winner
    const sortedOptions = [...options].sort((a, b) => b.votes - a.votes);
    const maxVotes = sortedOptions[0]?.votes || 0;
    
    return `
      <div class="poll-results">
        <h3 class="poll-results-title">📊 Poll Results</h3>
        
        ${options.map(option => {
          const percentage = totalVotes > 0 
            ? Math.round((option.votes / totalVotes) * 100) 
            : 0;
          const isWinner = option.votes === maxVotes && maxVotes > 0;
          const isUserChoice = option.id === selectedOption;
          
          return `
            <div class="result-item ${isWinner ? 'winner' : ''}">
              <div class="result-header">
                <span class="result-label">
                  ${this.escapeHtml(option.text)}
                  ${isUserChoice ? '✓' : ''}
                </span>
                <span class="result-percentage">${percentage}%</span>
                <span class="result-votes">(${option.votes} ${option.votes === 1 ? 'vote' : 'votes'})</span>
              </div>
              <div class="result-bar-container">
                <div class="result-bar" style="width: ${percentage}%"></div>
              </div>
            </div>
          `;
        }).join('')}
        
        <div class="total-votes">
          Total votes: <strong>${totalVotes}</strong>
        </div>
      </div>
    `;
  }
  
  // ========================================
  // EVENT HANDLERS
  // ========================================
  
  setupEventListeners() {
    // Reset button (outside the poll widget)
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', this.handleReset);
    }
  }
  
  attachEventListeners() {
    // Option selection
    const options = this.container.querySelectorAll('.poll-option');
    options.forEach(option => {
      option.addEventListener('click', this.handleOptionSelect);
    });
    
    // Submit button
    const submitBtn = this.container.querySelector('.poll-submit');
    if (submitBtn) {
      submitBtn.addEventListener('click', this.handleVoteSubmit);
    }
    
    // Keyboard accessibility - Enter/Space on options
    options.forEach(option => {
      option.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.handleOptionSelect(e);
        }
      });
    });
  }
  
  handleOptionSelect(event) {
    if (this.data.userVoted) return;
    
    const optionElement = event.currentTarget;
    const optionId = optionElement.dataset.optionId;
    
    // Update selected option
    this.data.selectedOption = optionId;
    
    // Update radio button
    const radio = optionElement.querySelector('input[type="radio"]');
    if (radio) {
      radio.checked = true;
    }
    
    // Re-render to show selection
    this.render();
  }
  
  handleVoteSubmit(event) {
    event.preventDefault();
    
    if (!this.data.selectedOption || this.data.userVoted) {
      return;
    }
    
    // Simulate API call with loading state
    this.isLoading = true;
    this.render();
    
    // Simulate network delay
    setTimeout(() => {
      // Update vote count
      const selectedOption = this.data.options.find(
        opt => opt.id === this.data.selectedOption
      );
      
      if (selectedOption) {
        selectedOption.votes++;
        this.data.totalVotes++;
        this.data.userVoted = true;
      }
      
      this.isLoading = false;
      this.render();
      
      // Store in localStorage (persistence)
      this.saveToLocalStorage();
    }, 800);
  }
  
  handleReset() {
    // Reset all data
    this.data.options.forEach(option => {
      option.votes = 0;
    });
    this.data.totalVotes = 0;
    this.data.userVoted = false;
    this.data.selectedOption = null;
    this.error = null;
    
    // Clear localStorage
    localStorage.removeItem('pollData');
    
    // Re-render
    this.render();
  }
  
  // ========================================
  // HELPER METHODS
  // ========================================
  
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
  
  saveToLocalStorage() {
    try {
      localStorage.setItem('pollData', JSON.stringify(this.data));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }
  
  loadFromLocalStorage() {
    try {
      const saved = localStorage.getItem('pollData');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with current data
        this.data = { ...this.data, ...parsed };
        this.render();
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
    }
  }
}

// ========================================
// STEP 3: INITIALIZATION
// ========================================

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize poll widget
  const poll = new PollWidget(pollData, '#pollWidget');
  
  // Try to load saved data
  poll.loadFromLocalStorage();
  
  // Make it available globally for debugging
  window.pollWidget = poll;
});

// ========================================
// BONUS: ALTERNATIVE IMPLEMENTATIONS
// ========================================

/* 
  ALTERNATIVE 1: Functional Approach (React-like)
  
  const [pollState, setPollState] = useState(pollData);
  
  function PollComponent() {
    return (
      <div className="poll-widget">
        <h2>{pollState.question}</h2>
        {!pollState.userVoted ? <VotingView /> : <ResultsView />}
      </div>
    );
  }
*/

/* 
  ALTERNATIVE 2: With Real API
  
  async function fetchPollData() {
    try {
      const response = await fetch('/api/polls/1');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching poll:', error);
      throw error;
    }
  }
  
  async function submitVote(pollId, optionId) {
    try {
      const response = await fetch(`/api/polls/${pollId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ optionId })
      });
      return await response.json();
    } catch (error) {
      console.error('Error submitting vote:', error);
      throw error;
    }
  }
*/

/* 
  ALTERNATIVE 3: With WebSocket (Real-time)
  
  const socket = new WebSocket('ws://localhost:3000');
  
  socket.addEventListener('message', (event) => {
    const data = JSON.parse(event.data);
    if (data.type === 'VOTE_UPDATE') {
      updatePollResults(data.results);
    }
  });
  
  function submitVote(optionId) {
    socket.send(JSON.stringify({
      type: 'SUBMIT_VOTE',
      pollId: pollData.id,
      optionId
    }));
  }
*/
