// ========================================
// THEME TOGGLE FUNCTIONALITY
// ========================================

// Get the theme toggle button element
const themeToggle = document.getElementById('themeToggle');

// Check if user has a saved theme preference in localStorage
// If not, default to light theme
let currentTheme = 'light';

// Function to toggle between light and dark themes
function toggleTheme() {
    const body = document.body;
    
    if (currentTheme === 'light') {
        // Switch to dark theme
        body.classList.add('dark-theme');
        themeToggle.textContent = 'Switch to Light Mode';
        currentTheme = 'dark';
    } else {
        // Switch to light theme
        body.classList.remove('dark-theme');
        themeToggle.textContent = 'Switch to Dark Mode';
        currentTheme = 'light';
    }
}

// Add event listener to theme toggle button
themeToggle.addEventListener('click', toggleTheme);

// ========================================
// COUNTER FUNCTIONALITY
// ========================================

// Get counter elements
const counterValue = document.getElementById('counterValue');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

// Initialize counter value
let count = 0;

// Function to update counter display
function updateCounter() {
    counterValue.textContent = count;
    
    // Add a subtle animation when counter changes
    counterValue.style.transform = 'scale(1.2)';
    setTimeout(() => {
        counterValue.style.transform = 'scale(1)';
    }, 200);
}

// Function to increment counter
function increment() {
    count++;
    updateCounter();
}

// Function to decrement counter
function decrement() {
    count--;
    updateCounter();
}

// Function to reset counter to zero
function reset() {
    count = 0;
    updateCounter();
}

// Add event listeners for counter buttons
incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);
resetBtn.addEventListener('click', reset);

// ========================================
// ACCORDION FUNCTIONALITY
// ========================================

// Get all accordion headers
const accordionHeaders = document.querySelectorAll('.accordion-header');

// Function to toggle accordion item
function toggleAccordion() {
    // Get the parent accordion item
    const accordionItem = this.parentElement;
    
    // Check if this item is already active
    const isActive = accordionItem.classList.contains('active');
    
    // Close all accordion items
    document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // If the clicked item wasn't active, open it
    if (!isActive) {
        accordionItem.classList.add('active');
    }
}

// Add event listeners to all accordion headers
accordionHeaders.forEach(header => {
    header.addEventListener('click', toggleAccordion);
});

// ========================================
// FORM VALIDATION FUNCTIONALITY
// ========================================

// Get form and input elements
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

// Get error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

// Get success message element
const successMessage = document.getElementById('successMessage');

// Regular expression for email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Function to show error message and style input
function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.add('error');
    input.classList.remove('success');
}

// Function to clear error message and show success style
function showSuccess(input, errorElement) {
    errorElement.textContent = '';
    input.classList.remove('error');
    input.classList.add('success');
}

// Function to validate name field
function validateName() {
    const nameValue = nameInput.value.trim();
    
    if (nameValue === '') {
        showError(nameInput, nameError, 'Name is required');
        return false;
    } else if (nameValue.length < 2) {
        showError(nameInput, nameError, 'Name must be at least 2 characters');
        return false;
    } else {
        showSuccess(nameInput, nameError);
        return true;
    }
}

// Function to validate email field
function validateEmail() {
    const emailValue = emailInput.value.trim();
    
    if (emailValue === '') {
        showError(emailInput, emailError, 'Email is required');
        return false;
    } else if (!emailRegex.test(emailValue)) {
        showError(emailInput, emailError, 'Please enter a valid email address');
        return false;
    } else {
        showSuccess(emailInput, emailError);
        return true;
    }
}

// Function to validate password field
function validatePassword() {
    const passwordValue = passwordInput.value;
    
    if (passwordValue === '') {
        showError(passwordInput, passwordError, 'Password is required');
        return false;
    } else if (passwordValue.length < 8) {
        showError(passwordInput, passwordError, 'Password must be at least 8 characters');
        return false;
    } else {
        showSuccess(passwordInput, passwordError);
        return true;
    }
}

// Function to validate confirm password field
function validateConfirmPassword() {
    const passwordValue = passwordInput.value;
    const confirmPasswordValue = confirmPasswordInput.value;
    
    if (confirmPasswordValue === '') {
        showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password');
        return false;
    } else if (confirmPasswordValue !== passwordValue) {
        showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
        return false;
    } else {
        showSuccess(confirmPasswordInput, confirmPasswordError);
        return true;
    }
}

// Add real-time validation on input blur
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
passwordInput.addEventListener('blur', validatePassword);
confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

// Add event listener for form submission
form.addEventListener('submit', function(event) {
    // Prevent default form submission
    event.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    
    // Check if all validations passed
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
        // All validations passed - show success message
        successMessage.textContent = '✓ Registration successful! Form submitted.';
        successMessage.classList.add('show');
        
        // Reset form after 3 seconds
        setTimeout(() => {
            form.reset();
            // Remove success classes from inputs
            document.querySelectorAll('input').forEach(input => {
                input.classList.remove('success');
            });
            // Hide success message
            successMessage.classList.remove('show');
        }, 3000);
    } else {
        // Validation failed - form will not submit
        // Error messages are already displayed by individual validation functions
        console.log('Form validation failed. Please correct the errors.');
    }
});

// ========================================
// ADDITIONAL INTERACTIVE FEATURES
// ========================================

// Add smooth transition to counter
counterValue.style.transition = 'transform 0.2s ease';

// Log when page is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Interactive Web Page Loaded Successfully!');
    console.log('All event listeners are active.');
});