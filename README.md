# Interactive Web Pages with JavaScript

An web project demonstrating core JavaScript concepts including event handling, DOM manipulation, and custom form validation. Built with JavaScript, HTML5, and CSS3.

## Project Overview

This project showcases interactive web development fundamentals through practical examples. Users can toggle themes, interact with a counter, explore an FAQ accordion, and experience real-time form validation—all without page reloads.

## Features

### 1. **Theme Toggle**

- Switch between light and dark modes
- Persistent theme changes using CSS custom properties
- Smooth color transitions across all elements

### 2. **Interactive Counter**

- Increment and decrement number values
- Reset functionality to return to zero
- Animated number transitions for visual feedback

### 3. **FAQ Accordion**

- Expandable/collapsible question panels
- Only one answer visible at a time
- Smooth height animations and rotating icons

### 4. **Form Validation**

- Real-time validation on field blur
- Custom error messages for each input
- Email format validation using regex
- Password strength requirements (minimum 8 characters)
- Password confirmation matching
- Visual feedback (error/success states)
- Prevents submission until all validations pass

## File Structure

```
interactive-web/
│
├── index.html          # Main HTML structure and content
├── style.css           # Styling, themes, and animations
├── script.js           # JavaScript logic and interactivity
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Contains the semantic HTML structure with sections for each interactive feature, including the registration form with proper accessibility attributes.

- **style.css**: Implements a CSS variable-based theme system, responsive design, smooth transitions, and modern styling with hover effects and animations.

- **script.js**: Houses all JavaScript functionality including event listeners, validation logic, DOM manipulation functions, and interactive feature implementations.

## 🛠️ Technical Approach

### 1. **Event-Driven Architecture**
The project uses event listeners to respond to user interactions:
- Click events for buttons and accordion items
- Blur events for real-time form validation
- Submit event with `preventDefault()` for form handling

### 2. **DOM Manipulation**
Dynamic content updates without page reloads:
- `classList` methods for adding/removing CSS classes
- `textContent` for updating displayed values
- `querySelector/querySelectorAll` for element selection
- Direct style manipulation for animations

### 3. **CSS Custom Properties (Variables)**
Theme management approach:
- Define color schemes in `:root` and `.dark-theme`
- JavaScript toggles the `.dark-theme` class on the body
- CSS automatically applies theme changes via variable references
- Smooth transitions handle color changes

### 4. **Custom Form Validation**

Validation strategy:
- Individual validation functions for each field
- Regular expressions for email format checking
- Real-time feedback on blur events
- Visual indicators (colored borders, error messages)
- Submission prevention until all validations pass
- Success confirmation with auto-reset

### 5. **Modular Code Organization**

Code structure:
- Logical sections separated by comments
- Reusable functions for common tasks
- Clear variable naming conventions
- DRY (Don't Repeat Yourself) principles

## How to Run

1. **Clone or download** the project files
2. **Open** `index.html` in any modern web browser
3. **Interact** with the features:
   - Click the theme toggle button
   - Use the counter buttons
   - Expand FAQ questions
   - Fill out and submit the form

No server or build process required—runs entirely in the browser!

## Key Learning Outcomes

This project teaches:

- **Event Handling**: How to listen and respond to user actions
- **DOM Manipulation**: Dynamically updating page content and styles
- **Form Validation**: Creating custom validation without relying on HTML5 attributes
- **CSS Variables**: Building maintainable, themeable stylesheets
- **User Experience**: Providing immediate feedback and smooth interactions
- **Clean Code**: Writing readable, well-commented, organized JavaScript

##  Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with custom properties, flexbox, transitions, and animations
- **JavaScript**: Pure JavaScript without frameworks or libraries

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Future Enhancements

Potential improvements:
- Add localStorage to persist theme preference
- Include more complex form fields (dropdowns, checkboxes)
- Implement password strength meter
- Add animation libraries for enhanced effects
- Create additional interactive components
