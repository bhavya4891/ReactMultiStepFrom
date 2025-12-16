The app can be run locally using the following commands in a  terminal window

- npm install
- npm start

Tech Stack used:
- Javascript
- React
- React Router

Development approach
- I started by implementing a lightweight multi-step prototype to validate React Router configuration, component flow, and overall navigation logic. This initial setup helped establish the application’s routing structure and ensured that state transitions between steps worked as expected.
- Once the routing and flow were finalized, I developed the forms based on the Figma design specifications, ensuring high fidelity to the UI/UX requirements. Each form field was implemented with close attention to layout, styling, and behavior, and seamless navigation between steps was verified throughout the process.
- To maintain a scalable and maintainable codebase, I iteratively refactored the application to follow a component-driven architecture. Common UI elements were abstracted into reusable components, enabling consistency across screens and reducing redundancy. As part of this effort, shared components such as the top banner and progress bar were centralized to promote reuse and simplify future enhancements.
- While implementing the forms, I introduced basic client-side validation using native HTML5 and JavaScript mechanisms (such as required attributes and input type validation) to ensure data correctness and improve usability, while keeping the solution lightweight and performant.

Assumptions:
- File handling for the imported CSV was not implemented, as the content of the CSV can be arbitrary. This functionality was considered out of scope for the current assessment.
- The Review & Submit page is partially implemented; currently, it displays only the first three forms. Full integration of all forms is pending.

Known Issues:
- Phone input fields currently accept non-numeric characters. This validation needs to be implemented to enforce correct input.
- Some form fields may have minor discrepancies in element sizing compared to the Figma design specifications.