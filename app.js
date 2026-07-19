
// DOM SELECTION - Getting elements from HTML

// Get elements from the page
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const itemsLeft = document.getElementById('items-left');
const clearCompletedBtn = document.getElementById('clear-completed');
const filterButtons = document.querySelectorAll('.filter-btn');


// STATE - My data storage


// Array to store all our tasks
let todos = [];
let currentFilter = 'all'; // 'all', 'active', 'completed'


// CORE FUNCTIONS


// Function to add a new task
function addTodo(text) {
    // Don't add empty tasks
    if (text.trim() === '') {
        alert('Please enter a task!');
        return;
    }

    // Create a new task object
    const newTodo = {
        id: Date.now(), // Unique ID using timestamp
        text: text.trim(),
        completed: false
    };

    // Add to our array
    todos.push(newTodo);
    
    // Update the page
    renderTodos();
    
    // Clear the input
    input.value = '';
    input.focus();
}

// Function to delete a task
function deleteTodo(id) {
    // Ask for confirmation
    if (confirm('Delete this task?')) {
        // Keep only tasks that don't match this id
        todos = todos.filter(todo => todo.id !== id);
        renderTodos();
    }
}

// Function to toggle task completion
function toggleTodo(id) {
    // Find the task and flip its completed status
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });
    renderTodos();
}

// Function to clear all completed tasks
function clearCompleted() {
    // Keep only tasks that are not completed
    const completedTasks = todos.filter(todo => todo.completed);
    
    if (completedTasks.length === 0) {
        alert('No completed tasks to clear!');
        return;
    }
    
    if (confirm(`Clear ${completedTasks.length} completed task(s)?`)) {
        todos = todos.filter(todo => !todo.completed);
        renderTodos();
    }
}

// RENDER FUNCTION - Shows tasks on the page


function renderTodos() {
    // Step 1: Filter tasks based on current filter
    let filteredTodos = todos;
    
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    // Step 2: Clear the list
    todoList.innerHTML = '';

    // Step 3: If no tasks, show message
    if (filteredTodos.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.textContent = 'No tasks here! ';
        emptyMessage.style.cssText = 'text-align: center; color: #999; padding: 20px;';
        todoList.appendChild(emptyMessage);
    } else {
        // Step 4: Create HTML for each task
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = 'todo-item';
            if (todo.completed) {
                li.classList.add('completed');
            }

            // Checkbox (visual)
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => toggleTodo(todo.id));

            // Task text
            const textSpan = document.createElement('span');
            textSpan.className = 'task-text';
            textSpan.textContent = todo.text;
            textSpan.addEventListener('click', () => toggleTodo(todo.id));

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '✕';
            deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

            // Add everything to the list item
            li.appendChild(checkbox);
            li.appendChild(textSpan);
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    }

    // Step 5: Update stats
    updateStats();
}


// UPDATE STATS


function updateStats() {
    const total = todos.length;
    const active = todos.filter(todo => !todo.completed).length;
    itemsLeft.textContent = `${active} task${active !== 1 ? 's' : ''} left`;
}


// FILTER FUNCTIONS


function setFilter(filter) {
    currentFilter = filter;
    
    // Update active button styling
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });
    
    renderTodos();
}


// EVENT LISTENERS


// 1. Form submit - Add task
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop page from refreshing
    addTodo(input.value);
});

// 2. Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        setFilter(this.dataset.filter);
    });
});

// 3. Clear completed button
clearCompletedBtn.addEventListener('click', clearCompleted);

// 4. Keyboard shortcut: Press Enter to add (already handled by form)

// 5. Keyboard shortcut: Press Escape to clear input
input.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        this.value = '';
        this.blur();
    }
});

// INITIALIZE - Start the app

// Render initial empty state
renderTodos();

// Show instructions in console
console.log(' To-Do List App is running!');
console.log(' Add tasks using the input and Enter key');
console.log(' Click tasks to mark them complete');
console.log(' Use the ✕ button to delete tasks');
console.log(' Use filters to view different task lists');

console.log(' Keyboard shortcuts:');
console.log('  - Enter: Add task');
console.log('  - Escape: Clear input');