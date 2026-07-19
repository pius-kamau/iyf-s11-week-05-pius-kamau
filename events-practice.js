
// TASK 10.1: BASIC EVENTS - CLICK COUNTER


let count = 0;
const counterDisplay = document.getElementById('counter-display');

function updateCounter() {
    counterDisplay.textContent = count;
}

function increaseCounter() {
    count++;
    updateCounter();
    console.log(`Counter: ${count}`);
}

function decreaseCounter() {
    if (count > 0) {
        count--;
        updateCounter();
        console.log(`Counter: ${count}`);
    } else {
        alert('Counter cannot go below 0!');
    }
}

function resetCounter() {
    count = 0;
    updateCounter();
    console.log('Counter reset to 0');
}


// TASK 10.2: EVENT OBJECT & KEYBOARD SHORTCUTS


// Keyboard events on the whole page
document.addEventListener('keydown', function(event) {
    const keyDisplay = document.getElementById('key-display');
    
    // Show which key was pressed
    keyDisplay.textContent = `Key pressed: ${event.key} (Code: ${event.code})`;
    
    // Keyboard shortcuts
    // Ctrl + S
    if (event.ctrlKey && event.key === 's') {
        event.preventDefault(); // Prevent browser save dialog
        alert(' Saved!');
        console.log('Ctrl+S pressed - Saved!');
    }
    
    // Escape key
    if (event.key === 'Escape') {
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.value = '';
        });
        console.log('Escape pressed - Cleared all inputs');
    }
    
    // Ctrl + Enter
    if (event.ctrlKey && event.key === 'Enter') {
        event.preventDefault();
        alert(' Form submitted!');
        console.log('Ctrl+Enter pressed - Submitted!');
    }
});

// Input events
const keyInput = document.getElementById('key-input');
keyInput.addEventListener('input', function(event) {
    console.log('Input changed to:', event.target.value);
});

// ============================================
// TASK 10.3: EVENT BUBBLING & DELEGATION
// ============================================

const eventLog = document.getElementById('event-log');

// Function to log events
function logEvent(message) {
    const logEntry = document.createElement('div');
    logEntry.textContent = `> ${message}`;
    eventLog.appendChild(logEntry);
    
    // Keep only last 10 entries
    while (eventLog.children.length > 10) {
        eventLog.removeChild(eventLog.firstChild);
    }
}

// Event bubbling demonstration
document.getElementById('grandparent').addEventListener('click', function() {
    logEvent('Grandparent clicked (bubbling up)');
    console.log('Grandparent clicked');
});

document.getElementById('parent').addEventListener('click', function() {
    logEvent('Parent clicked');
    console.log('Parent clicked');
});

document.getElementById('child').addEventListener('click', function() {
    logEvent('Child clicked');
    console.log('Child clicked');
});


// EVENT DELEGATION - TASK LIST


let taskCounter = 3; // Starting from 3 because we have 2 default tasks

function addTask() {
    const input = document.getElementById('task-input');
    const text = input.value.trim();
    
    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    
    const taskList = document.getElementById('task-list');
    const li = document.createElement('li');
    li.className = 'task-item';
    li.textContent = text;
    
    // Add delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '✕';
    li.appendChild(deleteBtn);
    
    taskList.appendChild(li);
    input.value = '';
    taskCounter++;
    console.log(`Task added: ${text}`);
}

// EVENT DELEGATION: One listener on the parent
document.getElementById('task-list').addEventListener('click', function(event) {
    // Check if we clicked on a task item
    const taskItem = event.target.closest('.task-item');
    if (!taskItem) return;
    
    // Check if we clicked the delete button
    if (event.target.classList.contains('delete-btn')) {
        // Delete the task
        taskItem.remove();
        console.log('Task deleted');
        return;
    }
    
    // Toggle completed status
    taskItem.classList.toggle('completed');
    console.log('Task toggled:', taskItem.textContent.trim());
});


// TASK 10.4: FORM HANDLING & VALIDATION


const form = document.getElementById('contact-form');
const nameInput = document.getElementById('form-name');
const emailInput = document.getElementById('form-email');
const messageInput = document.getElementById('form-message');

// Real-time validation
nameInput.addEventListener('input', function(event) {
    const value = event.target.value;
    const errorDiv = document.getElementById('name-error');
    
    if (value.length < 2 && value.length > 0) {
        errorDiv.textContent = ' Name must be at least 2 characters';
    } else if (value.length >= 2) {
        errorDiv.textContent = ' Name is valid!';
        errorDiv.style.color = '#4CAF50';
    } else {
        errorDiv.textContent = '';
    }
});

emailInput.addEventListener('input', function(event) {
    const value = event.target.value;
    const errorDiv = document.getElementById('email-error');
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (value.length > 0 && !emailRegex.test(value)) {
        errorDiv.textContent = ' Please enter a valid email (e.g., name@domain.com)';
        errorDiv.style.color = '#ff4444';
    } else if (emailRegex.test(value)) {
        errorDiv.textContent = ' Email is valid!';
        errorDiv.style.color = '#4CAF50';
    } else {
        errorDiv.textContent = '';
    }
});

messageInput.addEventListener('input', function(event) {
    const value = event.target.value;
    const errorDiv = document.getElementById('message-error');
    
    if (value.length < 3 && value.length > 0) {
        errorDiv.textContent = ' Message must be at least 3 characters';
        errorDiv.style.color = '#ff4444';
    } else if (value.length >= 3) {
        errorDiv.textContent = ' Message is valid!';
        errorDiv.style.color = '#4CAF50';
    } else {
        errorDiv.textContent = '';
    }
});

// Form submission
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop page refresh
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    
    // Final validation
    let isValid = true;
    let errors = [];
    
    if (name.length < 2) {
        isValid = false;
        errors.push('Name must be at least 2 characters');
        document.getElementById('name-error').textContent = ' ' + errors[errors.length - 1];
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        isValid = false;
        errors.push('Please enter a valid email');
        document.getElementById('email-error').textContent = ' ' + errors[errors.length - 1];
    }
    
    if (message.length < 3) {
        isValid = false;
        errors.push('Message must be at least 3 characters');
        document.getElementById('message-error').textContent = ' ' + errors[errors.length - 1];
    }
    
    if (isValid) {
        // Success!
        const successDiv = document.getElementById('form-success');
        successDiv.textContent = ' Form submitted successfully!';
        successDiv.style.color = '#4CAF50';
        
        // Log the data
        console.log('Form submitted:', { name, email, message });
        
        // Reset form
        form.reset();
        
        // Clear error messages
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        
        // Clear success after 3 seconds
        setTimeout(() => {
            successDiv.textContent = '';
        }, 3000);
    } else {
        // Show all errors
        alert('Please fix the errors before submitting:\n- ' + errors.join('\n- '));
    }
});


// INITIAL LOG


console.log(' Events Practice loaded!');
console.log(' Try the interactive elements:');
console.log('  - Click counter buttons');
console.log('  - Keyboard shortcuts (Ctrl+S, Escape, Ctrl+Enter)');
console.log('  - Click on grandparent/parent/child to see bubbling');
console.log('  - Add tasks and click them to see delegation');
console.log('  - Fill out the form to see real-time validation');
console.log(' Press F12 to open the console and see logs.');