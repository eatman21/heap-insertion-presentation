/**
 * AnimationController Class
 * Controls the sequencing and playback of heap insertion animations
 */

class AnimationController {
    constructor(visualizer, heap) {
        this.visualizer = visualizer;
        this.heap = heap;
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.isPaused = false;
        this.speed = 1000; // milliseconds per step
        this.messageCallback = null;
    }

    /**
     * Loads a sequence of animation steps
     * @param {Array} steps - Array of step objects from heap.insert()
     */
    loadSteps(steps) {
        this.steps = steps;
        this.currentStep = 0;
        this.isPaused = false;
    }

    /**
     * Sets a callback function for displaying messages
     * @param {Function} callback - Function to call with message and type
     */
    setMessageCallback(callback) {
        this.messageCallback = callback;
    }

    /**
     * Plays the animation sequence from current step
     */
    async play() {
        if (this.isPlaying) return;
        if (this.currentStep >= this.steps.length) {
            this.currentStep = 0; // Restart if at end
        }

        this.isPlaying = true;
        this.isPaused = false;

        while (this.isPlaying && this.currentStep < this.steps.length) {
            await this.executeStep(this.steps[this.currentStep]);
            this.currentStep++;

            // Check if paused
            if (this.isPaused) {
                this.isPlaying = false;
                break;
            }

            // Wait for speed duration before next step
            await this.delay(this.speed);
        }

        if (this.currentStep >= this.steps.length) {
            this.isPlaying = false;
            this.showMessage('Animation complete!', 'success');
        }
    }

    /**
     * Pauses the animation
     */
    pause() {
        this.isPaused = true;
        this.isPlaying = false;
    }

    /**
     * Steps forward one animation step
     */
    async stepForward() {
        if (this.currentStep < this.steps.length) {
            await this.executeStep(this.steps[this.currentStep]);
            this.currentStep++;
        } else {
            this.showMessage('Already at the end of animation', 'info');
        }
    }

    /**
     * Steps backward one animation step
     */
    async stepBackward() {
        if (this.currentStep > 0) {
            this.currentStep--;
            await this.executeStep(this.steps[this.currentStep], true);
        } else {
            this.showMessage('Already at the beginning of animation', 'info');
        }
    }

    /**
     * Resets the animation to the beginning
     */
    reset() {
        this.currentStep = 0;
        this.isPlaying = false;
        this.isPaused = false;

        // Show initial state if steps exist
        if (this.steps.length > 0) {
            const firstStep = this.steps[0];
            if (firstStep.type === 'add') {
                // Show heap before insertion
                const beforeHeap = firstStep.heap.slice(0, -1);
                this.visualizer.renderTree(beforeHeap, []);
                this.visualizer.renderArray(beforeHeap, []);
                this.showMessage('Ready to start animation', 'info');
            }
        }
    }

    /**
     * Executes a single animation step
     * @param {Object} step - Step object
     * @param {boolean} reverse - Whether to play in reverse
     */
    async executeStep(step, reverse = false) {
        switch (step.type) {
            case 'add':
                // Highlight the newly added element
                this.visualizer.renderTree(step.heap, [step.index], 'success');
                this.visualizer.renderArray(step.heap, [step.index], 'success');
                this.showMessage(step.message, 'info');
                break;

            case 'compare':
                // Highlight the two elements being compared
                this.visualizer.renderTree(step.heap, step.indices, 'compare');
                this.visualizer.renderArray(step.heap, step.indices, 'compare');
                this.showMessage(step.message, 'info');
                break;

            case 'swap':
                // Show swap animation
                this.visualizer.renderTree(step.heap, step.indices, 'highlight');
                this.visualizer.renderArray(step.heap, step.indices, 'highlight');
                this.showMessage(step.message, 'info');

                // Brief pause to show the swap
                await this.delay(300);

                // Show result with success highlight
                this.visualizer.renderTree(step.heap, step.indices, 'success');
                this.visualizer.renderArray(step.heap, step.indices, 'success');
                break;

            case 'done':
                // Show final state
                if (step.index !== undefined) {
                    this.visualizer.renderTree(step.heap, [step.index], 'success');
                    this.visualizer.renderArray(step.heap, [step.index], 'success');
                } else {
                    this.visualizer.renderTree(step.heap, []);
                    this.visualizer.renderArray(step.heap, []);
                }
                this.showMessage(step.message, 'success');
                break;

            default:
                console.warn('Unknown step type:', step.type);
        }
    }

