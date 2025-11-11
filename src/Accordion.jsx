import { useState } from 'react';
import Panel from './Panel';

// Accordion manages which panel is active (Lifting State Up pattern)
// Only ONE panel can be open at a time
function Accordion() {
  // State is "lifted up" to parent component
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="accordion-container">
      <h2>Accordion Component (Lifting State Up)</h2>
      <p className="accordion-description">
        Only one panel can be open at a time. State is managed by the parent Accordion component.
      </p>
      
      <div className="accordion">
        {/* Panel 1 */}
        <Panel
          title="About React"
          isActive={activeIndex === 0}
          onShow={() => setActiveIndex(0)}
        >
          <p>
            React is a JavaScript library for building user interfaces. 
            It was developed by Facebook and is maintained by Meta and a community of developers.
          </p>
          <p>
            React uses a component-based architecture and allows developers to create 
            reusable UI components.
          </p>
        </Panel>

        {/* Panel 2 */}
        <Panel
          title="State Management"
          isActive={activeIndex === 1}
          onShow={() => setActiveIndex(1)}
        >
          <p>
            State is data that changes over time in your application. 
            In React, we use the useState hook to manage state in functional components.
          </p>
          <p>
            When state is shared between components, we "lift it up" to their closest 
            common ancestor, like we're doing in this Accordion example.
          </p>
        </Panel>

        {/* Panel 3 */}
        <Panel
          title="Props vs State"
          isActive={activeIndex === 2}
          onShow={() => setActiveIndex(2)}
        >
          <p>
            <strong>Props:</strong> Data passed from parent to child components. 
            Props are read-only and cannot be modified by the child.
          </p>
          <p>
            <strong>State:</strong> Data managed within a component that can change 
            over time. When state changes, the component re-renders.
          </p>
        </Panel>
      </div>
    </div>
  );
}

export default Accordion;