/**
 * MaxHeap Class
 * Implements a max-heap data structure with step tracking for visualization
 */

class MaxHeap {
    constructor() {
        this.heap = [];
    }

    /**
     * Inserts a value into the heap and returns animation steps
     * @param {number} value - The value to insert
     * @returns {Array} Array of step objects for animation
     */
    insert(value) {
        const steps = [];

        // Step 1: Add value to the end of the heap
        this.heap.push(value);
        const insertedIndex = this.heap.length - 1;

        steps.push({
            type: 'add',
            index: insertedIndex,
            value: value,
            heap: [...this.heap],
            message: `Added ${value} at index ${insertedIndex} (end of heap)`
        });

        // Step 2: Bubble up to restore heap property
        let currentIndex = insertedIndex;

        while (currentIndex > 0) {
            const parentIndex = this.getParentIndex(currentIndex);
            const currentValue = this.heap[currentIndex];
            const parentValue = this.heap[parentIndex];

            // Compare with parent
            steps.push({
                type: 'compare',
                indices: [currentIndex, parentIndex],
                values: [currentValue, parentValue],
                heap: [...this.heap],
                message: `Comparing ${currentValue} (index ${currentIndex}) with parent ${parentValue} (index ${parentIndex})`
            });

            // If current > parent, swap
            if (currentValue > parentValue) {
                this.swap(currentIndex, parentIndex);

                steps.push({
                    type: 'swap',
                    indices: [currentIndex, parentIndex],
                    values: [currentValue, parentValue],
                    heap: [...this.heap],
                    message: `Swapped ${currentValue} with ${parentValue} (${currentValue} > ${parentValue})`
                });

                // Move up to parent position
                currentIndex = parentIndex;
            } else {
                // Heap property satisfied
                steps.push({
                    type: 'done',
                    index: currentIndex,
                    heap: [...this.heap],
                    message: `Heap property satisfied! ${currentValue} ≤ ${parentValue}, insertion complete.`
                });
                break;
            }
        }

        // If we reached the root without breaking
        if (currentIndex === 0) {
            steps.push({
                type: 'done',
                index: 0,
                heap: [...this.heap],
                message: `Value ${this.heap[0]} bubbled up to root! Insertion complete.`
            });
        }

        return steps;
    }

    /**
     * Swaps two elements in the heap
     * @param {number} i - First index
     * @param {number} j - Second index
     */
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    /**
     * Gets the parent index of a node
     * @param {number} i - Child index
     * @returns {number} Parent index
     */
    getParentIndex(i) {
        return Math.floor((i - 1) / 2);
    }

    /**
     * Gets the left child index of a node
     * @param {number} i - Parent index
     * @returns {number} Left child index
     */
    getLeftChildIndex(i) {
        return 2 * i + 1;
    }

    /**
     * Gets the right child index of a node
     * @param {number} i - Parent index
     * @returns {number} Right child index
     */
    getRightChildIndex(i) {
        return 2 * i + 2;
    }

    /**
     * Checks if a node has a left child
     * @param {number} i - Node index
     * @returns {boolean} True if left child exists
     */
    hasLeftChild(i) {
        return this.getLeftChildIndex(i) < this.heap.length;
    }

    /**
     * Checks if a node has a right child
     * @param {number} i - Node index
     * @returns {boolean} True if right child exists
     */
    hasRightChild(i) {
        return this.getRightChildIndex(i) < this.heap.length;
    }

    /**
     * Checks if a node has a parent
     * @param {number} i - Node index
     * @returns {boolean} True if parent exists
     */
    hasParent(i) {
        return i > 0;
    }

    /**
     * Gets the maximum value (root) without removing it
     * @returns {number|null} Maximum value or null if heap is empty
     */
    peek() {
        return this.heap.length > 0 ? this.heap[0] : null;
    }

    /**
     * Gets the current size of the heap
     * @returns {number} Number of elements in the heap
     */
    size() {
        return this.heap.length;
    }

    /**
     * Checks if the heap is empty
     * @returns {boolean} True if heap is empty
     */
    isEmpty() {
        return this.heap.length === 0;
    }

    /**
     * Returns a copy of the heap array
     * @returns {Array} Copy of heap array
     */
    toArray() {
        return [...this.heap];
    }

    /**
     * Clears the heap
     */
    clear() {
        this.heap = [];
    }

    /**
     * Builds a heap from an array of values
     * @param {Array} values - Array of values to build heap from
     */
    buildHeap(values) {
        this.heap = [];
        values.forEach(value => {
            this.heap.push(value);
            this.bubbleUp(this.heap.length - 1);
        });
    }

    /**
     * Bubble up operation (without step tracking)
     * @param {number} index - Starting index
     */
    bubbleUp(index) {
        while (index > 0) {
            const parentIndex = this.getParentIndex(index);
            if (this.heap[index] > this.heap[parentIndex]) {
                this.swap(index, parentIndex);
                index = parentIndex;
            } else {
                break;
            }
        }
    }

    /**
     * Validates if the current heap satisfies the heap property
     * @returns {boolean} True if valid max-heap
     */
    isValidHeap() {
        for (let i = 0; i < this.heap.length; i++) {
            if (this.hasLeftChild(i)) {
                const leftIndex = this.getLeftChildIndex(i);
                if (this.heap[i] < this.heap[leftIndex]) {
                    return false;
                }
            }
            if (this.hasRightChild(i)) {
                const rightIndex = this.getRightChildIndex(i);
                if (this.heap[i] < this.heap[rightIndex]) {
                    return false;
                }
            }
        }
        return true;
    }

    /**
     * Gets the height of the heap tree
     * @returns {number} Height of the tree
     */
    getHeight() {
        if (this.heap.length === 0) return 0;
        return Math.floor(Math.log2(this.heap.length)) + 1;
    }

    /**
     * Gets the level of a node in the tree
     * @param {number} index - Node index
     * @returns {number} Level (0-based, root is level 0)
     */
    getLevel(index) {
        if (index < 0 || index >= this.heap.length) return -1;
        return Math.floor(Math.log2(index + 1));
    }

    /**
     * Returns a string representation of the heap
     * @returns {string} String representation
     */
    toString() {
        return `MaxHeap(${this.heap.join(', ')})`;
    }

    /**
     * Prints the heap as a tree structure (for debugging)
     */
    printTree() {
        if (this.heap.length === 0) {
            console.log('Empty heap');
            return;
        }

        const height = this.getHeight();
        let index = 0;

        for (let level = 0; level < height; level++) {
            const nodesInLevel = Math.pow(2, level);
            const levelNodes = [];

            for (let i = 0; i < nodesInLevel && index < this.heap.length; i++) {
                levelNodes.push(this.heap[index]);
                index++;
            }

            const spacing = ' '.repeat(Math.pow(2, height - level - 1) - 1);
            console.log(spacing + levelNodes.join(spacing + ' ' + spacing));
        }
    }
}

// Export for use in other modules (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MaxHeap;
}