    /**
     * Sets the animation speed
     * @param {number} speed - Speed in milliseconds per step
     */
    setSpeed(speed) {
        this.speed = Math.max(100, Math.min(3000, speed)); // Clamp between 100ms and 3000ms
    }

    /**
     * Gets the current speed
     * @returns {number} Current speed in milliseconds
     */
    getSpeed() {
        return this.speed;
    }

    /**
     * Gets the speed multiplier (for display)
     * @returns {number} Speed multiplier (0.5x to 3x)
     */
    getSpeedMultiplier() {
        // Convert ms to multiplier (1000ms = 1x)
        return (1000 / this.speed).toFixed(1);
    }

    /**
     * Checks if animation is currently playing
     * @returns {boolean} True if playing
     */
    isAnimationPlaying() {
        return this.isPlaying;
    }

    /**
     * Checks if animation is paused
     * @returns {boolean} True if paused
     */
    isAnimationPaused() {
        return this.isPaused;
    }

    /**
     * Gets the current step number
     * @returns {number} Current step index
     */
    getCurrentStep() {
        return this.currentStep;
    }

    /**
     * Gets the total number of steps
     * @returns {number} Total steps
     */
    getTotalSteps() {
        return this.steps.length;
    }

    /**
     * Gets the progress percentage
     * @returns {number} Progress from 0 to 100
     */
    getProgress() {
        if (this.steps.length === 0) return 0;
        return Math.round((this.currentStep / this.steps.length) * 100);
    }

    /**
     * Checks if at the beginning
     * @returns {boolean} True if at beginning
     */
    isAtBeginning() {
        return this.currentStep === 0;
    }

    /**
     * Checks if at the end
     * @returns {boolean} True if at end
     */
    isAtEnd() {
        return this.currentStep >= this.steps.length;
    }

    /**
     * Jumps to a specific step
     * @param {number} stepIndex - Step index to jump to
     */
    async jumpToStep(stepIndex) {
        if (stepIndex < 0 || stepIndex >= this.steps.length) {
            console.warn('Invalid step index:', stepIndex);
            return;
        }

        this.pause(); // Stop any current animation
        this.currentStep = stepIndex;
        await this.executeStep(this.steps[stepIndex]);
    }

    /**
     * Plays the entire animation sequence at once (no pauses)
     */
    async playFast() {
        const originalSpeed = this.speed;
        this.setSpeed(100); // Very fast
        await this.play();
        this.setSpeed(originalSpeed);
    }

    /**
     * Shows a message using the callback
     * @param {string} message - Message text
     * @param {string} type - Message type ('info', 'success', 'error')
     */
    showMessage(message, type = 'info') {
        if (this.messageCallback) {
            this.messageCallback(message, type);
        }
    }

    /**
     * Utility delay function
     * @param {number} ms - Milliseconds to delay
     * @returns {Promise} Resolves after delay
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Clears all steps and resets state
     */
    clear() {
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.isPaused = false;
    }

    /**
     * Gets information about the current step
     * @returns {Object|null} Current step object or null
     */
    getCurrentStepInfo() {
        if (this.currentStep >= 0 && this.currentStep < this.steps.length) {
            return {
                step: this.currentStep + 1,
                total: this.steps.length,
                type: this.steps[this.currentStep].type,
                message: this.steps[this.currentStep].message
            };
        }
        return null;
    }

    /**
     * Exports animation steps as JSON
     * @returns {string} JSON string of steps
     */
    exportSteps() {
        return JSON.stringify(this.steps, null, 2);
    }

    /**
     * Imports animation steps from JSON
     * @param {string} json - JSON string of steps
     */
    importSteps(json) {
        try {
            this.steps = JSON.parse(json);
            this.currentStep = 0;
        } catch (error) {
            console.error('Failed to import steps:', error);
        }
    }
}

// Export for use in other modules (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationController;
}
