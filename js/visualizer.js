/**
 * HeapVisualizer Class
 * Handles rendering of heap as tree (SVG) and array (HTML)
 */

class HeapVisualizer {
    constructor(treeContainerId, arrayContainerId) {
        this.treeContainer = document.getElementById(treeContainerId);
        this.arrayContainer = document.getElementById(arrayContainerId);
        this.nodeRadius = 30;
        this.levelHeight = 100;
        this.horizontalSpacing = 80;
    }

    /**
     * Renders the heap as a tree structure using SVG
     * @param {Array} heap - Heap array
     * @param {Array} highlightIndices - Indices to highlight
     * @param {string} highlightClass - CSS class for highlighting
     */
    renderTree(heap, highlightIndices = [], highlightClass = 'highlight') {
        if (!this.treeContainer) return;

        // Clear previous tree
        this.treeContainer.innerHTML = '';

        if (heap.length === 0) {
            this.showEmptyState(this.treeContainer, 'No elements in heap');
            return;
        }

        // Calculate tree dimensions
        const height = Math.ceil(Math.log2(heap.length + 1));
        const maxWidth = Math.pow(2, height - 1);
        const width = maxWidth * this.horizontalSpacing;
        const svgHeight = height * this.levelHeight + 50;

        // Create SVG
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', svgHeight);
        svg.setAttribute('viewBox', `0 0 ${width} ${svgHeight}`);
        svg.style.maxWidth = '100%';

        // Create groups for edges and nodes
        const edgesGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const nodesGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');

        // Render tree recursively
        this.renderNode(
            heap,
            edgesGroup,
            nodesGroup,
            0,
            width / 2,
            50,
            width / 4,
            highlightIndices,
            highlightClass
        );

        // Append groups to SVG
        svg.appendChild(edgesGroup);
        svg.appendChild(nodesGroup);

        // Add to container
        this.treeContainer.appendChild(svg);
    }

    /**
     * Recursively renders a node and its children
     * @param {Array} heap - Heap array
     * @param {SVGElement} edgesGroup - SVG group for edges
     * @param {SVGElement} nodesGroup - SVG group for nodes
     * @param {number} index - Current node index
     * @param {number} x - X coordinate
     * @param {number} y - Y coordinate
     * @param {number} xOffset - Horizontal offset for children
     * @param {Array} highlightIndices - Indices to highlight
     * @param {string} highlightClass - CSS class for highlighting
     */
    renderNode(heap, edgesGroup, nodesGroup, index, x, y, xOffset, highlightIndices, highlightClass) {
        if (index >= heap.length) return;

        const leftChildIndex = 2 * index + 1;
        const rightChildIndex = 2 * index + 2;

        // Render edges to children first (so they appear behind nodes)
        if (leftChildIndex < heap.length) {
            const leftX = x - xOffset;
            const leftY = y + this.levelHeight;
            this.drawEdge(edgesGroup, x, y, leftX, leftY, highlightIndices.includes(index) && highlightIndices.includes(leftChildIndex));
            this.renderNode(heap, edgesGroup, nodesGroup, leftChildIndex, leftX, leftY, xOffset / 2, highlightIndices, highlightClass);
        }

        if (rightChildIndex < heap.length) {
            const rightX = x + xOffset;
            const rightY = y + this.levelHeight;
            this.drawEdge(edgesGroup, x, y, rightX, rightY, highlightIndices.includes(index) && highlightIndices.includes(rightChildIndex));
            this.renderNode(heap, edgesGroup, nodesGroup, rightChildIndex, rightX, rightY, xOffset / 2, highlightIndices, highlightClass);
        }

        // Render current node
        const isHighlighted = highlightIndices.includes(index);
        this.drawNode(nodesGroup, x, y, heap[index], index, isHighlighted, highlightClass);
    }

