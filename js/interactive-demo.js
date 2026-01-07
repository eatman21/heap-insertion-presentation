/**
 * InteractiveDemo Class
 * Main controller for the interactive heap insertion demo
 */

class InteractiveDemo {
    constructor() {
        // Initialize core components
        this.heap = new MaxHeap();
        this.visualizer = new HeapVisualizer('tree-container', 'array-container');
        this.animationController = new AnimationController(this.visualizer, this.heap);

        // Initialize DOM elements
        this.initializeElements();

        // Bind events
        this.bindEvents();

        // Initialize with sample data
        this.initializeDemo();

        // Set up message callback
        this.animationController.setMessageCallback((message, type) => {
            this.showAnimationMessage(message, type);
        });
    }

    /**
     * Initializes references to DOM elements
     */
    initializeElements() {
        // Input elements
        this.inputField = document.getElementById('value-input');
        this.insertBtn = document.getElementById('insert-btn');
        this.resetBtn = document.getElementById('reset-btn');

        // Animation control elements
        this.playBtn = document.getElementById('play-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.stepForwardBtn = document.getElementById('step-forward-btn');
        this.stepBackBtn = document.getElementById('step-back-btn');
        this.speedSlider = document.getElementById('speed-slider');
        this.speedValue = document.getElementById('speed-value');

        // Feedback elements
        this.feedbackContainer = document.getElementById('feedback');
        this.messageContainer = document.getElementById('animation-message');
    }

    /**
     * Binds event listeners to controls
     */
    bindEvents() {
        // Input controls
        if (this.insertBtn) {
            this.insertBtn.addEventListener('click', () => this.handleInsert());
        }

        if (this.resetBtn) {
            this.resetBtn.addEventListener('click', () => this.handleReset());
        }

        // Enter key support for input
        if (this.inputField) {
            this.inputField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleInsert();
                }
            });

