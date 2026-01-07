# Max-Heap Insertion: Interactive Presentation

An interactive web presentation that teaches heap insertion through live visualizations and animations.

## What is this?

An educational tool built with **Reveal.js** that demonstrates the max-heap insertion algorithm through:
- **Step-by-step algorithm walkthrough** with detailed explanations
- **Animated tree & array visualizations** showing the heap structure
- **Interactive demo** where you can insert values and watch the algorithm in action

## Built with

- **Reveal.js** - Presentation framework
- **Custom JavaScript** - Heap implementation and visualization logic
- **HTML/CSS** - Structure and styling with smooth animations
- **SVG** - Dynamic tree visualization

## Features

### 📚 Educational Content
- 11 comprehensive slides covering heap theory and insertion algorithm
- Real-world use cases and time complexity analysis
- Challenge scenarios to test understanding

### 🎨 Visual Design
- Professional dark theme with purple/blue gradients (#667eea, #764ba2)
- Smooth CSS animations for insertions, comparisons, and swaps
- Responsive design for desktop, tablet, and mobile

### 🎮 Interactive Demo
- Insert values (1-100) and watch the heap rebalance
- Animation controls: Play, Pause, Step Forward/Back
- Adjustable animation speed (0.5x to 3x)
- Real-time feedback and validation

### 🔍 Visualizations
- **Tree View**: SVG-based tree showing parent-child relationships
- **Array View**: Array representation with parent/child index formulas
- **Highlighting**: Color-coded states (default, compare, success, error)

## Project Structure

```
heap-insertion-presentation/
├── index.html                      # Main presentation file
├── css/
│   ├── theme.css                   # Custom dark theme & layout
│   ├── heap-visualizer.css         # Tree & array visualization styles
│   └── animations.css              # Keyframe animations
├── js/
│   ├── heap.js                     # MaxHeap data structure class
│   ├── visualizer.js               # Tree & array rendering engine
│   ├── animation-controller.js     # Animation sequencing logic
│   └── interactive-demo.js         # Interactive demo controller
└── README.md                       # This file
```

## How to Use

### Quick Start

1. **Open the presentation**:
   ```bash
   cd heap-insertion-presentation
   open index.html
   ```
   Or simply double-click `index.html` in your file browser.

2. **Navigate slides**:
   - Use arrow keys (← →) or click navigation arrows
   - Press `F` for fullscreen
   - Press `ESC` for slide overview
   - Press `S` for speaker notes (if added)

3. **Interactive Demo** (Slide 8):
   - Enter a number between 1-100
   - Click "Insert" to watch the algorithm
   - Use animation controls to step through
   - Adjust speed with the slider

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` / `Space` | Next slide |
| `←` | Previous slide |
| `F` | Fullscreen |
| `ESC` | Slide overview |
| `Home` | First slide |
| `End` | Last slide |

## Technical Details

### Core Classes

#### `MaxHeap` (heap.js)
```javascript
const heap = new MaxHeap();
const steps = heap.insert(50); // Returns animation steps
```
- Implements max-heap data structure
- Insert method returns step-by-step instructions for visualization
- Includes utility methods: peek(), size(), isValidHeap(), etc.

#### `HeapVisualizer` (visualizer.js)
```javascript
const visualizer = new HeapVisualizer('tree-container', 'array-container');
visualizer.renderTree(heap.toArray(), [highlightIndices]);
visualizer.renderArray(heap.toArray(), [highlightIndices]);
```
- Renders heap as SVG tree and HTML array
- Supports highlighting specific nodes
- Includes empty state and loading indicators

#### `AnimationController` (animation-controller.js)
```javascript
const controller = new AnimationController(visualizer, heap);
controller.loadSteps(steps);
await controller.play(); // Plays animation sequence
```
- Sequences and plays animations
- Controls: play, pause, step forward/back
- Adjustable speed and progress tracking

#### `InteractiveDemo` (interactive-demo.js)
```javascript
const demo = new InteractiveDemo();
// Automatically initializes heap, visualizer, and controller
```
- Main controller for the interactive demo
- Handles user input and validation
- Manages UI state and feedback messages

### Color Scheme

```css
--bg-dark: #1a1a2e;           /* Background */
--accent-blue: #667eea;        /* Primary accent */
--accent-purple: #764ba2;      /* Secondary accent */
--color-success: #10b981;      /* Success states */
--color-error: #ef4444;        /* Error states */
--color-compare: #fbbf24;      /* Comparison highlight */
```

### Animation States

- **Default**: Gray nodes (#4a5568)
- **Highlight**: Blue (#667eea) - Current operation
- **Compare**: Yellow (#fbbf24) - Elements being compared
- **Success**: Green (#10b981) - Successful operation
- **Error**: Red (#ef4444) - Invalid operation

## Browser Compatibility

- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅

Requires JavaScript enabled.

## Customization

### Changing Theme Colors

Edit `css/theme.css`:
```css
:root {
    --accent-blue: #your-color;
    --accent-purple: #your-color;
}
```

### Adjusting Animation Speed

Edit `js/interactive-demo.js`:
```javascript
this.animationController.setSpeed(1000); // milliseconds per step
```

### Modifying Initial Heap

Edit `js/interactive-demo.js` in `initializeDemo()`:
```javascript
const initialValues = [50, 30, 40, 10, 20, 35]; // Your values
```

### Adding More Slides

Edit `index.html` and add new `<section>` elements within the `.slides` div:
```html
<section>
    <h2>Your Slide Title</h2>
    <p>Your content...</p>
</section>
```

## Educational Use

This presentation is designed for:
- Computer Science courses (Data Structures & Algorithms)
- Self-study and interview preparation
- Teaching workshops and tutorials
- Technical presentations and demos

### Learning Objectives

After using this presentation, students should be able to:
1. Explain what a heap is and its properties
2. Describe the heap insertion algorithm
3. Analyze the time complexity (O(log n))
4. Implement heap insertion in code
5. Understand parent/child index relationships

## Implementation Notes

### Step Tracking

The `MaxHeap.insert()` method returns an array of step objects:

```javascript
{
    type: 'add' | 'compare' | 'swap' | 'done',
    index: number,              // Relevant index
    indices: [number, number],  // For compare/swap
    values: [number, number],   // Values being operated on
    heap: Array,                // Heap state after operation
    message: string             // Description for users
}
```

This allows the animation controller to replay the insertion process step-by-step.

### Visualization Algorithm

Tree rendering uses a recursive approach:
1. Calculate tree height and dimensions
2. Render edges (connections) first
3. Render nodes on top
4. Position nodes using level-based coordinates
5. Apply highlighting based on current step

### Performance Considerations

- Heap size limited to 15 elements for optimal visualization
- SVG rendering is efficient for small trees
- Animations use CSS transforms (GPU accelerated)
- Debouncing on input validation

## Troubleshooting

### Animations not playing
- Check browser console for errors
- Ensure all JavaScript files are loaded
- Verify container IDs match between HTML and JS

### Visualizations not rendering
- Check that `tree-container` and `array-container` exist in HTML
- Ensure CSS files are properly linked
- Verify heap has elements before rendering

### Slide navigation issues
- Ensure Reveal.js CDN is accessible
- Check browser console for loading errors
- Try refreshing the page

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to:
- Report bugs or issues
- Suggest improvements
- Add new features
- Improve documentation

## Credits

- Built with [Reveal.js](https://revealjs.com/)
- Inspired by VisuAlgo and other algorithm visualization tools
- Designed for education and learning

## Future Enhancements

Potential additions:
- [ ] Min-heap support with toggle
- [ ] Heap extraction (remove max) animation
- [ ] Heapify operation visualization
- [ ] Heap sort demonstration
- [ ] Export/import heap states
- [ ] Multiple heap comparison
- [ ] Audio descriptions for accessibility
- [ ] More challenge scenarios

## Contact & Support

For questions, suggestions, or feedback, please open an issue or reach out through the project repository.

---

**Happy Learning!** 📊🎓

Made with ❤️ for students and educators.