    /**
     * Draws an edge (connection line) between two nodes
     * @param {SVGElement} group - SVG group to append to
     * @param {number} x1 - Start X
     * @param {number} y1 - Start Y
     * @param {number} x2 - End X
     * @param {number} y2 - End Y
     * @param {boolean} highlight - Whether to highlight the edge
     */
    drawEdge(group, x1, y1, x2, y2, highlight = false) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1 + this.nodeRadius);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2 - this.nodeRadius);
        line.setAttribute('class', highlight ? 'heap-edge highlight' : 'heap-edge');
        group.appendChild(line);
    }

    /**
     * Draws a node (circle with value)
     * @param {SVGElement} group - SVG group to append to
     * @param {number} x - X coordinate
     * @param {number} y - Y coordinate
     * @param {number} value - Node value
     * @param {number} index - Node index
     * @param {boolean} isHighlighted - Whether to highlight
     * @param {string} highlightClass - CSS class for highlighting
     */
    drawNode(group, x, y, value, index, isHighlighted, highlightClass) {
        // Create group for node
        const nodeGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        nodeGroup.setAttribute('class', isHighlighted ? `heap-node ${highlightClass}` : 'heap-node');
        nodeGroup.setAttribute('data-index', index);

        // Circle
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
        circle.setAttribute('r', this.nodeRadius);
        nodeGroup.appendChild(circle);

        // Value text
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y);
        text.textContent = value;
        nodeGroup.appendChild(text);

        // Optional: Add index label (small text below circle)
        const indexText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        indexText.setAttribute('x', x);
        indexText.setAttribute('y', y + this.nodeRadius + 15);
        indexText.setAttribute('font-size', '12');
        indexText.setAttribute('fill', '#a0a0a0');
        indexText.setAttribute('text-anchor', 'middle');
        indexText.textContent = `[${index}]`;
        nodeGroup.appendChild(indexText);

        group.appendChild(nodeGroup);
    }

    /**
     * Renders the heap as an array
     * @param {Array} heap - Heap array
     * @param {Array} highlightIndices - Indices to highlight
     * @param {string} highlightClass - CSS class for highlighting
     */
    renderArray(heap, highlightIndices = [], highlightClass = 'highlight') {
        if (!this.arrayContainer) return;

        // Clear previous array
        this.arrayContainer.innerHTML = '';

        if (heap.length === 0) {
            this.showEmptyState(this.arrayContainer, 'Empty array');
            return;
        }

        // Create title
        const title = document.createElement('h4');
        title.textContent = 'Array Representation';
        this.arrayContainer.appendChild(title);

        // Create array container
        const arrayDiv = document.createElement('div');
        arrayDiv.className = 'array-container';

        // Create cells
        heap.forEach((value, index) => {
            const cell = document.createElement('div');
            cell.className = 'array-cell';

            if (highlightIndices.includes(index)) {
                cell.classList.add(highlightClass);
            }

            // Value
            const valueDiv = document.createElement('div');
            valueDiv.className = 'array-value';
            valueDiv.textContent = value;
            cell.appendChild(valueDiv);

            // Index
            const indexDiv = document.createElement('div');
            indexDiv.className = 'array-index';
            indexDiv.textContent = index;
            cell.appendChild(indexDiv);

            // Optional: Add parent index hint
            if (index > 0) {
                const parentIndex = Math.floor((index - 1) / 2);
                cell.setAttribute('title', `Parent: index ${parentIndex} (value ${heap[parentIndex]})`);
            } else {
                cell.setAttribute('title', 'Root node');
            }

            arrayDiv.appendChild(cell);
        });

        this.arrayContainer.appendChild(arrayDiv);
    }

    /**
     * Animates a swap between two nodes
     * @param {Array} heap - Current heap state
     * @param {number} index1 - First index
     * @param {number} index2 - Second index
     * @param {number} duration - Animation duration in ms
     * @returns {Promise} Resolves when animation completes
     */
    async animateSwap(heap, index1, index2, duration = 800) {
        // Render with both indices highlighted
        this.renderTree(heap, [index1, index2], 'compare');
        this.renderArray(heap, [index1, index2], 'compare');

        // Wait for animation duration
        await this.delay(duration);

        // After swap, highlight success
        this.renderTree(heap, [index1, index2], 'success');
        this.renderArray(heap, [index1, index2], 'success');

        await this.delay(300);
    }

    /**
     * Shows an empty state message
     * @param {HTMLElement} container - Container element
     * @param {string} message - Message to display
     */
    showEmptyState(container, message) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'empty-state';
        emptyDiv.innerHTML = `
            <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="2" opacity="0.3"/>
                <text x="50" y="55" text-anchor="middle" font-size="40" fill="currentColor" opacity="0.3">∅</text>
            </svg>
            <p>${message}</p>
        `;
        container.appendChild(emptyDiv);
    }

    /**
     * Shows a loading indicator
     * @param {HTMLElement} container - Container element
     */
    showLoading(container) {
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'loading';
        loadingDiv.innerHTML = '<div class="loading-spinner"></div>';
        container.appendChild(loadingDiv);
    }

    /**
     * Clears both tree and array visualizations
     */
    clear() {
        if (this.treeContainer) {
            this.treeContainer.innerHTML = '';
        }
        if (this.arrayContainer) {
            this.arrayContainer.innerHTML = '';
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
     * Highlights specific nodes with animation
     * @param {Array} heap - Heap array
     * @param {Array} indices - Indices to highlight
     * @param {string} className - CSS class name
     * @param {number} duration - Duration in ms
     */
    async highlightNodes(heap, indices, className = 'highlight', duration = 500) {
        this.renderTree(heap, indices, className);
        this.renderArray(heap, indices, className);
        await this.delay(duration);
    }

    /**
     * Adds a comparison indicator between two nodes
     * @param {number} index1 - First node index
     * @param {number} index2 - Second node index
     */
    showComparison(index1, index2) {
        // This could add visual arrows or other indicators
        // For now, we use the highlight with 'compare' class
        console.log(`Comparing nodes at indices ${index1} and ${index2}`);
    }

    /**
     * Updates visualization with a specific step
     * @param {Object} step - Step object from heap.insert()
     */
    async visualizeStep(step) {
        switch (step.type) {
            case 'add':
                await this.highlightNodes(step.heap, [step.index], 'success', 500);
                break;
            case 'compare':
                await this.highlightNodes(step.heap, step.indices, 'compare', 500);
                break;
            case 'swap':
                await this.animateSwap(step.heap, step.indices[0], step.indices[1], 800);
                break;
            case 'done':
                if (step.index !== undefined) {
                    await this.highlightNodes(step.heap, [step.index], 'success', 500);
                } else {
                    this.renderTree(step.heap, [], '');
                    this.renderArray(step.heap, [], '');
                }
                break;
        }
    }
}

// Export for use in other modules (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HeapVisualizer;
}