            // Real-time validation feedback
            this.inputField.addEventListener('input', () => {
                this.validateInputField();
            });
        }

        // Animation controls
        if (this.playBtn) {
            this.playBtn.addEventListener('click', () => this.handlePlay());
        }

        if (this.pauseBtn) {
            this.pauseBtn.addEventListener('click', () => this.handlePause());
        }

        if (this.stepForwardBtn) {
            this.stepForwardBtn.addEventListener('click', () => this.handleStepForward());
        }

        if (this.stepBackBtn) {
            this.stepBackBtn.addEventListener('click', () => this.handleStepBack());
        }

        // Speed control
        if (this.speedSlider) {
            this.speedSlider.addEventListener('input', (e) => this.handleSpeedChange(e));
        }
    }

    /**
     * Initializes the demo with sample data
     */
    initializeDemo() {
        // Start with a sample heap
        const initialValues = [50, 30, 40, 10, 20, 35];
        this.heap.buildHeap(initialValues);

        // Render initial state
        this.visualizer.renderTree(this.heap.toArray(), []);
        this.visualizer.renderArray(this.heap.toArray(), []);

        // Show welcome message
        this.showFeedback('Enter a value and click Insert to see the heap insertion algorithm in action!', 'info');
    }

    /**
     * Handles insert button click
     */
    async handleInsert() {
        const value = parseInt(this.inputField.value);

        // Validate input
        if (!this.validateInput(value)) {
            this.showFeedback('Please enter a valid number between 1 and 100', 'error');
            this.inputField.focus();
            return;
        }

        // Check heap size limit
        if (this.heap.size() >= 15) {
            this.showFeedback('Heap is full! (Maximum 15 elements for visualization). Click Reset to start over.', 'error');
            return;
        }

        // Disable insert button during animation
        this.setControlsEnabled(false);

        // Get insertion steps
        const steps = this.heap.insert(value);

        // Load steps into animation controller
        this.animationController.loadSteps(steps);

        // Clear input
        this.inputField.value = '';

        // Show feedback
        this.showFeedback(`Inserting ${value}... Watch the animation below!`, 'info');

        // Play animation
        await this.animationController.play();

        // Re-enable controls
        this.setControlsEnabled(true);

        // Show completion message
        this.showFeedback(`Successfully inserted ${value}! Heap size: ${this.heap.size()}`, 'success');
    }

    /**
     * Validates user input
     * @param {number} value - Value to validate
     * @returns {boolean} True if valid
     */
    validateInput(value) {
        return !isNaN(value) && value >= 1 && value <= 100 && Number.isInteger(value);
    }

    /**
     * Validates input field and shows visual feedback
     */
    validateInputField() {
        if (!this.inputField) return;

        const value = parseInt(this.inputField.value);

        if (this.inputField.value === '') {
            this.inputField.style.borderColor = '#667eea';
            return;
        }

        if (this.validateInput(value)) {
            this.inputField.style.borderColor = '#10b981';
        } else {
            this.inputField.style.borderColor = '#ef4444';
        }
    }

    /**
     * Handles reset button click
     */
    handleReset() {
        // Pause any ongoing animation
        this.animationController.pause();

        // Create new heap
        this.heap = new MaxHeap();
        this.animationController.heap = this.heap;

        // Reinitialize with sample data
        this.initializeDemo();

        // Clear animation
        this.animationController.clear();

        // Show message
        this.showFeedback('Heap reset to initial state', 'info');
        this.showAnimationMessage('Ready to insert values', 'info');

        // Re-enable controls
        this.setControlsEnabled(true);
    }

    /**
     * Handles play button click
     */
    async handlePlay() {
        if (this.animationController.getTotalSteps() === 0) {
            this.showFeedback('No animation to play. Insert a value first!', 'info');
            return;
        }

        this.setControlsEnabled(false);
        await this.animationController.play();
        this.setControlsEnabled(true);
    }

    /**
     * Handles pause button click
     */
    handlePause() {
        this.animationController.pause();
        this.showAnimationMessage('Animation paused', 'info');
        this.setControlsEnabled(true);
    }

    /**
     * Handles step forward button click
     */
    async handleStepForward() {
        if (this.animationController.getTotalSteps() === 0) {
            this.showFeedback('No animation loaded. Insert a value first!', 'info');
            return;
        }

        await this.animationController.stepForward();
    }

    /**
     * Handles step back button click
     */
    async handleStepBack() {
        if (this.animationController.getTotalSteps() === 0) {
            this.showFeedback('No animation loaded. Insert a value first!', 'info');
            return;
        }

        await this.animationController.stepBackward();
    }

    /**
     * Handles speed slider change
     * @param {Event} event - Input event
     */
    handleSpeedChange(event) {
        const sliderValue = parseInt(event.target.value);

        // Convert slider value (500-2000ms) to speed
        // Higher slider value = slower speed
        this.animationController.setSpeed(sliderValue);

        // Update speed display
        const multiplier = this.animationController.getSpeedMultiplier();
        if (this.speedValue) {
            this.speedValue.textContent = `${multiplier}x`;
        }
    }

    /**
     * Shows feedback message to user
     * @param {string} message - Message text
     * @param {string} type - Type: 'success', 'error', 'info'
     */
    showFeedback(message, type) {
        if (!this.feedbackContainer) return;

        this.feedbackContainer.textContent = message;
        this.feedbackContainer.className = `feedback ${type}`;

        // Auto-hide after 5 seconds for success/info messages
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                this.feedbackContainer.className = 'feedback hidden';
            }, 5000);
        }
    }

    /**
     * Shows animation message
     * @param {string} message - Message text
     * @param {string} type - Type: 'success', 'error', 'info'
     */
    showAnimationMessage(message, type = 'info') {
        if (!this.messageContainer) return;

        this.messageContainer.textContent = message;
        this.messageContainer.style.color = this.getColorForType(type);
    }

    /**
     * Gets color for message type
     * @param {string} type - Message type
     * @returns {string} Color code
     */
    getColorForType(type) {
        switch (type) {
            case 'success':
                return '#10b981';
            case 'error':
                return '#ef4444';
            case 'info':
            default:
                return '#667eea';
        }
    }

    /**
     * Enables or disables controls during animation
     * @param {boolean} enabled - Whether to enable controls
     */
    setControlsEnabled(enabled) {
        const controls = [
            this.insertBtn,
            this.resetBtn,
            this.inputField
        ];

        controls.forEach(control => {
            if (control) {
                control.disabled = !enabled;
            }
        });

        // Update play/pause button states
        if (this.playBtn) {
            this.playBtn.disabled = !enabled || this.animationController.isAtEnd();
        }
    }

    /**
     * Loads a predefined scenario (for challenge slides)
     * @param {number} scenarioNumber - Scenario number (1-3)
     */
    loadScenario(scenarioNumber) {
        let value;
        let description;

        switch (scenarioNumber) {
            case 1:
                value = 100;
                description = 'Maximum value - will bubble to root';
                break;
            case 2:
                value = 5;
                description = 'Minimum value - will stay at bottom';
                break;
            case 3:
                value = 38;
                description = 'Middle value - partial bubble up';
                break;
            default:
                return;
        }

        this.inputField.value = value;
        this.showFeedback(description, 'info');
        this.validateInputField();
    }

    /**
     * Gets current heap statistics
     * @returns {Object} Statistics object
     */
    getStatistics() {
        return {
            size: this.heap.size(),
            height: this.heap.getHeight(),
            max: this.heap.peek(),
            array: this.heap.toArray(),
            isValid: this.heap.isValidHeap()
        };
    }

    /**
     * Exports the current heap state
     * @returns {string} JSON string of heap state
     */
    exportHeap() {
        return JSON.stringify(this.heap.toArray());
    }

    /**
     * Imports a heap state
     * @param {string} json - JSON string of heap array
     */
    importHeap(json) {
        try {
            const values = JSON.parse(json);
            this.heap.clear();
            this.heap.buildHeap(values);
            this.visualizer.renderTree(this.heap.toArray(), []);
            this.visualizer.renderArray(this.heap.toArray(), []);
            this.showFeedback('Heap imported successfully', 'success');
        } catch (error) {
            this.showFeedback('Failed to import heap', 'error');
            console.error('Import error:', error);
        }
    }

    /**
     * Cleans up event listeners and resources
     */
    destroy() {
        // Remove event listeners
        if (this.insertBtn) {
            this.insertBtn.removeEventListener('click', this.handleInsert);
        }
        if (this.resetBtn) {
            this.resetBtn.removeEventListener('click', this.handleReset);
        }
        // ... remove other listeners as needed

        // Clear visualizations
        this.visualizer.clear();

        // Clear animation
        this.animationController.clear();
    }
}

// Make loadScenario globally accessible for challenge buttons
window.loadScenario = function(scenarioNumber) {
    // If there's a global demo instance, use it
    if (window.currentDemo) {
        window.currentDemo.loadScenario(scenarioNumber);
        // Navigate to interactive slide if not already there
        if (typeof Reveal !== 'undefined') {
            Reveal.slide(7); // Interactive demo is slide 8 (index 7)
        }
    } else {
        alert(`Scenario ${scenarioNumber} will be loaded. Please navigate to the Interactive Demo slide first.`);
    }
};

// Export for use in other modules (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = InteractiveDemo;
}
